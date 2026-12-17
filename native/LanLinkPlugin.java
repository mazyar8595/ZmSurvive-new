package com.mazyar.zmsurvive;

import android.content.Context;
import android.content.Intent;
import android.net.Uri;
import android.net.wifi.WifiManager;
import com.getcapacitor.JSObject;
import com.getcapacitor.Plugin;
import com.getcapacitor.PluginCall;
import com.getcapacitor.PluginMethod;
import com.getcapacitor.annotation.CapacitorPlugin;
import java.io.BufferedReader;
import java.io.BufferedWriter;
import java.io.InputStreamReader;
import java.io.OutputStreamWriter;
import java.net.Inet4Address;
import java.net.InetAddress;
import java.net.InetSocketAddress;
import java.net.NetworkInterface;
import java.net.ServerSocket;
import java.net.Socket;
import java.util.ArrayList;
import java.util.Collections;
import java.util.List;
import java.util.concurrent.ExecutorService;
import java.util.concurrent.Executors;
import org.json.JSONArray;

/** Tiny LAN link: one TCP connection between two phones, newline-separated text messages. */
@CapacitorPlugin(name = "LanLink")
public class LanLinkPlugin extends Plugin {
    private static final int PORT = 8765;
    private final Object lock = new Object();
    private final ExecutorService sendExec = Executors.newSingleThreadExecutor();
    private ServerSocket server;
    private Socket sock;
    private BufferedWriter out;

    @PluginMethod
    public void exitApp(PluginCall call) {
        call.resolve();
        getActivity().runOnUiThread(() -> getActivity().finishAffinity());
    }

    @PluginMethod
    public void openUrl(PluginCall call) {
        String u = call.getString("url", "");
        String alt = call.getString("alt", "");
        try {
            Intent i = new Intent(Intent.ACTION_VIEW, Uri.parse(u));
            i.addFlags(Intent.FLAG_ACTIVITY_NEW_TASK);
            getContext().startActivity(i);
            call.resolve();
        } catch (Exception e) {
            try {
                Intent i = new Intent(Intent.ACTION_VIEW, Uri.parse(alt));
                i.addFlags(Intent.FLAG_ACTIVITY_NEW_TASK);
                getContext().startActivity(i);
                call.resolve();
            } catch (Exception e2) {
                call.reject("no app");
            }
        }
    }

    @PluginMethod
    public void host(final PluginCall call) {
        closeAll();
        new Thread(new Runnable() {
            @Override
            public void run() {
                ServerSocket ss;
                try {
                    ss = new ServerSocket();
                    ss.setReuseAddress(true);
                    ss.bind(new InetSocketAddress(PORT));
                } catch (Exception e) {
                    call.reject("Cannot listen on port " + PORT + ": " + e.getMessage());
                    return;
                }
                server = ss;
                JSObject res = new JSObject();
                JSONArray ips = new JSONArray();
                for (String ip : localIps()) ips.put(ip);
                res.put("ips", ips);
                call.resolve(res);
                try {
                    while (!ss.isClosed()) {
                        Socket s = ss.accept();
                        attach(s);
                    }
                } catch (Exception ignored) {
                }
            }
        }).start();
    }

    @PluginMethod
    public void join(final PluginCall call) {
        final String ip = call.getString("ip");
        if (ip == null || ip.isEmpty()) {
            call.reject("No IP address");
            return;
        }
        closeAll();
        new Thread(new Runnable() {
            @Override
            public void run() {
                try {
                    Socket s = new Socket();
                    s.connect(new InetSocketAddress(ip, PORT), 5000);
                    attach(s);
                    call.resolve();
                } catch (Exception e) {
                    call.reject("Cannot reach " + ip + ": " + e.getMessage());
                }
            }
        }).start();
    }

    @PluginMethod
    public void send(PluginCall call) {
        final String data = call.getString("data");
        if (data != null) {
            sendExec.execute(new Runnable() {
                @Override
                public void run() {
                    synchronized (lock) {
                        try {
                            if (out != null) {
                                out.write(data);
                                out.write('\n');
                                out.flush();
                            }
                        } catch (Exception e) {
                            closeSock();
                            status("closed");
                        }
                    }
                }
            });
        }
        call.resolve();
    }

    @PluginMethod
    public void gateway(PluginCall call) {
        JSObject res = new JSObject();
        try {
            WifiManager wm = (WifiManager) getContext().getApplicationContext().getSystemService(Context.WIFI_SERVICE);
            int gw = wm.getDhcpInfo().gateway;
            if (gw != 0) {
                res.put("ip", (gw & 0xff) + "." + ((gw >> 8) & 0xff) + "." + ((gw >> 16) & 0xff) + "." + ((gw >> 24) & 0xff));
            }
        } catch (Exception ignored) {
        }
        call.resolve(res);
    }

    @PluginMethod
    public void close(PluginCall call) {
        closeAll();
        call.resolve();
    }

    private void attach(final Socket s) throws Exception {
        closeSock();
        s.setTcpNoDelay(true);
        synchronized (lock) {
            sock = s;
            out = new BufferedWriter(new OutputStreamWriter(s.getOutputStream(), "UTF-8"));
        }
        status("connected");
        new Thread(new Runnable() {
            @Override
            public void run() {
                try {
                    BufferedReader r = new BufferedReader(new InputStreamReader(s.getInputStream(), "UTF-8"));
                    String line;
                    while ((line = r.readLine()) != null) {
                        JSObject o = new JSObject();
                        o.put("data", line);
                        notifyListeners("msg", o);
                    }
                } catch (Exception ignored) {
                }
                boolean current;
                synchronized (lock) {
                    current = (sock == s);
                }
                if (current) {
                    closeSock();
                    status("closed");
                }
            }
        }).start();
    }

    private void status(String state) {
        JSObject o = new JSObject();
        o.put("state", state);
        notifyListeners("status", o);
    }

    private void closeSock() {
        synchronized (lock) {
            try {
                if (sock != null) sock.close();
            } catch (Exception ignored) {
            }
            sock = null;
            out = null;
        }
    }

    private void closeAll() {
        try {
            if (server != null) server.close();
        } catch (Exception ignored) {
        }
        server = null;
        closeSock();
    }

    private List<String> localIps() {
        List<String> list = new ArrayList<String>();
        try {
            for (NetworkInterface ni : Collections.list(NetworkInterface.getNetworkInterfaces())) {
                if (!ni.isUp() || ni.isLoopback()) continue;
                for (InetAddress a : Collections.list(ni.getInetAddresses())) {
                    if (a instanceof Inet4Address && a.isSiteLocalAddress()) list.add(a.getHostAddress());
                }
            }
        } catch (Exception ignored) {
        }
        return list;
    }
}
