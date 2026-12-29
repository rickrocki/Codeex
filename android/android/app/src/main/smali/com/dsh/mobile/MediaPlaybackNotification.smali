.class public final Lcom/dsh/mobile/MediaPlaybackNotification;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"


# static fields
.field public static final CHANNEL_ID:Ljava/lang/String; = "dsh.media.playback"

.field public static final CLIENT_SPEAK:Ljava/lang/String; = "speak"

.field public static final CLIENT_VOICE_NOTE:Ljava/lang/String; = "voice-note"

.field private static final CONTENT_REQUEST_CODE:I = 0x4b6

.field public static final INSTANCE:Lcom/dsh/mobile/MediaPlaybackNotification;

.field public static final SPEAK_NOTIFICATION_ID:I = 0x4b4

.field private static final TAG:Ljava/lang/String; = "MediaPlaybackNotification"

.field public static final VOICE_NOTE_NOTIFICATION_ID:I = 0x4b5


# direct methods
.method static constructor <clinit>()V
    .locals 1

    .line 1
    new-instance v0, Lcom/dsh/mobile/MediaPlaybackNotification;

    .line 2
    .line 3
    invoke-direct {v0}, Lcom/dsh/mobile/MediaPlaybackNotification;-><init>()V

    .line 4
    .line 5
    .line 6
    sput-object v0, Lcom/dsh/mobile/MediaPlaybackNotification;->INSTANCE:Lcom/dsh/mobile/MediaPlaybackNotification;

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

.method private final build(Landroid/content/Context;)Landroid/app/Notification;
    .locals 4

    .line 1
    :try_start_0
    new-instance p0, Landroid/content/Intent;

    .line 2
    .line 3
    const-class v0, Lcom/dsh/mobile/MainActivity;

    .line 4
    .line 5
    invoke-direct {p0, p1, v0}, Landroid/content/Intent;-><init>(Landroid/content/Context;Ljava/lang/Class;)V

    .line 6
    .line 7
    .line 8
    const/high16 v0, 0x24000000

    .line 9
    .line 10
    invoke-virtual {p0, v0}, Landroid/content/Intent;->addFlags(I)Landroid/content/Intent;

    .line 11
    .line 12
    .line 13
    move-result-object p0

    .line 14
    invoke-virtual {p0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 15
    .line 16
    .line 17
    const/high16 v0, 0xc000000

    .line 18
    .line 19
    const/16 v1, 0x4b6

    .line 20
    .line 21
    invoke-static {p1, v1, p0, v0}, Landroid/app/PendingIntent;->getActivity(Landroid/content/Context;ILandroid/content/Intent;I)Landroid/app/PendingIntent;

    .line 22
    .line 23
    .line 24
    move-result-object p0

    .line 25
    sget v0, Landroid/os/Build$VERSION;->SDK_INT:I

    .line 26
    .line 27
    const/16 v1, 0x1a

    .line 28
    .line 29
    if-lt v0, v1, :cond_0

    .line 30
    .line 31
    invoke-static {}, Lo50;->t()V

    .line 32
    .line 33
    .line 34
    invoke-static {p1}, Lk90;->b(Landroid/content/Context;)Landroid/app/Notification$Builder;

    .line 35
    .line 36
    .line 37
    move-result-object v1

    .line 38
    goto :goto_0

    .line 39
    :cond_0
    new-instance v1, Landroid/app/Notification$Builder;

    .line 40
    .line 41
    invoke-direct {v1, p1}, Landroid/app/Notification$Builder;-><init>(Landroid/content/Context;)V

    .line 42
    .line 43
    .line 44
    :goto_0
    sget v2, Lcom/dsh/mobile/R$drawable;->ic_stat_task:I

    .line 45
    .line 46
    invoke-virtual {v1, v2}, Landroid/app/Notification$Builder;->setSmallIcon(I)Landroid/app/Notification$Builder;

    .line 47
    .line 48
    .line 49
    move-result-object v2

    .line 50
    sget v3, Lcom/dsh/mobile/R$string;->app_name:I

    .line 51
    .line 52
    invoke-virtual {p1, v3}, Landroid/content/Context;->getString(I)Ljava/lang/String;

    .line 53
    .line 54
    .line 55
    move-result-object v3

    .line 56
    invoke-virtual {v2, v3}, Landroid/app/Notification$Builder;->setContentTitle(Ljava/lang/CharSequence;)Landroid/app/Notification$Builder;

    .line 57
    .line 58
    .line 59
    move-result-object v2

    .line 60
    sget v3, Lcom/dsh/mobile/R$string;->media_playback_channel_name:I

    .line 61
    .line 62
    invoke-virtual {p1, v3}, Landroid/content/Context;->getString(I)Ljava/lang/String;

    .line 63
    .line 64
    .line 65
    move-result-object p1

    .line 66
    invoke-virtual {v2, p1}, Landroid/app/Notification$Builder;->setContentText(Ljava/lang/CharSequence;)Landroid/app/Notification$Builder;

    .line 67
    .line 68
    .line 69
    move-result-object p1

    .line 70
    invoke-virtual {p1, p0}, Landroid/app/Notification$Builder;->setContentIntent(Landroid/app/PendingIntent;)Landroid/app/Notification$Builder;

    .line 71
    .line 72
    .line 73
    move-result-object p0

    .line 74
    const/4 p1, 0x1

    .line 75
    invoke-virtual {p0, p1}, Landroid/app/Notification$Builder;->setOngoing(Z)Landroid/app/Notification$Builder;

    .line 76
    .line 77
    .line 78
    move-result-object p0

    .line 79
    invoke-virtual {p0, p1}, Landroid/app/Notification$Builder;->setOnlyAlertOnce(Z)Landroid/app/Notification$Builder;

    .line 80
    .line 81
    .line 82
    move-result-object p0

    .line 83
    invoke-virtual {p0, p1}, Landroid/app/Notification$Builder;->setVisibility(I)Landroid/app/Notification$Builder;

    .line 84
    .line 85
    .line 86
    move-result-object p0

    .line 87
    const-string p1, "transport"

    .line 88
    .line 89
    invoke-virtual {p0, p1}, Landroid/app/Notification$Builder;->setCategory(Ljava/lang/String;)Landroid/app/Notification$Builder;

    .line 90
    .line 91
    .line 92
    const/16 p0, 0x1f

    .line 93
    .line 94
    if-lt v0, p0, :cond_1

    .line 95
    .line 96
    invoke-static {v1}, Lpe0;->v(Landroid/app/Notification$Builder;)V

    .line 97
    .line 98
    .line 99
    :cond_1
    invoke-virtual {v1}, Landroid/app/Notification$Builder;->build()Landroid/app/Notification;

    .line 100
    .line 101
    .line 102
    move-result-object p0
    :try_end_0
    .catch Ljava/lang/Exception; {:try_start_0 .. :try_end_0} :catch_0

    .line 103
    return-object p0

    .line 104
    :catch_0
    move-exception p0

    .line 105
    const-string p1, "MediaPlaybackNotification"

    .line 106
    .line 107
    const-string v0, "media notification build failed"

    .line 108
    .line 109
    invoke-static {p1, v0, p0}, Landroid/util/Log;->w(Ljava/lang/String;Ljava/lang/String;Ljava/lang/Throwable;)I

    .line 110
    .line 111
    .line 112
    const/4 p0, 0x0

    .line 113
    return-object p0
.end method


# virtual methods
.method public final ensureChannel(Landroid/content/Context;)V
    .locals 3

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    sget p0, Landroid/os/Build$VERSION;->SDK_INT:I

    .line 5
    .line 6
    const/16 v0, 0x1a

    .line 7
    .line 8
    if-lt p0, v0, :cond_1

    .line 9
    .line 10
    const-string p0, "notification"

    .line 11
    .line 12
    invoke-virtual {p1, p0}, Landroid/content/Context;->getSystemService(Ljava/lang/String;)Ljava/lang/Object;

    .line 13
    .line 14
    .line 15
    move-result-object p0

    .line 16
    instance-of v0, p0, Landroid/app/NotificationManager;

    .line 17
    .line 18
    if-eqz v0, :cond_0

    .line 19
    .line 20
    check-cast p0, Landroid/app/NotificationManager;

    .line 21
    .line 22
    goto :goto_0

    .line 23
    :cond_0
    const/4 p0, 0x0

    .line 24
    :goto_0
    if-eqz p0, :cond_1

    .line 25
    .line 26
    const-string v0, "dsh.media.playback"

    .line 27
    .line 28
    invoke-virtual {p0, v0}, Landroid/app/NotificationManager;->getNotificationChannel(Ljava/lang/String;)Landroid/app/NotificationChannel;

    .line 29
    .line 30
    .line 31
    move-result-object v1

    .line 32
    if-eqz v1, :cond_2

    .line 33
    .line 34
    :cond_1
    return-void

    .line 35
    :cond_2
    :try_start_0
    invoke-static {}, Lcr;->j()V

    .line 36
    .line 37
    .line 38
    sget v1, Lcom/dsh/mobile/R$string;->media_playback_channel_name:I

    .line 39
    .line 40
    invoke-virtual {p1, v1}, Landroid/content/Context;->getString(I)Ljava/lang/String;

    .line 41
    .line 42
    .line 43
    move-result-object p1

    .line 44
    new-instance v1, Landroid/app/NotificationChannel;

    .line 45
    .line 46
    const/4 v2, 0x2

    .line 47
    invoke-direct {v1, v0, p1, v2}, Landroid/app/NotificationChannel;-><init>(Ljava/lang/String;Ljava/lang/CharSequence;I)V

    .line 48
    .line 49
    .line 50
    const/4 p1, 0x0

    .line 51
    invoke-virtual {v1, p1}, Landroid/app/NotificationChannel;->setShowBadge(Z)V

    .line 52
    .line 53
    .line 54
    invoke-virtual {p0, v1}, Landroid/app/NotificationManager;->createNotificationChannel(Landroid/app/NotificationChannel;)V
    :try_end_0
    .catch Ljava/lang/Exception; {:try_start_0 .. :try_end_0} :catch_0

    .line 55
    .line 56
    .line 57
    return-void

    .line 58
    :catch_0
    move-exception p0

    .line 59
    const-string p1, "MediaPlaybackNotification"

    .line 60
    .line 61
    const-string v0, "media channel failed"

    .line 62
    .line 63
    invoke-static {p1, v0, p0}, Landroid/util/Log;->w(Ljava/lang/String;Ljava/lang/String;Ljava/lang/Throwable;)I

    .line 64
    .line 65
    .line 66
    return-void
.end method

.method public final placeholder(Landroid/content/Context;)Landroid/app/Notification;
    .locals 0

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    invoke-virtual {p0, p1}, Lcom/dsh/mobile/MediaPlaybackNotification;->ensureChannel(Landroid/content/Context;)V

    .line 5
    .line 6
    .line 7
    invoke-direct {p0, p1}, Lcom/dsh/mobile/MediaPlaybackNotification;->build(Landroid/content/Context;)Landroid/app/Notification;

    .line 8
    .line 9
    .line 10
    move-result-object p0

    .line 11
    return-object p0
.end method

.method public final start(Landroid/content/Context;Ljava/lang/String;Lsy0;)Z
    .locals 1
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "(",
            "Landroid/content/Context;",
            "Ljava/lang/String;",
            "Lsy0;",
            ")Z"
        }
    .end annotation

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
    sget-object v0, Lcom/dsh/mobile/MediaPlaybackService;->Companion:Lcom/dsh/mobile/MediaPlaybackService$Companion;

    .line 11
    .line 12
    invoke-virtual {v0, p2, p3}, Lcom/dsh/mobile/MediaPlaybackService$Companion;->registerController(Ljava/lang/String;Lsy0;)V

    .line 13
    .line 14
    .line 15
    invoke-virtual {p0, p1}, Lcom/dsh/mobile/MediaPlaybackNotification;->ensureChannel(Landroid/content/Context;)V

    .line 16
    .line 17
    .line 18
    invoke-direct {p0, p1}, Lcom/dsh/mobile/MediaPlaybackNotification;->build(Landroid/content/Context;)Landroid/app/Notification;

    .line 19
    .line 20
    .line 21
    move-result-object p0

    .line 22
    if-nez p0, :cond_1

    .line 23
    .line 24
    invoke-virtual {v0, p2}, Lcom/dsh/mobile/MediaPlaybackService$Companion;->isActiveClient(Ljava/lang/String;)Z

    .line 25
    .line 26
    .line 27
    move-result p0

    .line 28
    if-nez p0, :cond_0

    .line 29
    .line 30
    invoke-virtual {v0, p2}, Lcom/dsh/mobile/MediaPlaybackService$Companion;->unregisterController(Ljava/lang/String;)V

    .line 31
    .line 32
    .line 33
    :cond_0
    const/4 p0, 0x0

    .line 34
    return p0

    .line 35
    :cond_1
    const-string p3, "speak"

    .line 36
    .line 37
    invoke-virtual {p2, p3}, Ljava/lang/Object;->equals(Ljava/lang/Object;)Z

    .line 38
    .line 39
    .line 40
    move-result p3

    .line 41
    if-eqz p3, :cond_2

    .line 42
    .line 43
    const/16 p3, 0x4b4

    .line 44
    .line 45
    goto :goto_0

    .line 46
    :cond_2
    const/16 p3, 0x4b5

    .line 47
    .line 48
    :goto_0
    invoke-virtual {v0, p1, p0, p2, p3}, Lcom/dsh/mobile/MediaPlaybackService$Companion;->start(Landroid/content/Context;Landroid/app/Notification;Ljava/lang/String;I)Z

    .line 49
    .line 50
    .line 51
    move-result p0

    .line 52
    if-nez p0, :cond_3

    .line 53
    .line 54
    invoke-virtual {v0, p2}, Lcom/dsh/mobile/MediaPlaybackService$Companion;->isActiveClient(Ljava/lang/String;)Z

    .line 55
    .line 56
    .line 57
    move-result p1

    .line 58
    if-nez p1, :cond_3

    .line 59
    .line 60
    invoke-virtual {v0, p2}, Lcom/dsh/mobile/MediaPlaybackService$Companion;->unregisterController(Ljava/lang/String;)V

    .line 61
    .line 62
    .line 63
    :cond_3
    return p0
.end method

.method public final stop(Landroid/content/Context;Ljava/lang/String;)V
    .locals 0

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    invoke-virtual {p2}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 5
    .line 6
    .line 7
    sget-object p0, Lcom/dsh/mobile/MediaPlaybackService;->Companion:Lcom/dsh/mobile/MediaPlaybackService$Companion;

    .line 8
    .line 9
    invoke-virtual {p0, p1, p2}, Lcom/dsh/mobile/MediaPlaybackService$Companion;->stop(Landroid/content/Context;Ljava/lang/String;)V

    .line 10
    .line 11
    .line 12
    return-void
.end method
