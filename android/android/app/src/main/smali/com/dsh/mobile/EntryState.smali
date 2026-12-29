.class public final Lcom/dsh/mobile/EntryState;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"


# annotations
.annotation system Ldalvik/annotation/MemberClasses;
    value = {
        Lcom/dsh/mobile/EntryState$Snapshot;
    }
.end annotation


# static fields
.field public static final INSTANCE:Lcom/dsh/mobile/EntryState;

.field private static final KEY_RECENT_DEVICE:Ljava/lang/String; = "recentDevice"

.field private static final KEY_RECENT_SESSION:Ljava/lang/String; = "recentSession"

.field private static final KEY_RECENT_TITLE:Ljava/lang/String; = "recentTitle"

.field private static final KEY_SHORTCUT_INBOX:Ljava/lang/String; = "shortcutInbox"

.field private static final KEY_SHORTCUT_RECENT:Ljava/lang/String; = "shortcutRecent"

.field private static final PREFS:Ljava/lang/String; = "dsh_entry_state"

.field private static volatile cached:Lcom/dsh/mobile/EntryState$Snapshot;


# direct methods
.method static constructor <clinit>()V
    .locals 1

    .line 1
    new-instance v0, Lcom/dsh/mobile/EntryState;

    .line 2
    .line 3
    invoke-direct {v0}, Lcom/dsh/mobile/EntryState;-><init>()V

    .line 4
    .line 5
    .line 6
    sput-object v0, Lcom/dsh/mobile/EntryState;->INSTANCE:Lcom/dsh/mobile/EntryState;

    .line 7
    .line 8
    return-void
.end method

.method private constructor <init>()V
    .locals 0

    .line 1
    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    .line 2
    .line 3
    .line 4
    return-void
.end method

.method private final commit(Landroid/content/Context;Lcom/dsh/mobile/EntryState$Snapshot;)V
    .locals 3

    .line 1
    sget-object p0, Lcom/dsh/mobile/EntryState;->cached:Lcom/dsh/mobile/EntryState$Snapshot;

    .line 2
    .line 3
    invoke-static {p0, p2}, Lag1;->b(Ljava/lang/Object;Ljava/lang/Object;)Z

    .line 4
    .line 5
    .line 6
    move-result v0

    .line 7
    if-eqz v0, :cond_0

    .line 8
    .line 9
    return-void

    .line 10
    :cond_0
    sput-object p2, Lcom/dsh/mobile/EntryState;->cached:Lcom/dsh/mobile/EntryState$Snapshot;

    .line 11
    .line 12
    :try_start_0
    const-string v0, "dsh_entry_state"

    .line 13
    .line 14
    const/4 v1, 0x0

    .line 15
    invoke-virtual {p1, v0, v1}, Landroid/content/Context;->getSharedPreferences(Ljava/lang/String;I)Landroid/content/SharedPreferences;

    .line 16
    .line 17
    .line 18
    move-result-object v0

    .line 19
    invoke-interface {v0}, Landroid/content/SharedPreferences;->edit()Landroid/content/SharedPreferences$Editor;

    .line 20
    .line 21
    .line 22
    move-result-object v0

    .line 23
    const-string v1, "recentDevice"

    .line 24
    .line 25
    invoke-virtual {p2}, Lcom/dsh/mobile/EntryState$Snapshot;->getRecentDevice()Ljava/lang/String;

    .line 26
    .line 27
    .line 28
    move-result-object v2

    .line 29
    invoke-interface {v0, v1, v2}, Landroid/content/SharedPreferences$Editor;->putString(Ljava/lang/String;Ljava/lang/String;)Landroid/content/SharedPreferences$Editor;

    .line 30
    .line 31
    .line 32
    move-result-object v0

    .line 33
    const-string v1, "recentSession"

    .line 34
    .line 35
    invoke-virtual {p2}, Lcom/dsh/mobile/EntryState$Snapshot;->getRecentSession()Ljava/lang/String;

    .line 36
    .line 37
    .line 38
    move-result-object v2

    .line 39
    invoke-interface {v0, v1, v2}, Landroid/content/SharedPreferences$Editor;->putString(Ljava/lang/String;Ljava/lang/String;)Landroid/content/SharedPreferences$Editor;

    .line 40
    .line 41
    .line 42
    move-result-object v0

    .line 43
    const-string v1, "recentTitle"

    .line 44
    .line 45
    invoke-virtual {p2}, Lcom/dsh/mobile/EntryState$Snapshot;->getRecentTitle()Ljava/lang/String;

    .line 46
    .line 47
    .line 48
    move-result-object v2

    .line 49
    invoke-interface {v0, v1, v2}, Landroid/content/SharedPreferences$Editor;->putString(Ljava/lang/String;Ljava/lang/String;)Landroid/content/SharedPreferences$Editor;

    .line 50
    .line 51
    .line 52
    move-result-object v0

    .line 53
    const-string v1, "shortcutRecent"

    .line 54
    .line 55
    invoke-virtual {p2}, Lcom/dsh/mobile/EntryState$Snapshot;->getShortcutRecent()Ljava/lang/String;

    .line 56
    .line 57
    .line 58
    move-result-object v2

    .line 59
    invoke-interface {v0, v1, v2}, Landroid/content/SharedPreferences$Editor;->putString(Ljava/lang/String;Ljava/lang/String;)Landroid/content/SharedPreferences$Editor;

    .line 60
    .line 61
    .line 62
    move-result-object v0

    .line 63
    const-string v1, "shortcutInbox"

    .line 64
    .line 65
    invoke-virtual {p2}, Lcom/dsh/mobile/EntryState$Snapshot;->getShortcutInbox()Ljava/lang/String;

    .line 66
    .line 67
    .line 68
    move-result-object v2

    .line 69
    invoke-interface {v0, v1, v2}, Landroid/content/SharedPreferences$Editor;->putString(Ljava/lang/String;Ljava/lang/String;)Landroid/content/SharedPreferences$Editor;

    .line 70
    .line 71
    .line 72
    move-result-object v0

    .line 73
    invoke-interface {v0}, Landroid/content/SharedPreferences$Editor;->apply()V
    :try_end_0
    .catch Ljava/lang/Exception; {:try_start_0 .. :try_end_0} :catch_0

    .line 74
    .line 75
    .line 76
    :catch_0
    if-eqz p0, :cond_1

    .line 77
    .line 78
    invoke-virtual {p0}, Lcom/dsh/mobile/EntryState$Snapshot;->getShortcutRecent()Ljava/lang/String;

    .line 79
    .line 80
    .line 81
    move-result-object v0

    .line 82
    invoke-virtual {p2}, Lcom/dsh/mobile/EntryState$Snapshot;->getShortcutRecent()Ljava/lang/String;

    .line 83
    .line 84
    .line 85
    move-result-object v1

    .line 86
    invoke-static {v0, v1}, Lag1;->b(Ljava/lang/Object;Ljava/lang/Object;)Z

    .line 87
    .line 88
    .line 89
    move-result v0

    .line 90
    if-eqz v0, :cond_1

    .line 91
    .line 92
    invoke-virtual {p0}, Lcom/dsh/mobile/EntryState$Snapshot;->getShortcutInbox()Ljava/lang/String;

    .line 93
    .line 94
    .line 95
    move-result-object v0

    .line 96
    invoke-virtual {p2}, Lcom/dsh/mobile/EntryState$Snapshot;->getShortcutInbox()Ljava/lang/String;

    .line 97
    .line 98
    .line 99
    move-result-object v1

    .line 100
    invoke-static {v0, v1}, Lag1;->b(Ljava/lang/Object;Ljava/lang/Object;)Z

    .line 101
    .line 102
    .line 103
    move-result v0

    .line 104
    if-eqz v0, :cond_1

    .line 105
    .line 106
    invoke-virtual {p0}, Lcom/dsh/mobile/EntryState$Snapshot;->getRecentSession()Ljava/lang/String;

    .line 107
    .line 108
    .line 109
    move-result-object v0

    .line 110
    invoke-virtual {p2}, Lcom/dsh/mobile/EntryState$Snapshot;->getRecentSession()Ljava/lang/String;

    .line 111
    .line 112
    .line 113
    move-result-object v1

    .line 114
    invoke-static {v0, v1}, Lag1;->b(Ljava/lang/Object;Ljava/lang/Object;)Z

    .line 115
    .line 116
    .line 117
    move-result v0

    .line 118
    if-eqz v0, :cond_1

    .line 119
    .line 120
    invoke-virtual {p0}, Lcom/dsh/mobile/EntryState$Snapshot;->getRecentDevice()Ljava/lang/String;

    .line 121
    .line 122
    .line 123
    move-result-object v0

    .line 124
    invoke-virtual {p2}, Lcom/dsh/mobile/EntryState$Snapshot;->getRecentDevice()Ljava/lang/String;

    .line 125
    .line 126
    .line 127
    move-result-object v1

    .line 128
    invoke-static {v0, v1}, Lag1;->b(Ljava/lang/Object;Ljava/lang/Object;)Z

    .line 129
    .line 130
    .line 131
    move-result v0

    .line 132
    if-eqz v0, :cond_1

    .line 133
    .line 134
    invoke-virtual {p0}, Lcom/dsh/mobile/EntryState$Snapshot;->getRecentTitle()Ljava/lang/String;

    .line 135
    .line 136
    .line 137
    move-result-object p0

    .line 138
    invoke-virtual {p2}, Lcom/dsh/mobile/EntryState$Snapshot;->getRecentTitle()Ljava/lang/String;

    .line 139
    .line 140
    .line 141
    move-result-object v0

    .line 142
    invoke-static {p0, v0}, Lag1;->b(Ljava/lang/Object;Ljava/lang/Object;)Z

    .line 143
    .line 144
    .line 145
    move-result p0

    .line 146
    if-eqz p0, :cond_1

    .line 147
    .line 148
    return-void

    .line 149
    :cond_1
    sget-object p0, Lcom/dsh/mobile/EntryShortcuts;->INSTANCE:Lcom/dsh/mobile/EntryShortcuts;

    .line 150
    .line 151
    invoke-virtual {p0, p1, p2}, Lcom/dsh/mobile/EntryShortcuts;->refresh(Landroid/content/Context;Lcom/dsh/mobile/EntryState$Snapshot;)V

    .line 152
    .line 153
    .line 154
    return-void
.end method


# virtual methods
.method public final applyCounts(Landroid/content/Context;Ljava/lang/String;Ljava/lang/String;Ljava/lang/String;)V
    .locals 8

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    invoke-virtual {p2}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 5
    .line 6
    .line 7
    invoke-virtual {p3}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 8
    .line 9
    .line 10
    invoke-virtual {p4}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 11
    .line 12
    .line 13
    invoke-virtual {p0, p1}, Lcom/dsh/mobile/EntryState;->read(Landroid/content/Context;)Lcom/dsh/mobile/EntryState$Snapshot;

    .line 14
    .line 15
    .line 16
    move-result-object v0

    .line 17
    invoke-static {p4}, Lrq2;->R(Ljava/lang/CharSequence;)Ljava/lang/CharSequence;

    .line 18
    .line 19
    .line 20
    move-result-object p4

    .line 21
    invoke-virtual {p4}, Ljava/lang/Object;->toString()Ljava/lang/String;

    .line 22
    .line 23
    .line 24
    move-result-object v3

    .line 25
    const/16 v6, 0x18

    .line 26
    .line 27
    const/4 v7, 0x0

    .line 28
    const/4 v4, 0x0

    .line 29
    const/4 v5, 0x0

    .line 30
    move-object v1, p2

    .line 31
    move-object v2, p3

    .line 32
    invoke-static/range {v0 .. v7}, Lcom/dsh/mobile/EntryState$Snapshot;->copy$default(Lcom/dsh/mobile/EntryState$Snapshot;Ljava/lang/String;Ljava/lang/String;Ljava/lang/String;Ljava/lang/String;Ljava/lang/String;ILjava/lang/Object;)Lcom/dsh/mobile/EntryState$Snapshot;

    .line 33
    .line 34
    .line 35
    move-result-object p2

    .line 36
    invoke-direct {p0, p1, p2}, Lcom/dsh/mobile/EntryState;->commit(Landroid/content/Context;Lcom/dsh/mobile/EntryState$Snapshot;)V

    .line 37
    .line 38
    .line 39
    return-void
.end method

.method public final applyText(Landroid/content/Context;Ljava/lang/String;)V
    .locals 9

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    invoke-virtual {p2}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 5
    .line 6
    .line 7
    :try_start_0
    new-instance v0, Lorg/json/JSONObject;

    .line 8
    .line 9
    invoke-direct {v0, p2}, Lorg/json/JSONObject;-><init>(Ljava/lang/String;)V
    :try_end_0
    .catch Ljava/lang/Exception; {:try_start_0 .. :try_end_0} :catch_0

    .line 10
    .line 11
    .line 12
    invoke-virtual {p0, p1}, Lcom/dsh/mobile/EntryState;->read(Landroid/content/Context;)Lcom/dsh/mobile/EntryState$Snapshot;

    .line 13
    .line 14
    .line 15
    move-result-object v1

    .line 16
    const-string p2, "shortcutRecent"

    .line 17
    .line 18
    invoke-virtual {v1}, Lcom/dsh/mobile/EntryState$Snapshot;->getShortcutRecent()Ljava/lang/String;

    .line 19
    .line 20
    .line 21
    move-result-object v2

    .line 22
    invoke-virtual {v0, p2, v2}, Lorg/json/JSONObject;->optString(Ljava/lang/String;Ljava/lang/String;)Ljava/lang/String;

    .line 23
    .line 24
    .line 25
    move-result-object v5

    .line 26
    invoke-virtual {v5}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 27
    .line 28
    .line 29
    const-string p2, "shortcutInbox"

    .line 30
    .line 31
    invoke-virtual {v1}, Lcom/dsh/mobile/EntryState$Snapshot;->getShortcutInbox()Ljava/lang/String;

    .line 32
    .line 33
    .line 34
    move-result-object v2

    .line 35
    invoke-virtual {v0, p2, v2}, Lorg/json/JSONObject;->optString(Ljava/lang/String;Ljava/lang/String;)Ljava/lang/String;

    .line 36
    .line 37
    .line 38
    move-result-object v6

    .line 39
    invoke-virtual {v6}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 40
    .line 41
    .line 42
    const/4 v7, 0x7

    .line 43
    const/4 v8, 0x0

    .line 44
    const/4 v2, 0x0

    .line 45
    const/4 v3, 0x0

    .line 46
    const/4 v4, 0x0

    .line 47
    invoke-static/range {v1 .. v8}, Lcom/dsh/mobile/EntryState$Snapshot;->copy$default(Lcom/dsh/mobile/EntryState$Snapshot;Ljava/lang/String;Ljava/lang/String;Ljava/lang/String;Ljava/lang/String;Ljava/lang/String;ILjava/lang/Object;)Lcom/dsh/mobile/EntryState$Snapshot;

    .line 48
    .line 49
    .line 50
    move-result-object p2

    .line 51
    invoke-direct {p0, p1, p2}, Lcom/dsh/mobile/EntryState;->commit(Landroid/content/Context;Lcom/dsh/mobile/EntryState$Snapshot;)V

    .line 52
    .line 53
    .line 54
    :catch_0
    return-void
.end method

.method public final empty()Lcom/dsh/mobile/EntryState$Snapshot;
    .locals 6

    .line 1
    new-instance v0, Lcom/dsh/mobile/EntryState$Snapshot;

    .line 2
    .line 3
    const-string v4, ""

    .line 4
    .line 5
    const-string v5, ""

    .line 6
    .line 7
    const-string v1, ""

    .line 8
    .line 9
    const-string v2, ""

    .line 10
    .line 11
    const-string v3, ""

    .line 12
    .line 13
    invoke-direct/range {v0 .. v5}, Lcom/dsh/mobile/EntryState$Snapshot;-><init>(Ljava/lang/String;Ljava/lang/String;Ljava/lang/String;Ljava/lang/String;Ljava/lang/String;)V

    .line 14
    .line 15
    .line 16
    return-object v0
.end method

.method public final read(Landroid/content/Context;)Lcom/dsh/mobile/EntryState$Snapshot;
    .locals 7

    .line 1
    const-string v0, ""

    .line 2
    .line 3
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 4
    .line 5
    .line 6
    sget-object v1, Lcom/dsh/mobile/EntryState;->cached:Lcom/dsh/mobile/EntryState$Snapshot;

    .line 7
    .line 8
    if-eqz v1, :cond_0

    .line 9
    .line 10
    return-object v1

    .line 11
    :cond_0
    :try_start_0
    const-string v1, "dsh_entry_state"

    .line 12
    .line 13
    const/4 v2, 0x0

    .line 14
    invoke-virtual {p1, v1, v2}, Landroid/content/Context;->getSharedPreferences(Ljava/lang/String;I)Landroid/content/SharedPreferences;

    .line 15
    .line 16
    .line 17
    move-result-object p1

    .line 18
    new-instance v1, Lcom/dsh/mobile/EntryState$Snapshot;

    .line 19
    .line 20
    const-string v2, "recentDevice"

    .line 21
    .line 22
    invoke-interface {p1, v2, v0}, Landroid/content/SharedPreferences;->getString(Ljava/lang/String;Ljava/lang/String;)Ljava/lang/String;

    .line 23
    .line 24
    .line 25
    move-result-object v2

    .line 26
    if-nez v2, :cond_1

    .line 27
    .line 28
    move-object v2, v0

    .line 29
    :cond_1
    const-string v3, "recentSession"

    .line 30
    .line 31
    invoke-interface {p1, v3, v0}, Landroid/content/SharedPreferences;->getString(Ljava/lang/String;Ljava/lang/String;)Ljava/lang/String;

    .line 32
    .line 33
    .line 34
    move-result-object v3

    .line 35
    if-nez v3, :cond_2

    .line 36
    .line 37
    move-object v3, v0

    .line 38
    :cond_2
    const-string v4, "recentTitle"

    .line 39
    .line 40
    invoke-interface {p1, v4, v0}, Landroid/content/SharedPreferences;->getString(Ljava/lang/String;Ljava/lang/String;)Ljava/lang/String;

    .line 41
    .line 42
    .line 43
    move-result-object v4

    .line 44
    if-nez v4, :cond_3

    .line 45
    .line 46
    move-object v4, v0

    .line 47
    :cond_3
    const-string v5, "shortcutRecent"

    .line 48
    .line 49
    invoke-interface {p1, v5, v0}, Landroid/content/SharedPreferences;->getString(Ljava/lang/String;Ljava/lang/String;)Ljava/lang/String;

    .line 50
    .line 51
    .line 52
    move-result-object v5

    .line 53
    if-nez v5, :cond_4

    .line 54
    .line 55
    move-object v5, v0

    .line 56
    :cond_4
    const-string v6, "shortcutInbox"

    .line 57
    .line 58
    invoke-interface {p1, v6, v0}, Landroid/content/SharedPreferences;->getString(Ljava/lang/String;Ljava/lang/String;)Ljava/lang/String;

    .line 59
    .line 60
    .line 61
    move-result-object p1

    .line 62
    if-nez p1, :cond_5

    .line 63
    .line 64
    move-object v6, v0

    .line 65
    goto :goto_0

    .line 66
    :cond_5
    move-object v6, p1

    .line 67
    :goto_0
    invoke-direct/range {v1 .. v6}, Lcom/dsh/mobile/EntryState$Snapshot;-><init>(Ljava/lang/String;Ljava/lang/String;Ljava/lang/String;Ljava/lang/String;Ljava/lang/String;)V
    :try_end_0
    .catch Ljava/lang/Exception; {:try_start_0 .. :try_end_0} :catch_0

    .line 68
    .line 69
    .line 70
    goto :goto_1

    .line 71
    :catch_0
    invoke-virtual {p0}, Lcom/dsh/mobile/EntryState;->empty()Lcom/dsh/mobile/EntryState$Snapshot;

    .line 72
    .line 73
    .line 74
    move-result-object v1

    .line 75
    :goto_1
    sput-object v1, Lcom/dsh/mobile/EntryState;->cached:Lcom/dsh/mobile/EntryState$Snapshot;

    .line 76
    .line 77
    return-object v1
.end method
