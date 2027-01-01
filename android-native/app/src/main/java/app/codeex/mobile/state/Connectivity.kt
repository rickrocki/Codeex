package app.codeex.mobile.state

import android.content.Context
import android.net.ConnectivityManager
import android.net.Network
import android.net.NetworkCapabilities
import android.os.Handler
import android.os.Looper

internal fun ConnectivityManager.onCellular(): Boolean {
    val info = getNetworkCapabilities(activeNetwork) ?: return false
    return info.hasTransport(NetworkCapabilities.TRANSPORT_CELLULAR) &&
        !info.hasTransport(NetworkCapabilities.TRANSPORT_WIFI)
}

/** Network callbacks may arrive out of order. Re-read the current default on the main thread. */
internal class Connectivity(context: Context, private val changed: (Boolean,Boolean) -> Unit) : AutoCloseable {
    private val service = context.getSystemService(ConnectivityManager::class.java)
    private val main = Handler(Looper.getMainLooper())
    private var selected = service.activeNetwork
    val online get() = service.activeNetwork!=null
    @Volatile var cellular = service.onCellular()
        private set
    private var closed = false
    private val refresh = Runnable {
        val current = service.activeNetwork
        val mobile = service.onCellular()
        if (!closed && (current != selected || cellular != mobile)) {
            selected = current
            cellular = mobile
            changed(mobile,current!=null)
        }
    }
    private val callback = object : ConnectivityManager.NetworkCallback() {
        override fun onAvailable(network: Network) { main.post(refresh) }
        override fun onLost(network: Network) {
            main.post {
                if (!closed && selected==network) {
                    selected=null
                    cellular=false
                    changed(false,false)
                }
            }
            // During a handoff activeNetwork can still refer to the lost network
            // in the callback itself. Recheck after the connectivity service settles.
            main.postDelayed(refresh,500L)
        }
        override fun onCapabilitiesChanged(network: Network, cap: NetworkCapabilities) { main.post(refresh) }
    }

    init { runCatching { service.registerDefaultNetworkCallback(callback) } }
    override fun close() {
        closed = true
        main.removeCallbacks(refresh)
        runCatching { service.unregisterNetworkCallback(callback) }
    }
}
