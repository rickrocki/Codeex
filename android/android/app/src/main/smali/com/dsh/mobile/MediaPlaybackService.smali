.class public final Lcom/dsh/mobile/MediaPlaybackService;
.super Landroid/app/Service;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"


# annotations
.annotation system Ldalvik/annotation/MemberClasses;
    value = {
        Lcom/dsh/mobile/MediaPlaybackService$Companion;
    }
.end annotation


# static fields
.field public static final ACTION_TOGGLE_PLAYBACK:Ljava/lang/String; = "com.dsh.mobile.media.TOGGLE_PLAYBACK"

.field public static final CLIENT_ACTIVITY:Ljava/lang/String; = "activity"

.field public static final Companion:Lcom/dsh/mobile/MediaPlaybackService$Companion;

.field public static final EXTRA_CLIENT:Ljava/lang/String; = "client"

.field public static final EXTRA_NOTIFICATION:Ljava/lang/String; = "notification"

.field public static final EXTRA_NOTIFICATION_ID:Ljava/lang/String; = "notificationId"

.field public static final NOTIFICATION_ID:I = 0x4b9

.field private static final TAG:Ljava/lang/String; = "MediaPlaybackService"

.field private static volatile activeClient:Ljava/lang/String;

.field private static final controllers:Ljava/util/concurrent/ConcurrentHashMap;
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "Ljava/util/concurrent/ConcurrentHashMap<",
            "Ljava/lang/String;",
            "Lsy0;",
            ">;"
        }
    .end annotation
.end field

.field private static volatile requestedClient:Ljava/lang/String;


# instance fields
.field private activeNotificationId:I

.field private inForeground:Z


# direct methods
.method static constructor <clinit>()V
    .locals 2

    .line 1
    new-instance v0, Lcom/dsh/mobile/MediaPlaybackService$Companion;

    .line 2
    .line 3
    const/4 v1, 0x0

    .line 4
    invoke-direct {v0, v1}, Lcom/dsh/mobile/MediaPlaybackService$Companion;-><init>(Lkotlin/jvm/internal/DefaultConstructorMarker;)V

    .line 5
    .line 6
    .line 7
    sput-object v0, Lcom/dsh/mobile/MediaPlaybackService;->Companion:Lcom/dsh/mobile/MediaPlaybackService$Companion;

    .line 8
    .line 9
    new-instance v0, Ljava/util/concurrent/ConcurrentHashMap;

    .line 10
    .line 11
    invoke-direct {v0}, Ljava/util/concurrent/ConcurrentHashMap;-><init>()V

    .line 12
    .line 13
    .line 14
    sput-object v0, Lcom/dsh/mobile/MediaPlaybackService;->controllers:Ljava/util/concurrent/ConcurrentHashMap;

    .line 15
    .line 16
    return-void
.end method

.method public constructor <init>()V
    .locals 1

    .line 1
    invoke-direct {p0}, Landroid/app/Service;-><init>()V

    .line 2
    .line 3
    .line 4
    const/16 v0, 0x4b9

    .line 5
    .line 6
    iput v0, p0, Lcom/dsh/mobile/MediaPlaybackService;->activeNotificationId:I

    .line 7
    .line 8
    return-void
.end method

.method public static final synthetic access$getActiveClient$cp()Ljava/lang/String;
    .locals 1

    .line 1
    sget-object v0, Lcom/dsh/mobile/MediaPlaybackService;->activeClient:Ljava/lang/String;

    .line 2
    .line 3
    return-object v0
.end method

.method public static final synthetic access$getControllers$cp()Ljava/util/concurrent/ConcurrentHashMap;
    .locals 1

    .line 1
    sget-object v0, Lcom/dsh/mobile/MediaPlaybackService;->controllers:Ljava/util/concurrent/ConcurrentHashMap;

    .line 2
    .line 3
    return-object v0
.end method

.method public static final synthetic access$getRequestedClient$cp()Ljava/lang/String;
    .locals 1

    .line 1
    sget-object v0, Lcom/dsh/mobile/MediaPlaybackService;->requestedClient:Ljava/lang/String;

    .line 2
    .line 3
    return-object v0
.end method

.method public static final synthetic access$setRequestedClient$cp(Ljava/lang/String;)V
    .locals 0

    .line 1
    sput-object p0, Lcom/dsh/mobile/MediaPlaybackService;->requestedClient:Ljava/lang/String;

    .line 2
    .line 3
    return-void
.end method

.method private final cancelNotification(I)V
    .locals 1

    .line 1
    :try_start_0
    const-string v0, "notification"

    .line 2
    .line 3
    invoke-virtual {p0, v0}, Landroid/content/Context;->getSystemService(Ljava/lang/String;)Ljava/lang/Object;

    .line 4
    .line 5
    .line 6
    move-result-object p0

    .line 7
    instance-of v0, p0, Landroid/app/NotificationManager;

    .line 8
    .line 9
    if-eqz v0, :cond_0

    .line 10
    .line 11
    check-cast p0, Landroid/app/NotificationManager;

    .line 12
    .line 13
    goto :goto_0

    .line 14
    :cond_0
    const/4 p0, 0x0

    .line 15
    :goto_0
    if-eqz p0, :cond_1

    .line 16
    .line 17
    invoke-virtual {p0, p1}, Landroid/app/NotificationManager;->cancel(I)V
    :try_end_0
    .catch Ljava/lang/Exception; {:try_start_0 .. :try_end_0} :catch_0

    .line 18
    .line 19
    .line 20
    :catch_0
    :cond_1
    return-void
.end method

.method private final exitWithoutClient(I)V
    .locals 2

    .line 1
    iget-boolean v0, p0, Lcom/dsh/mobile/MediaPlaybackService;->inForeground:Z

    .line 2
    .line 3
    if-eqz v0, :cond_0

    .line 4
    .line 5
    return-void

    .line 6
    :cond_0
    sget-object v0, Lcom/dsh/mobile/MediaPlaybackNotification;->INSTANCE:Lcom/dsh/mobile/MediaPlaybackNotification;

    .line 7
    .line 8
    invoke-virtual {v0, p0}, Lcom/dsh/mobile/MediaPlaybackNotification;->placeholder(Landroid/content/Context;)Landroid/app/Notification;

    .line 9
    .line 10
    .line 11
    move-result-object v0

    .line 12
    if-eqz v0, :cond_1

    .line 13
    .line 14
    const/16 v1, 0x4b9

    .line 15
    .line 16
    invoke-direct {p0, v1, v0}, Lcom/dsh/mobile/MediaPlaybackService;->startForegroundCompat(ILandroid/app/Notification;)Z

    .line 17
    .line 18
    .line 19
    move-result v0

    .line 20
    if-eqz v0, :cond_1

    .line 21
    .line 22
    const/4 v0, 0x1

    .line 23
    iput-boolean v0, p0, Lcom/dsh/mobile/MediaPlaybackService;->inForeground:Z

    .line 24
    .line 25
    iput v1, p0, Lcom/dsh/mobile/MediaPlaybackService;->activeNotificationId:I

    .line 26
    .line 27
    :cond_1
    invoke-virtual {p0, p1}, Landroid/app/Service;->stopSelf(I)V

    .line 28
    .line 29
    .line 30
    return-void
.end method

.method private final notificationOf(Landroid/content/Intent;)Landroid/app/Notification;
    .locals 2

    .line 1
    const-string p0, "notification"

    .line 2
    .line 3
    :try_start_0
    sget v0, Landroid/os/Build$VERSION;->SDK_INT:I

    .line 4
    .line 5
    const/16 v1, 0x21

    .line 6
    .line 7
    if-lt v0, v1, :cond_0

    .line 8
    .line 9
    invoke-static {p1}, Lz0;->o(Landroid/content/Intent;)Ljava/lang/Object;

    .line 10
    .line 11
    .line 12
    move-result-object p0

    .line 13
    check-cast p0, Landroid/app/Notification;

    .line 14
    .line 15
    return-object p0

    .line 16
    :cond_0
    invoke-virtual {p1, p0}, Landroid/content/Intent;->getParcelableExtra(Ljava/lang/String;)Landroid/os/Parcelable;

    .line 17
    .line 18
    .line 19
    move-result-object p0

    .line 20
    check-cast p0, Landroid/app/Notification;
    :try_end_0
    .catchall {:try_start_0 .. :try_end_0} :catchall_0

    .line 21
    .line 22
    return-object p0

    .line 23
    :catchall_0
    move-exception p0

    .line 24
    const-string p1, "MediaPlaybackService"

    .line 25
    .line 26
    const-string v0, "media notification missing"

    .line 27
    .line 28
    invoke-static {p1, v0, p0}, Landroid/util/Log;->w(Ljava/lang/String;Ljava/lang/String;Ljava/lang/Throwable;)I

    .line 29
    .line 30
    .line 31
    const/4 p0, 0x0

    .line 32
    return-object p0
.end method

.method private final startForegroundCompat(ILandroid/app/Notification;)Z
    .locals 2

    .line 1
    :try_start_0
    sget v0, Landroid/os/Build$VERSION;->SDK_INT:I

    .line 2
    .line 3
    const/16 v1, 0x1d

    .line 4
    .line 5
    if-lt v0, v1, :cond_0

    .line 6
    .line 7
    invoke-static {p0, p1, p2}, Ltp1;->q(Lcom/dsh/mobile/MediaPlaybackService;ILandroid/app/Notification;)V

    .line 8
    .line 9
    .line 10
    goto :goto_0

    .line 11
    :cond_0
    invoke-virtual {p0, p1, p2}, Landroid/app/Service;->startForeground(ILandroid/app/Notification;)V
    :try_end_0
    .catchall {:try_start_0 .. :try_end_0} :catchall_0

    .line 12
    .line 13
    .line 14
    :goto_0
    const/4 p0, 0x1

    .line 15
    return p0

    .line 16
    :catchall_0
    move-exception p0

    .line 17
    invoke-virtual {p0}, Ljava/lang/Throwable;->getMessage()Ljava/lang/String;

    .line 18
    .line 19
    .line 20
    move-result-object p0

    .line 21
    const-string p1, "startForeground failed: "

    .line 22
    .line 23
    const-string p2, "MediaPlaybackService"

    .line 24
    .line 25
    invoke-static {p1, p0, p2}, Lc70;->u(Ljava/lang/String;Ljava/lang/String;Ljava/lang/String;)V

    .line 26
    .line 27
    .line 28
    const/4 p0, 0x0

    .line 29
    return p0
.end method

.method private final stopClient(Ljava/lang/String;)V
    .locals 0

    .line 1
    const-string p0, "activity"

    .line 2
    .line 3
    invoke-static {p1, p0}, Lag1;->b(Ljava/lang/Object;Ljava/lang/Object;)Z

    .line 4
    .line 5
    .line 6
    move-result p0

    .line 7
    if-eqz p0, :cond_0

    .line 8
    .line 9
    sget-object p0, Lcom/dsh/mobile/MediaPlayerActivity;->Companion:Lcom/dsh/mobile/MediaPlayerActivity$Companion;

    .line 10
    .line 11
    invoke-virtual {p0}, Lcom/dsh/mobile/MediaPlayerActivity$Companion;->stopFromService()Z

    .line 12
    .line 13
    .line 14
    return-void

    .line 15
    :cond_0
    sget-object p0, Lcom/dsh/mobile/MediaPlaybackService;->controllers:Ljava/util/concurrent/ConcurrentHashMap;

    .line 16
    .line 17
    invoke-virtual {p0, p1}, Ljava/util/concurrent/ConcurrentHashMap;->remove(Ljava/lang/Object;)Ljava/lang/Object;

    .line 18
    .line 19
    .line 20
    move-result-object p0

    .line 21
    check-cast p0, Lsy0;

    .line 22
    .line 23
    if-eqz p0, :cond_1

    .line 24
    .line 25
    invoke-interface {p0}, Lsy0;->invoke()Ljava/lang/Object;

    .line 26
    .line 27
    .line 28
    :cond_1
    return-void
.end method

.method private final stopForegroundCompat(Z)V
    .locals 1

    .line 1
    if-eqz p1, :cond_0

    .line 2
    .line 3
    const/4 p1, 0x2

    .line 4
    goto :goto_0

    .line 5
    :cond_0
    const/4 p1, 0x1

    .line 6
    :goto_0
    :try_start_0
    invoke-virtual {p0, p1}, Landroid/app/Service;->stopForeground(I)V
    :try_end_0
    .catchall {:try_start_0 .. :try_end_0} :catchall_0

    .line 7
    .line 8
    .line 9
    return-void

    .line 10
    :catchall_0
    move-exception p0

    .line 11
    const-string p1, "MediaPlaybackService"

    .line 12
    .line 13
    const-string v0, "stopForeground failed"

    .line 14
    .line 15
    invoke-static {p1, v0, p0}, Landroid/util/Log;->w(Ljava/lang/String;Ljava/lang/String;Ljava/lang/Throwable;)I

    .line 16
    .line 17
    .line 18
    return-void
.end method


# virtual methods
.method public onBind(Landroid/content/Intent;)Landroid/os/IBinder;
    .locals 0

    .line 1
    const/4 p0, 0x0

    .line 2
    return-object p0
.end method

.method public onDestroy()V
    .locals 3

    .line 1
    sget-object v0, Lcom/dsh/mobile/MediaPlaybackService;->activeClient:Ljava/lang/String;

    .line 2
    .line 3
    iget-boolean v1, p0, Lcom/dsh/mobile/MediaPlaybackService;->inForeground:Z

    .line 4
    .line 5
    const-string v2, "activity"

    .line 6
    .line 7
    if-eqz v1, :cond_0

    .line 8
    .line 9
    invoke-static {v0, v2}, Lag1;->b(Ljava/lang/Object;Ljava/lang/Object;)Z

    .line 10
    .line 11
    .line 12
    move-result v1

    .line 13
    invoke-direct {p0, v1}, Lcom/dsh/mobile/MediaPlaybackService;->stopForegroundCompat(Z)V

    .line 14
    .line 15
    .line 16
    :cond_0
    if-eqz v0, :cond_1

    .line 17
    .line 18
    invoke-virtual {v0, v2}, Ljava/lang/Object;->equals(Ljava/lang/Object;)Z

    .line 19
    .line 20
    .line 21
    move-result v0

    .line 22
    if-nez v0, :cond_1

    .line 23
    .line 24
    iget v0, p0, Lcom/dsh/mobile/MediaPlaybackService;->activeNotificationId:I

    .line 25
    .line 26
    invoke-direct {p0, v0}, Lcom/dsh/mobile/MediaPlaybackService;->cancelNotification(I)V

    .line 27
    .line 28
    .line 29
    :cond_1
    const/4 v0, 0x0

    .line 30
    iput-boolean v0, p0, Lcom/dsh/mobile/MediaPlaybackService;->inForeground:Z

    .line 31
    .line 32
    const/4 v0, 0x0

    .line 33
    sput-object v0, Lcom/dsh/mobile/MediaPlaybackService;->activeClient:Ljava/lang/String;

    .line 34
    .line 35
    sput-object v0, Lcom/dsh/mobile/MediaPlaybackService;->requestedClient:Ljava/lang/String;

    .line 36
    .line 37
    const/16 v0, 0x4b9

    .line 38
    .line 39
    iput v0, p0, Lcom/dsh/mobile/MediaPlaybackService;->activeNotificationId:I

    .line 40
    .line 41
    invoke-super {p0}, Landroid/app/Service;->onDestroy()V

    .line 42
    .line 43
    .line 44
    return-void
.end method

.method public onStartCommand(Landroid/content/Intent;II)I
    .locals 5

    .line 1
    const/4 p2, 0x0

    .line 2
    if-eqz p1, :cond_0

    .line 3
    .line 4
    invoke-virtual {p1}, Landroid/content/Intent;->getAction()Ljava/lang/String;

    .line 5
    .line 6
    .line 7
    move-result-object v0

    .line 8
    goto :goto_0

    .line 9
    :cond_0
    move-object v0, p2

    .line 10
    :goto_0
    const-string v1, "com.dsh.mobile.media.TOGGLE_PLAYBACK"

    .line 11
    .line 12
    invoke-static {v0, v1}, Lag1;->b(Ljava/lang/Object;Ljava/lang/Object;)Z

    .line 13
    .line 14
    .line 15
    move-result v0

    .line 16
    const/4 v1, 0x2

    .line 17
    if-eqz v0, :cond_2

    .line 18
    .line 19
    sget-object p1, Lcom/dsh/mobile/MediaPlayerActivity;->Companion:Lcom/dsh/mobile/MediaPlayerActivity$Companion;

    .line 20
    .line 21
    invoke-virtual {p1}, Lcom/dsh/mobile/MediaPlayerActivity$Companion;->toggleFromNotification()Z

    .line 22
    .line 23
    .line 24
    move-result p1

    .line 25
    if-nez p1, :cond_1

    .line 26
    .line 27
    invoke-direct {p0, p3}, Lcom/dsh/mobile/MediaPlaybackService;->exitWithoutClient(I)V

    .line 28
    .line 29
    .line 30
    :cond_1
    return v1

    .line 31
    :cond_2
    if-nez p1, :cond_3

    .line 32
    .line 33
    invoke-direct {p0, p3}, Lcom/dsh/mobile/MediaPlaybackService;->exitWithoutClient(I)V

    .line 34
    .line 35
    .line 36
    return v1

    .line 37
    :cond_3
    const-string v0, "client"

    .line 38
    .line 39
    invoke-virtual {p1, v0}, Landroid/content/Intent;->getStringExtra(Ljava/lang/String;)Ljava/lang/String;

    .line 40
    .line 41
    .line 42
    move-result-object v0

    .line 43
    const-string v2, "activity"

    .line 44
    .line 45
    if-nez v0, :cond_4

    .line 46
    .line 47
    move-object v0, v2

    .line 48
    :cond_4
    invoke-virtual {v0, v2}, Ljava/lang/Object;->equals(Ljava/lang/Object;)Z

    .line 49
    .line 50
    .line 51
    move-result v2

    .line 52
    if-eqz v2, :cond_5

    .line 53
    .line 54
    sget-object v2, Lcom/dsh/mobile/MediaPlayerActivity;->Companion:Lcom/dsh/mobile/MediaPlayerActivity$Companion;

    .line 55
    .line 56
    invoke-virtual {v2}, Lcom/dsh/mobile/MediaPlayerActivity$Companion;->getPageOpen()Z

    .line 57
    .line 58
    .line 59
    move-result v2

    .line 60
    if-nez v2, :cond_6

    .line 61
    .line 62
    invoke-direct {p0, p3}, Lcom/dsh/mobile/MediaPlaybackService;->exitWithoutClient(I)V

    .line 63
    .line 64
    .line 65
    return v1

    .line 66
    :cond_5
    sget-object v2, Lcom/dsh/mobile/MediaPlaybackService;->controllers:Ljava/util/concurrent/ConcurrentHashMap;

    .line 67
    .line 68
    invoke-virtual {v2, v0}, Ljava/util/concurrent/ConcurrentHashMap;->containsKey(Ljava/lang/Object;)Z

    .line 69
    .line 70
    .line 71
    move-result v2

    .line 72
    if-nez v2, :cond_6

    .line 73
    .line 74
    invoke-direct {p0, p3}, Lcom/dsh/mobile/MediaPlaybackService;->exitWithoutClient(I)V

    .line 75
    .line 76
    .line 77
    return v1

    .line 78
    :cond_6
    invoke-direct {p0, p1}, Lcom/dsh/mobile/MediaPlaybackService;->notificationOf(Landroid/content/Intent;)Landroid/app/Notification;

    .line 79
    .line 80
    .line 81
    move-result-object v2

    .line 82
    if-nez v2, :cond_7

    .line 83
    .line 84
    invoke-direct {p0, p3}, Lcom/dsh/mobile/MediaPlaybackService;->exitWithoutClient(I)V

    .line 85
    .line 86
    .line 87
    return v1

    .line 88
    :cond_7
    const-string v3, "notificationId"

    .line 89
    .line 90
    const/16 v4, 0x4b9

    .line 91
    .line 92
    invoke-virtual {p1, v3, v4}, Landroid/content/Intent;->getIntExtra(Ljava/lang/String;I)I

    .line 93
    .line 94
    .line 95
    move-result p1

    .line 96
    invoke-static {p1}, Ljava/lang/Integer;->valueOf(I)Ljava/lang/Integer;

    .line 97
    .line 98
    .line 99
    move-result-object p1

    .line 100
    invoke-virtual {p1}, Ljava/lang/Number;->intValue()I

    .line 101
    .line 102
    .line 103
    move-result v3

    .line 104
    if-lez v3, :cond_8

    .line 105
    .line 106
    move-object p2, p1

    .line 107
    :cond_8
    if-eqz p2, :cond_9

    .line 108
    .line 109
    invoke-virtual {p2}, Ljava/lang/Integer;->intValue()I

    .line 110
    .line 111
    .line 112
    move-result v4

    .line 113
    :cond_9
    sget-object p1, Lcom/dsh/mobile/MediaPlaybackService;->activeClient:Ljava/lang/String;

    .line 114
    .line 115
    iget p2, p0, Lcom/dsh/mobile/MediaPlaybackService;->activeNotificationId:I

    .line 116
    .line 117
    iget-boolean v3, p0, Lcom/dsh/mobile/MediaPlaybackService;->inForeground:Z

    .line 118
    .line 119
    invoke-direct {p0, v4, v2}, Lcom/dsh/mobile/MediaPlaybackService;->startForegroundCompat(ILandroid/app/Notification;)Z

    .line 120
    .line 121
    .line 122
    move-result v2

    .line 123
    if-nez v2, :cond_a

    .line 124
    .line 125
    invoke-virtual {p0, p3}, Landroid/app/Service;->stopSelf(I)V

    .line 126
    .line 127
    .line 128
    return v1

    .line 129
    :cond_a
    const/4 p3, 0x1

    .line 130
    iput-boolean p3, p0, Lcom/dsh/mobile/MediaPlaybackService;->inForeground:Z

    .line 131
    .line 132
    iput v4, p0, Lcom/dsh/mobile/MediaPlaybackService;->activeNotificationId:I

    .line 133
    .line 134
    sput-object v0, Lcom/dsh/mobile/MediaPlaybackService;->activeClient:Ljava/lang/String;

    .line 135
    .line 136
    if-eqz p1, :cond_b

    .line 137
    .line 138
    invoke-virtual {p1, v0}, Ljava/lang/Object;->equals(Ljava/lang/Object;)Z

    .line 139
    .line 140
    .line 141
    move-result p3

    .line 142
    if-nez p3, :cond_b

    .line 143
    .line 144
    invoke-direct {p0, p1}, Lcom/dsh/mobile/MediaPlaybackService;->stopClient(Ljava/lang/String;)V

    .line 145
    .line 146
    .line 147
    :cond_b
    if-eqz v3, :cond_c

    .line 148
    .line 149
    if-eq p2, v4, :cond_c

    .line 150
    .line 151
    invoke-direct {p0, p2}, Lcom/dsh/mobile/MediaPlaybackService;->cancelNotification(I)V

    .line 152
    .line 153
    .line 154
    :cond_c
    return v1
.end method
