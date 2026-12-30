package com.dsh.mobile;

import java.util.Map;
import org.json.JSONException;
import org.json.JSONObject;

final class TaskNotifications {
    private TaskNotifications() {}

    // The server may replace a question without an intervening running snapshot.
    // A missing frame or a change to the text of the same card isn't a new request.
    static boolean questionChanged(String kind, String key,
            Map<String, TaskKeepAliveService.PendingCard> previous,
            Map<String, TaskKeepAliveService.PendingCard> current) {
        if (!"question".equals(kind)) return false;
        TaskKeepAliveService.PendingCard before = previous.get(key);
        TaskKeepAliveService.PendingCard after = current.get(key);
        if (before == null || after == null) return false;
        String oldFrame = before.getFrame();
        String newFrame = after.getFrame();
        if (oldFrame == null || newFrame == null || oldFrame.equals(newFrame)) return false;
        try {
            String oldId = new JSONObject(oldFrame).optString("rpcId", "");
            String newId = new JSONObject(newFrame).optString("rpcId", "");
            return !oldId.isEmpty() && !newId.isEmpty() && !oldId.equals(newId);
        } catch (JSONException ignored) {
            return false;
        }
    }
}
