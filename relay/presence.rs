use super::{respond_with, RequestHead, TunnelSlot, HEALTH_BODY};
use tokio::io::BufReader;
use tokio::net::TcpStream;

// The public health check already terminates here. Look up only the requested
// live tunnel, never the global /status flag or an offline mirror.
fn connected(slot: &TunnelSlot, instance: &str) -> bool {
    slot.get_for(instance).is_some_and(|t| !t.is_closed())
}

pub(super) async fn respond(
    reader: &mut BufReader<TcpStream>,
    head: &RequestHead,
    slot: &TunnelSlot,
) -> std::io::Result<()> {
    let instance = head.header("x-dsh-instance").unwrap_or("").trim();
    let body = if instance.is_empty() || instance.len() > 128 {
        HEALTH_BODY.to_owned()
    } else {
        serde_json::json!({
            "ok": true,
            "service": "dsh-mobile-relay",
            "instanceId": instance,
            "hostConnected": connected(slot, instance),
        }).to_string()
    };
    respond_with(
        reader, 200, "application/json; charset=utf-8", body.as_bytes(),
        &[("cache-control".into(), "no-store".into()), ("vary".into(), "X-Dsh-Instance".into())],
    ).await
}

#[cfg(test)]
mod tests {
    use super::*;
    use crate::tunnel::Tunnel;

    #[test]
    fn only_the_requested_open_tunnel_counts() {
        let slot = TunnelSlot::new();
        let a = Tunnel::new(tokio::sync::mpsc::channel(8).0);
        slot.register("a", a.clone());
        assert!(connected(&slot, "a"));
        assert!(!connected(&slot, "b"));
        a.mark_closed();
        assert!(!connected(&slot, "a"));
        slot.register("a", Tunnel::new(tokio::sync::mpsc::channel(8).0));
        slot.clear_if_current(&a);
        assert!(connected(&slot, "a"));
    }
}
