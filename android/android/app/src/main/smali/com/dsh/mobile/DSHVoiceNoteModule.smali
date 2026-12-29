.class public final Lcom/dsh/mobile/DSHVoiceNoteModule;
.super Lcom/facebook/react/bridge/ReactContextBaseJavaModule;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"


# annotations
.annotation system Ldalvik/annotation/MemberClasses;
    value = {
        Lcom/dsh/mobile/DSHVoiceNoteModule$Companion;
    }
.end annotation


# static fields
.field public static final Companion:Lcom/dsh/mobile/DSHVoiceNoteModule$Companion;

.field public static final EVENT_STATE:Ljava/lang/String; = "dsh.voiceNote.state"

.field private static final TICK_MS:J = 0x96L


# instance fields
.field private focusRequest:Landroid/media/AudioFocusRequest;

.field private loadedPath:Ljava/lang/String;

.field private final main:Landroid/os/Handler;

.field private player:Landroid/media/MediaPlayer;

.field private final reactContext:Lcom/facebook/react/bridge/ReactApplicationContext;

.field private serviceActive:Z

.field private ticker:Ljava/lang/Runnable;


# direct methods
.method static constructor <clinit>()V
    .locals 2

    .line 1
    new-instance v0, Lcom/dsh/mobile/DSHVoiceNoteModule$Companion;

    .line 2
    .line 3
    const/4 v1, 0x0

    .line 4
    invoke-direct {v0, v1}, Lcom/dsh/mobile/DSHVoiceNoteModule$Companion;-><init>(Lkotlin/jvm/internal/DefaultConstructorMarker;)V

    .line 5
    .line 6
    .line 7
    sput-object v0, Lcom/dsh/mobile/DSHVoiceNoteModule;->Companion:Lcom/dsh/mobile/DSHVoiceNoteModule$Companion;

    .line 8
    .line 9
    return-void
.end method

.method public constructor <init>(Lcom/facebook/react/bridge/ReactApplicationContext;)V
    .locals 1

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    invoke-direct {p0, p1}, Lcom/facebook/react/bridge/ReactContextBaseJavaModule;-><init>(Lcom/facebook/react/bridge/ReactApplicationContext;)V

    .line 5
    .line 6
    .line 7
    iput-object p1, p0, Lcom/dsh/mobile/DSHVoiceNoteModule;->reactContext:Lcom/facebook/react/bridge/ReactApplicationContext;

    .line 8
    .line 9
    new-instance p1, Landroid/os/Handler;

    .line 10
    .line 11
    invoke-static {}, Landroid/os/Looper;->getMainLooper()Landroid/os/Looper;

    .line 12
    .line 13
    .line 14
    move-result-object v0

    .line 15
    invoke-direct {p1, v0}, Landroid/os/Handler;-><init>(Landroid/os/Looper;)V

    .line 16
    .line 17
    .line 18
    iput-object p1, p0, Lcom/dsh/mobile/DSHVoiceNoteModule;->main:Landroid/os/Handler;

    .line 19
    .line 20
    return-void
.end method

.method public static synthetic a(Lcom/dsh/mobile/DSHVoiceNoteModule;)V
    .locals 0

    .line 1
    invoke-static {p0}, Lcom/dsh/mobile/DSHVoiceNoteModule;->ensureService$lambda$0$0(Lcom/dsh/mobile/DSHVoiceNoteModule;)V

    .line 2
    .line 3
    .line 4
    return-void
.end method

.method public static final synthetic access$emit(Lcom/dsh/mobile/DSHVoiceNoteModule;Ljava/lang/String;ZII)V
    .locals 0

    .line 1
    invoke-direct {p0, p1, p2, p3, p4}, Lcom/dsh/mobile/DSHVoiceNoteModule;->emit(Ljava/lang/String;ZII)V

    .line 2
    .line 3
    .line 4
    return-void
.end method

.method public static final synthetic access$getLoadedPath$p(Lcom/dsh/mobile/DSHVoiceNoteModule;)Ljava/lang/String;
    .locals 0

    .line 1
    iget-object p0, p0, Lcom/dsh/mobile/DSHVoiceNoteModule;->loadedPath:Ljava/lang/String;

    .line 2
    .line 3
    return-object p0
.end method

.method public static final synthetic access$getMain$p(Lcom/dsh/mobile/DSHVoiceNoteModule;)Landroid/os/Handler;
    .locals 0

    .line 1
    iget-object p0, p0, Lcom/dsh/mobile/DSHVoiceNoteModule;->main:Landroid/os/Handler;

    .line 2
    .line 3
    return-object p0
.end method

.method public static final synthetic access$getPlayer$p(Lcom/dsh/mobile/DSHVoiceNoteModule;)Landroid/media/MediaPlayer;
    .locals 0

    .line 1
    iget-object p0, p0, Lcom/dsh/mobile/DSHVoiceNoteModule;->player:Landroid/media/MediaPlayer;

    .line 2
    .line 3
    return-object p0
.end method

.method public static synthetic b(Lcom/facebook/react/bridge/ReactApplicationContext;Lcom/facebook/react/bridge/WritableMap;)V
    .locals 0

    .line 1
    invoke-static {p0, p1}, Lcom/dsh/mobile/DSHVoiceNoteModule;->emit$lambda$1(Lcom/facebook/react/bridge/ReactApplicationContext;Lcom/facebook/react/bridge/WritableMap;)V

    .line 2
    .line 3
    .line 4
    return-void
.end method

.method public static synthetic c(Lcom/dsh/mobile/DSHVoiceNoteModule;)V
    .locals 0

    .line 1
    invoke-static {p0}, Lcom/dsh/mobile/DSHVoiceNoteModule;->pause$lambda$0(Lcom/dsh/mobile/DSHVoiceNoteModule;)V

    .line 2
    .line 3
    .line 4
    return-void
.end method

.method private final cleanPath(Ljava/lang/String;)Ljava/lang/String;
    .locals 1

    .line 1
    invoke-static {p1}, Lrq2;->R(Ljava/lang/CharSequence;)Ljava/lang/CharSequence;

    .line 2
    .line 3
    .line 4
    move-result-object p0

    .line 5
    invoke-virtual {p0}, Ljava/lang/Object;->toString()Ljava/lang/String;

    .line 6
    .line 7
    .line 8
    move-result-object p0

    .line 9
    const/4 p1, 0x0

    .line 10
    const-string v0, "file://"

    .line 11
    .line 12
    invoke-static {p0, v0, p1}, Lzq2;->o(Ljava/lang/String;Ljava/lang/String;Z)Z

    .line 13
    .line 14
    .line 15
    move-result p1

    .line 16
    if-eqz p1, :cond_0

    .line 17
    .line 18
    invoke-static {p0, v0}, Lrq2;->E(Ljava/lang/String;Ljava/lang/String;)Ljava/lang/String;

    .line 19
    .line 20
    .line 21
    move-result-object p0

    .line 22
    :cond_0
    :try_start_0
    const-string p1, "UTF-8"

    .line 23
    .line 24
    invoke-static {p0, p1}, Ljava/net/URLDecoder;->decode(Ljava/lang/String;Ljava/lang/String;)Ljava/lang/String;

    .line 25
    .line 26
    .line 27
    move-result-object p1

    .line 28
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;
    :try_end_0
    .catch Ljava/lang/Exception; {:try_start_0 .. :try_end_0} :catch_0

    .line 29
    .line 30
    .line 31
    return-object p1

    .line 32
    :catch_0
    return-object p0
.end method

.method public static synthetic d(Lcom/facebook/react/bridge/Promise;Lcom/dsh/mobile/DSHVoiceNoteModule;Ljava/lang/String;)V
    .locals 0

    .line 1
    invoke-static {p0, p1, p2}, Lcom/dsh/mobile/DSHVoiceNoteModule;->play$lambda$0(Lcom/facebook/react/bridge/Promise;Lcom/dsh/mobile/DSHVoiceNoteModule;Ljava/lang/String;)V

    .line 2
    .line 3
    .line 4
    return-void
.end method

.method public static synthetic e(Lcom/dsh/mobile/DSHVoiceNoteModule;)V
    .locals 0

    .line 1
    invoke-static {p0}, Lcom/dsh/mobile/DSHVoiceNoteModule;->invalidate$lambda$0(Lcom/dsh/mobile/DSHVoiceNoteModule;)V

    .line 2
    .line 3
    .line 4
    return-void
.end method

.method private final emit(Ljava/lang/String;ZII)V
    .locals 3

    .line 1
    invoke-virtual {p0}, Lcom/facebook/react/bridge/BaseJavaModule;->getReactApplicationContext()Lcom/facebook/react/bridge/ReactApplicationContext;

    .line 2
    .line 3
    .line 4
    move-result-object v0

    .line 5
    invoke-virtual {v0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 6
    .line 7
    .line 8
    invoke-virtual {v0}, Lcom/facebook/react/bridge/ReactContext;->hasActiveReactInstance()Z

    .line 9
    .line 10
    .line 11
    move-result v1

    .line 12
    if-nez v1, :cond_0

    .line 13
    .line 14
    return-void

    .line 15
    :cond_0
    invoke-static {}, Lcom/facebook/react/bridge/Arguments;->createMap()Lcom/facebook/react/bridge/WritableMap;

    .line 16
    .line 17
    .line 18
    move-result-object v1

    .line 19
    const-string v2, "path"

    .line 20
    .line 21
    invoke-interface {v1, v2, p1}, Lcom/facebook/react/bridge/WritableMap;->putString(Ljava/lang/String;Ljava/lang/String;)V

    .line 22
    .line 23
    .line 24
    const-string p1, "positionMs"

    .line 25
    .line 26
    const/4 v2, 0x0

    .line 27
    invoke-static {v2, p3}, Ljava/lang/Math;->max(II)I

    .line 28
    .line 29
    .line 30
    move-result p3

    .line 31
    invoke-interface {v1, p1, p3}, Lcom/facebook/react/bridge/WritableMap;->putInt(Ljava/lang/String;I)V

    .line 32
    .line 33
    .line 34
    const-string p1, "durationMs"

    .line 35
    .line 36
    invoke-static {v2, p4}, Ljava/lang/Math;->max(II)I

    .line 37
    .line 38
    .line 39
    move-result p3

    .line 40
    invoke-interface {v1, p1, p3}, Lcom/facebook/react/bridge/WritableMap;->putInt(Ljava/lang/String;I)V

    .line 41
    .line 42
    .line 43
    const-string p1, "playing"

    .line 44
    .line 45
    invoke-interface {v1, p1, p2}, Lcom/facebook/react/bridge/WritableMap;->putBoolean(Ljava/lang/String;Z)V

    .line 46
    .line 47
    .line 48
    iget-object p0, p0, Lcom/dsh/mobile/DSHVoiceNoteModule;->main:Landroid/os/Handler;

    .line 49
    .line 50
    new-instance p1, Lz80;

    .line 51
    .line 52
    invoke-direct {p1, v0, v1, v2}, Lz80;-><init>(Lcom/facebook/react/bridge/ReactApplicationContext;Lcom/facebook/react/bridge/WritableMap;B)V

    .line 53
    .line 54
    .line 55
    invoke-virtual {p0, p1}, Landroid/os/Handler;->post(Ljava/lang/Runnable;)Z

    .line 56
    .line 57
    .line 58
    return-void
.end method

.method private static final emit$lambda$1(Lcom/facebook/react/bridge/ReactApplicationContext;Lcom/facebook/react/bridge/WritableMap;)V
    .locals 1

    .line 1
    invoke-virtual {p0}, Lcom/facebook/react/bridge/ReactContext;->hasActiveReactInstance()Z

    .line 2
    .line 3
    .line 4
    move-result v0

    .line 5
    if-eqz v0, :cond_0

    .line 6
    .line 7
    const-class v0, Lcom/facebook/react/modules/core/DeviceEventManagerModule$RCTDeviceEventEmitter;

    .line 8
    .line 9
    invoke-virtual {p0, v0}, Lcom/facebook/react/bridge/ReactContext;->getJSModule(Ljava/lang/Class;)Lcom/facebook/react/bridge/JavaScriptModule;

    .line 10
    .line 11
    .line 12
    move-result-object p0

    .line 13
    check-cast p0, Lcom/facebook/react/modules/core/DeviceEventManagerModule$RCTDeviceEventEmitter;

    .line 14
    .line 15
    const-string v0, "dsh.voiceNote.state"

    .line 16
    .line 17
    invoke-interface {p0, v0, p1}, Lcom/facebook/react/modules/core/DeviceEventManagerModule$RCTDeviceEventEmitter;->emit(Ljava/lang/String;Ljava/lang/Object;)V

    .line 18
    .line 19
    .line 20
    :cond_0
    return-void
.end method

.method private final ensureService()V
    .locals 4

    .line 1
    sget-object v0, Lcom/dsh/mobile/MediaPlaybackNotification;->INSTANCE:Lcom/dsh/mobile/MediaPlaybackNotification;

    .line 2
    .line 3
    iget-object v1, p0, Lcom/dsh/mobile/DSHVoiceNoteModule;->reactContext:Lcom/facebook/react/bridge/ReactApplicationContext;

    .line 4
    .line 5
    new-instance v2, Lia;

    .line 6
    .line 7
    const/16 v3, 0x9

    .line 8
    .line 9
    invoke-direct {v2, p0, v3}, Lia;-><init>(Ljava/lang/Object;B)V

    .line 10
    .line 11
    .line 12
    const-string v3, "voice-note"

    .line 13
    .line 14
    invoke-virtual {v0, v1, v3, v2}, Lcom/dsh/mobile/MediaPlaybackNotification;->start(Landroid/content/Context;Ljava/lang/String;Lsy0;)Z

    .line 15
    .line 16
    .line 17
    move-result v0

    .line 18
    if-nez v0, :cond_0

    .line 19
    .line 20
    iget-boolean v0, p0, Lcom/dsh/mobile/DSHVoiceNoteModule;->serviceActive:Z

    .line 21
    .line 22
    if-nez v0, :cond_0

    .line 23
    .line 24
    const/4 v0, 0x0

    .line 25
    goto :goto_0

    .line 26
    :cond_0
    const/4 v0, 0x1

    .line 27
    :goto_0
    iput-boolean v0, p0, Lcom/dsh/mobile/DSHVoiceNoteModule;->serviceActive:Z

    .line 28
    .line 29
    return-void
.end method

.method private static final ensureService$lambda$0(Lcom/dsh/mobile/DSHVoiceNoteModule;)Ln13;
    .locals 3

    .line 1
    iget-object v0, p0, Lcom/dsh/mobile/DSHVoiceNoteModule;->main:Landroid/os/Handler;

    .line 2
    .line 3
    new-instance v1, Lw80;

    .line 4
    .line 5
    const/4 v2, 0x3

    .line 6
    invoke-direct {v1, p0, v2}, Lw80;-><init>(Lcom/dsh/mobile/DSHVoiceNoteModule;B)V

    .line 7
    .line 8
    .line 9
    invoke-virtual {v0, v1}, Landroid/os/Handler;->post(Ljava/lang/Runnable;)Z

    .line 10
    .line 11
    .line 12
    sget-object p0, Ln13;->a:Ln13;

    .line 13
    .line 14
    return-object p0
.end method

.method private static final ensureService$lambda$0$0(Lcom/dsh/mobile/DSHVoiceNoteModule;)V
    .locals 1

    .line 1
    const/4 v0, 0x1

    .line 2
    invoke-direct {p0, v0}, Lcom/dsh/mobile/DSHVoiceNoteModule;->stopCurrent(Z)V

    .line 3
    .line 4
    .line 5
    return-void
.end method

.method public static synthetic f(Lcom/dsh/mobile/DSHVoiceNoteModule;Landroid/media/MediaPlayer;)V
    .locals 0

    .line 1
    invoke-static {p0, p1}, Lcom/dsh/mobile/DSHVoiceNoteModule;->startPlayback$lambda$0(Lcom/dsh/mobile/DSHVoiceNoteModule;Landroid/media/MediaPlayer;)V

    .line 2
    .line 3
    .line 4
    return-void
.end method

.method private final failure(Ljava/lang/String;)Lcom/facebook/react/bridge/WritableMap;
    .locals 2

    .line 1
    invoke-static {}, Lcom/facebook/react/bridge/Arguments;->createMap()Lcom/facebook/react/bridge/WritableMap;

    .line 2
    .line 3
    .line 4
    move-result-object p0

    .line 5
    const-string v0, "ok"

    .line 6
    .line 7
    const/4 v1, 0x0

    .line 8
    invoke-interface {p0, v0, v1}, Lcom/facebook/react/bridge/WritableMap;->putBoolean(Ljava/lang/String;Z)V

    .line 9
    .line 10
    .line 11
    const-string v0, "error"

    .line 12
    .line 13
    invoke-interface {p0, v0, p1}, Lcom/facebook/react/bridge/WritableMap;->putString(Ljava/lang/String;Ljava/lang/String;)V

    .line 14
    .line 15
    .line 16
    return-object p0
.end method

.method public static synthetic g(Lcom/dsh/mobile/DSHVoiceNoteModule;Landroid/media/MediaPlayer;II)Z
    .locals 0

    .line 1
    invoke-static {p0, p1, p2, p3}, Lcom/dsh/mobile/DSHVoiceNoteModule;->startPlayback$lambda$1(Lcom/dsh/mobile/DSHVoiceNoteModule;Landroid/media/MediaPlayer;II)Z

    .line 2
    .line 3
    .line 4
    move-result p0

    .line 5
    return p0
.end method

.method private final getAudioManager()Landroid/media/AudioManager;
    .locals 1

    .line 1
    iget-object p0, p0, Lcom/dsh/mobile/DSHVoiceNoteModule;->reactContext:Lcom/facebook/react/bridge/ReactApplicationContext;

    .line 2
    .line 3
    const-string v0, "audio"

    .line 4
    .line 5
    invoke-virtual {p0, v0}, Lcom/facebook/react/bridge/ReactContext;->getSystemService(Ljava/lang/String;)Ljava/lang/Object;

    .line 6
    .line 7
    .line 8
    move-result-object p0

    .line 9
    instance-of v0, p0, Landroid/media/AudioManager;

    .line 10
    .line 11
    if-eqz v0, :cond_0

    .line 12
    .line 13
    check-cast p0, Landroid/media/AudioManager;

    .line 14
    .line 15
    return-object p0

    .line 16
    :cond_0
    const/4 p0, 0x0

    .line 17
    return-object p0
.end method

.method public static synthetic h(Lcom/dsh/mobile/DSHVoiceNoteModule;)V
    .locals 0

    .line 1
    invoke-static {p0}, Lcom/dsh/mobile/DSHVoiceNoteModule;->stop$lambda$0(Lcom/dsh/mobile/DSHVoiceNoteModule;)V

    .line 2
    .line 3
    .line 4
    return-void
.end method

.method public static synthetic i(Lcom/dsh/mobile/DSHVoiceNoteModule;)Ln13;
    .locals 0

    .line 1
    invoke-static {p0}, Lcom/dsh/mobile/DSHVoiceNoteModule;->ensureService$lambda$0(Lcom/dsh/mobile/DSHVoiceNoteModule;)Ln13;

    .line 2
    .line 3
    .line 4
    move-result-object p0

    .line 5
    return-object p0
.end method

.method private static final invalidate$lambda$0(Lcom/dsh/mobile/DSHVoiceNoteModule;)V
    .locals 1

    .line 1
    const/4 v0, 0x0

    .line 2
    invoke-direct {p0, v0}, Lcom/dsh/mobile/DSHVoiceNoteModule;->stopCurrent(Z)V

    .line 3
    .line 4
    .line 5
    return-void
.end method

.method private final onCompleted()V
    .locals 4

    .line 1
    iget-object v0, p0, Lcom/dsh/mobile/DSHVoiceNoteModule;->loadedPath:Ljava/lang/String;

    .line 2
    .line 3
    if-nez v0, :cond_0

    .line 4
    .line 5
    const-string v0, ""

    .line 6
    .line 7
    :cond_0
    iget-object v1, p0, Lcom/dsh/mobile/DSHVoiceNoteModule;->player:Landroid/media/MediaPlayer;

    .line 8
    .line 9
    const/4 v2, 0x0

    .line 10
    if-eqz v1, :cond_1

    .line 11
    .line 12
    invoke-virtual {v1}, Landroid/media/MediaPlayer;->getDuration()I

    .line 13
    .line 14
    .line 15
    move-result v1

    .line 16
    goto :goto_0

    .line 17
    :cond_1
    move v1, v2

    .line 18
    :goto_0
    invoke-direct {p0}, Lcom/dsh/mobile/DSHVoiceNoteModule;->stopTicker()V

    .line 19
    .line 20
    .line 21
    invoke-direct {p0}, Lcom/dsh/mobile/DSHVoiceNoteModule;->releaseFocus()V

    .line 22
    .line 23
    .line 24
    invoke-direct {p0}, Lcom/dsh/mobile/DSHVoiceNoteModule;->stopService()V

    .line 25
    .line 26
    .line 27
    :try_start_0
    iget-object v3, p0, Lcom/dsh/mobile/DSHVoiceNoteModule;->player:Landroid/media/MediaPlayer;

    .line 28
    .line 29
    if-eqz v3, :cond_2

    .line 30
    .line 31
    invoke-virtual {v3, v2}, Landroid/media/MediaPlayer;->seekTo(I)V
    :try_end_0
    .catch Ljava/lang/Exception; {:try_start_0 .. :try_end_0} :catch_0

    .line 32
    .line 33
    .line 34
    :catch_0
    :cond_2
    invoke-direct {p0, v0, v2, v2, v1}, Lcom/dsh/mobile/DSHVoiceNoteModule;->emit(Ljava/lang/String;ZII)V

    .line 35
    .line 36
    .line 37
    return-void
.end method

.method private static final pause$lambda$0(Lcom/dsh/mobile/DSHVoiceNoteModule;)V
    .locals 0

    .line 1
    invoke-direct {p0}, Lcom/dsh/mobile/DSHVoiceNoteModule;->pauseCurrent()V

    .line 2
    .line 3
    .line 4
    return-void
.end method

.method private final pauseCurrent()V
    .locals 4

    .line 1
    iget-object v0, p0, Lcom/dsh/mobile/DSHVoiceNoteModule;->player:Landroid/media/MediaPlayer;

    .line 2
    .line 3
    if-eqz v0, :cond_0

    .line 4
    .line 5
    invoke-virtual {v0}, Landroid/media/MediaPlayer;->isPlaying()Z

    .line 6
    .line 7
    .line 8
    move-result v1

    .line 9
    if-nez v1, :cond_1

    .line 10
    .line 11
    :cond_0
    return-void

    .line 12
    :cond_1
    invoke-virtual {v0}, Landroid/media/MediaPlayer;->getCurrentPosition()I

    .line 13
    .line 14
    .line 15
    move-result v1

    .line 16
    invoke-virtual {v0}, Landroid/media/MediaPlayer;->getDuration()I

    .line 17
    .line 18
    .line 19
    move-result v2

    .line 20
    invoke-virtual {v0}, Landroid/media/MediaPlayer;->pause()V

    .line 21
    .line 22
    .line 23
    invoke-direct {p0}, Lcom/dsh/mobile/DSHVoiceNoteModule;->stopTicker()V

    .line 24
    .line 25
    .line 26
    invoke-direct {p0}, Lcom/dsh/mobile/DSHVoiceNoteModule;->releaseFocus()V

    .line 27
    .line 28
    .line 29
    invoke-direct {p0}, Lcom/dsh/mobile/DSHVoiceNoteModule;->stopService()V

    .line 30
    .line 31
    .line 32
    iget-object v0, p0, Lcom/dsh/mobile/DSHVoiceNoteModule;->loadedPath:Ljava/lang/String;

    .line 33
    .line 34
    if-nez v0, :cond_2

    .line 35
    .line 36
    const-string v0, ""

    .line 37
    .line 38
    :cond_2
    const/4 v3, 0x0

    .line 39
    invoke-direct {p0, v0, v3, v1, v2}, Lcom/dsh/mobile/DSHVoiceNoteModule;->emit(Ljava/lang/String;ZII)V

    .line 40
    .line 41
    .line 42
    return-void
.end method

.method private static final play$lambda$0(Lcom/facebook/react/bridge/Promise;Lcom/dsh/mobile/DSHVoiceNoteModule;Ljava/lang/String;)V
    .locals 0

    .line 1
    invoke-direct {p1, p2}, Lcom/dsh/mobile/DSHVoiceNoteModule;->startPlayback(Ljava/lang/String;)Lcom/facebook/react/bridge/WritableMap;

    .line 2
    .line 3
    .line 4
    move-result-object p1

    .line 5
    invoke-interface {p0, p1}, Lcom/facebook/react/bridge/Promise;->resolve(Ljava/lang/Object;)V

    .line 6
    .line 7
    .line 8
    return-void
.end method

.method private final releaseFocus()V
    .locals 5

    .line 1
    invoke-direct {p0}, Lcom/dsh/mobile/DSHVoiceNoteModule;->getAudioManager()Landroid/media/AudioManager;

    .line 2
    .line 3
    .line 4
    move-result-object v0

    .line 5
    if-nez v0, :cond_0

    .line 6
    .line 7
    return-void

    .line 8
    :cond_0
    iget-object v1, p0, Lcom/dsh/mobile/DSHVoiceNoteModule;->focusRequest:Landroid/media/AudioFocusRequest;

    .line 9
    .line 10
    sget v2, Landroid/os/Build$VERSION;->SDK_INT:I

    .line 11
    .line 12
    const/4 v3, 0x0

    .line 13
    const/16 v4, 0x1a

    .line 14
    .line 15
    if-lt v2, v4, :cond_1

    .line 16
    .line 17
    if-eqz v1, :cond_2

    .line 18
    .line 19
    invoke-static {v0, v1}, Lcr;->m(Landroid/media/AudioManager;Landroid/media/AudioFocusRequest;)V

    .line 20
    .line 21
    .line 22
    goto :goto_0

    .line 23
    :cond_1
    invoke-virtual {v0, v3}, Landroid/media/AudioManager;->abandonAudioFocus(Landroid/media/AudioManager$OnAudioFocusChangeListener;)I

    .line 24
    .line 25
    .line 26
    :cond_2
    :goto_0
    iput-object v3, p0, Lcom/dsh/mobile/DSHVoiceNoteModule;->focusRequest:Landroid/media/AudioFocusRequest;

    .line 27
    .line 28
    return-void
.end method

.method private final releasePlayer()V
    .locals 3

    .line 1
    const/4 v0, 0x0

    .line 2
    :try_start_0
    iget-object v1, p0, Lcom/dsh/mobile/DSHVoiceNoteModule;->player:Landroid/media/MediaPlayer;

    .line 3
    .line 4
    if-eqz v1, :cond_1

    .line 5
    .line 6
    invoke-virtual {v1}, Landroid/media/MediaPlayer;->isPlaying()Z

    .line 7
    .line 8
    .line 9
    move-result v2

    .line 10
    if-nez v2, :cond_0

    .line 11
    .line 12
    move-object v1, v0

    .line 13
    :cond_0
    if-eqz v1, :cond_1

    .line 14
    .line 15
    invoke-virtual {v1}, Landroid/media/MediaPlayer;->stop()V
    :try_end_0
    .catch Ljava/lang/Exception; {:try_start_0 .. :try_end_0} :catch_0

    .line 16
    .line 17
    .line 18
    :catch_0
    :cond_1
    :try_start_1
    iget-object v1, p0, Lcom/dsh/mobile/DSHVoiceNoteModule;->player:Landroid/media/MediaPlayer;

    .line 19
    .line 20
    if-eqz v1, :cond_2

    .line 21
    .line 22
    invoke-virtual {v1}, Landroid/media/MediaPlayer;->release()V
    :try_end_1
    .catch Ljava/lang/Exception; {:try_start_1 .. :try_end_1} :catch_1

    .line 23
    .line 24
    .line 25
    :catch_1
    :cond_2
    iput-object v0, p0, Lcom/dsh/mobile/DSHVoiceNoteModule;->player:Landroid/media/MediaPlayer;

    .line 26
    .line 27
    iput-object v0, p0, Lcom/dsh/mobile/DSHVoiceNoteModule;->loadedPath:Ljava/lang/String;

    .line 28
    .line 29
    invoke-direct {p0}, Lcom/dsh/mobile/DSHVoiceNoteModule;->releaseFocus()V

    .line 30
    .line 31
    .line 32
    invoke-direct {p0}, Lcom/dsh/mobile/DSHVoiceNoteModule;->stopService()V

    .line 33
    .line 34
    .line 35
    return-void
.end method

.method private final requestFocus()Z
    .locals 6

    .line 1
    invoke-direct {p0}, Lcom/dsh/mobile/DSHVoiceNoteModule;->getAudioManager()Landroid/media/AudioManager;

    .line 2
    .line 3
    .line 4
    move-result-object v0

    .line 5
    const/4 v1, 0x0

    .line 6
    if-eqz v0, :cond_3

    .line 7
    .line 8
    sget v2, Landroid/os/Build$VERSION;->SDK_INT:I

    .line 9
    .line 10
    const/16 v3, 0x1a

    .line 11
    .line 12
    const/4 v4, 0x3

    .line 13
    const/4 v5, 0x1

    .line 14
    if-lt v2, v3, :cond_2

    .line 15
    .line 16
    new-instance v2, Landroid/media/AudioFocusRequest$Builder;

    .line 17
    .line 18
    invoke-direct {v2, v4}, Landroid/media/AudioFocusRequest$Builder;-><init>(I)V

    .line 19
    .line 20
    .line 21
    new-instance v3, Landroid/media/AudioAttributes$Builder;

    .line 22
    .line 23
    invoke-direct {v3}, Landroid/media/AudioAttributes$Builder;-><init>()V

    .line 24
    .line 25
    .line 26
    invoke-virtual {v3, v5}, Landroid/media/AudioAttributes$Builder;->setUsage(I)Landroid/media/AudioAttributes$Builder;

    .line 27
    .line 28
    .line 29
    move-result-object v3

    .line 30
    invoke-virtual {v3, v5}, Landroid/media/AudioAttributes$Builder;->setContentType(I)Landroid/media/AudioAttributes$Builder;

    .line 31
    .line 32
    .line 33
    move-result-object v3

    .line 34
    invoke-virtual {v3}, Landroid/media/AudioAttributes$Builder;->build()Landroid/media/AudioAttributes;

    .line 35
    .line 36
    .line 37
    move-result-object v3

    .line 38
    invoke-virtual {v2, v3}, Landroid/media/AudioFocusRequest$Builder;->setAudioAttributes(Landroid/media/AudioAttributes;)Landroid/media/AudioFocusRequest$Builder;

    .line 39
    .line 40
    .line 41
    move-result-object v2

    .line 42
    invoke-virtual {v2}, Landroid/media/AudioFocusRequest$Builder;->build()Landroid/media/AudioFocusRequest;

    .line 43
    .line 44
    .line 45
    move-result-object v2

    .line 46
    invoke-virtual {v0, v2}, Landroid/media/AudioManager;->requestAudioFocus(Landroid/media/AudioFocusRequest;)I

    .line 47
    .line 48
    .line 49
    move-result v0

    .line 50
    if-ne v0, v5, :cond_0

    .line 51
    .line 52
    move v1, v5

    .line 53
    :cond_0
    if-eqz v1, :cond_1

    .line 54
    .line 55
    iput-object v2, p0, Lcom/dsh/mobile/DSHVoiceNoteModule;->focusRequest:Landroid/media/AudioFocusRequest;

    .line 56
    .line 57
    :cond_1
    return v1

    .line 58
    :cond_2
    const/4 p0, 0x0

    .line 59
    invoke-virtual {v0, p0, v4, v4}, Landroid/media/AudioManager;->requestAudioFocus(Landroid/media/AudioManager$OnAudioFocusChangeListener;II)I

    .line 60
    .line 61
    .line 62
    move-result p0

    .line 63
    if-ne p0, v5, :cond_3

    .line 64
    .line 65
    return v5

    .line 66
    :cond_3
    return v1
.end method

.method private final startPlayback(Ljava/lang/String;)Lcom/facebook/react/bridge/WritableMap;
    .locals 5

    .line 1
    invoke-direct {p0, p1}, Lcom/dsh/mobile/DSHVoiceNoteModule;->cleanPath(Ljava/lang/String;)Ljava/lang/String;

    .line 2
    .line 3
    .line 4
    move-result-object p1

    .line 5
    invoke-virtual {p1}, Ljava/lang/String;->length()I

    .line 6
    .line 7
    .line 8
    move-result v0

    .line 9
    if-nez v0, :cond_0

    .line 10
    .line 11
    const-string p1, "missing path"

    .line 12
    .line 13
    invoke-direct {p0, p1}, Lcom/dsh/mobile/DSHVoiceNoteModule;->failure(Ljava/lang/String;)Lcom/facebook/react/bridge/WritableMap;

    .line 14
    .line 15
    .line 16
    move-result-object p0

    .line 17
    return-object p0

    .line 18
    :cond_0
    new-instance v0, Ljava/io/File;

    .line 19
    .line 20
    invoke-direct {v0, p1}, Ljava/io/File;-><init>(Ljava/lang/String;)V

    .line 21
    .line 22
    .line 23
    invoke-virtual {v0}, Ljava/io/File;->exists()Z

    .line 24
    .line 25
    .line 26
    move-result v0

    .line 27
    if-nez v0, :cond_1

    .line 28
    .line 29
    const-string p1, "audio file not found"

    .line 30
    .line 31
    invoke-direct {p0, p1}, Lcom/dsh/mobile/DSHVoiceNoteModule;->failure(Ljava/lang/String;)Lcom/facebook/react/bridge/WritableMap;

    .line 32
    .line 33
    .line 34
    move-result-object p0

    .line 35
    return-object p0

    .line 36
    :cond_1
    iget-object v0, p0, Lcom/dsh/mobile/DSHVoiceNoteModule;->player:Landroid/media/MediaPlayer;

    .line 37
    .line 38
    const-string v1, "playback failed"

    .line 39
    .line 40
    const-string v2, "audio focus unavailable"

    .line 41
    .line 42
    const/4 v3, 0x1

    .line 43
    if-eqz v0, :cond_5

    .line 44
    .line 45
    iget-object v4, p0, Lcom/dsh/mobile/DSHVoiceNoteModule;->loadedPath:Ljava/lang/String;

    .line 46
    .line 47
    invoke-static {v4, p1}, Lag1;->b(Ljava/lang/Object;Ljava/lang/Object;)Z

    .line 48
    .line 49
    .line 50
    move-result v4

    .line 51
    if-eqz v4, :cond_5

    .line 52
    .line 53
    invoke-virtual {v0}, Landroid/media/MediaPlayer;->isPlaying()Z

    .line 54
    .line 55
    .line 56
    move-result v4

    .line 57
    if-eqz v4, :cond_2

    .line 58
    .line 59
    invoke-virtual {v0}, Landroid/media/MediaPlayer;->getDuration()I

    .line 60
    .line 61
    .line 62
    move-result p1

    .line 63
    invoke-direct {p0, p1}, Lcom/dsh/mobile/DSHVoiceNoteModule;->started(I)Lcom/facebook/react/bridge/WritableMap;

    .line 64
    .line 65
    .line 66
    move-result-object p0

    .line 67
    return-object p0

    .line 68
    :cond_2
    invoke-direct {p0}, Lcom/dsh/mobile/DSHVoiceNoteModule;->requestFocus()Z

    .line 69
    .line 70
    .line 71
    move-result v4

    .line 72
    if-nez v4, :cond_3

    .line 73
    .line 74
    invoke-direct {p0, v2}, Lcom/dsh/mobile/DSHVoiceNoteModule;->failure(Ljava/lang/String;)Lcom/facebook/react/bridge/WritableMap;

    .line 75
    .line 76
    .line 77
    move-result-object p0

    .line 78
    return-object p0

    .line 79
    :cond_3
    invoke-direct {p0}, Lcom/dsh/mobile/DSHVoiceNoteModule;->ensureService()V

    .line 80
    .line 81
    .line 82
    :try_start_0
    invoke-virtual {v0}, Landroid/media/MediaPlayer;->start()V

    .line 83
    .line 84
    .line 85
    invoke-direct {p0}, Lcom/dsh/mobile/DSHVoiceNoteModule;->startTicker()V

    .line 86
    .line 87
    .line 88
    invoke-virtual {v0}, Landroid/media/MediaPlayer;->getCurrentPosition()I

    .line 89
    .line 90
    .line 91
    move-result v2

    .line 92
    invoke-virtual {v0}, Landroid/media/MediaPlayer;->getDuration()I

    .line 93
    .line 94
    .line 95
    move-result v4

    .line 96
    invoke-direct {p0, p1, v3, v2, v4}, Lcom/dsh/mobile/DSHVoiceNoteModule;->emit(Ljava/lang/String;ZII)V

    .line 97
    .line 98
    .line 99
    invoke-virtual {v0}, Landroid/media/MediaPlayer;->getDuration()I

    .line 100
    .line 101
    .line 102
    move-result p1

    .line 103
    invoke-direct {p0, p1}, Lcom/dsh/mobile/DSHVoiceNoteModule;->started(I)Lcom/facebook/react/bridge/WritableMap;

    .line 104
    .line 105
    .line 106
    move-result-object p0
    :try_end_0
    .catch Ljava/lang/Exception; {:try_start_0 .. :try_end_0} :catch_0

    .line 107
    return-object p0

    .line 108
    :catch_0
    move-exception p1

    .line 109
    invoke-direct {p0}, Lcom/dsh/mobile/DSHVoiceNoteModule;->releaseFocus()V

    .line 110
    .line 111
    .line 112
    invoke-direct {p0}, Lcom/dsh/mobile/DSHVoiceNoteModule;->stopService()V

    .line 113
    .line 114
    .line 115
    invoke-virtual {p1}, Ljava/lang/Throwable;->getMessage()Ljava/lang/String;

    .line 116
    .line 117
    .line 118
    move-result-object p1

    .line 119
    if-eqz p1, :cond_4

    .line 120
    .line 121
    move-object v1, p1

    .line 122
    :cond_4
    invoke-direct {p0, v1}, Lcom/dsh/mobile/DSHVoiceNoteModule;->failure(Ljava/lang/String;)Lcom/facebook/react/bridge/WritableMap;

    .line 123
    .line 124
    .line 125
    move-result-object p0

    .line 126
    return-object p0

    .line 127
    :cond_5
    iget-object v0, p0, Lcom/dsh/mobile/DSHVoiceNoteModule;->player:Landroid/media/MediaPlayer;

    .line 128
    .line 129
    const/4 v4, 0x0

    .line 130
    if-eqz v0, :cond_6

    .line 131
    .line 132
    move v0, v3

    .line 133
    goto :goto_0

    .line 134
    :cond_6
    move v0, v4

    .line 135
    :goto_0
    invoke-direct {p0, v0}, Lcom/dsh/mobile/DSHVoiceNoteModule;->stopCurrent(Z)V

    .line 136
    .line 137
    .line 138
    invoke-direct {p0}, Lcom/dsh/mobile/DSHVoiceNoteModule;->getAudioManager()Landroid/media/AudioManager;

    .line 139
    .line 140
    .line 141
    move-result-object v0

    .line 142
    if-nez v0, :cond_7

    .line 143
    .line 144
    const-string p1, "no audio service"

    .line 145
    .line 146
    invoke-direct {p0, p1}, Lcom/dsh/mobile/DSHVoiceNoteModule;->failure(Ljava/lang/String;)Lcom/facebook/react/bridge/WritableMap;

    .line 147
    .line 148
    .line 149
    move-result-object p0

    .line 150
    return-object p0

    .line 151
    :cond_7
    invoke-direct {p0}, Lcom/dsh/mobile/DSHVoiceNoteModule;->requestFocus()Z

    .line 152
    .line 153
    .line 154
    move-result v0

    .line 155
    if-nez v0, :cond_8

    .line 156
    .line 157
    invoke-direct {p0, v2}, Lcom/dsh/mobile/DSHVoiceNoteModule;->failure(Ljava/lang/String;)Lcom/facebook/react/bridge/WritableMap;

    .line 158
    .line 159
    .line 160
    move-result-object p0

    .line 161
    return-object p0

    .line 162
    :cond_8
    invoke-direct {p0}, Lcom/dsh/mobile/DSHVoiceNoteModule;->ensureService()V

    .line 163
    .line 164
    .line 165
    :try_start_1
    new-instance v0, Landroid/media/MediaPlayer;

    .line 166
    .line 167
    invoke-direct {v0}, Landroid/media/MediaPlayer;-><init>()V

    .line 168
    .line 169
    .line 170
    new-instance v2, Landroid/media/AudioAttributes$Builder;

    .line 171
    .line 172
    invoke-direct {v2}, Landroid/media/AudioAttributes$Builder;-><init>()V

    .line 173
    .line 174
    .line 175
    invoke-virtual {v2, v3}, Landroid/media/AudioAttributes$Builder;->setUsage(I)Landroid/media/AudioAttributes$Builder;

    .line 176
    .line 177
    .line 178
    move-result-object v2

    .line 179
    invoke-virtual {v2, v3}, Landroid/media/AudioAttributes$Builder;->setContentType(I)Landroid/media/AudioAttributes$Builder;

    .line 180
    .line 181
    .line 182
    move-result-object v2

    .line 183
    invoke-virtual {v2}, Landroid/media/AudioAttributes$Builder;->build()Landroid/media/AudioAttributes;

    .line 184
    .line 185
    .line 186
    move-result-object v2

    .line 187
    invoke-virtual {v0, v2}, Landroid/media/MediaPlayer;->setAudioAttributes(Landroid/media/AudioAttributes;)V

    .line 188
    .line 189
    .line 190
    invoke-virtual {v0, p1}, Landroid/media/MediaPlayer;->setDataSource(Ljava/lang/String;)V

    .line 191
    .line 192
    .line 193
    new-instance v2, Lx80;

    .line 194
    .line 195
    invoke-direct {v2, p0, v4}, Lx80;-><init>(Ljava/lang/Object;B)V

    .line 196
    .line 197
    .line 198
    invoke-virtual {v0, v2}, Landroid/media/MediaPlayer;->setOnCompletionListener(Landroid/media/MediaPlayer$OnCompletionListener;)V

    .line 199
    .line 200
    .line 201
    new-instance v2, Ly80;

    .line 202
    .line 203
    invoke-direct {v2, p0, v4}, Ly80;-><init>(Ljava/lang/Object;B)V

    .line 204
    .line 205
    .line 206
    invoke-virtual {v0, v2}, Landroid/media/MediaPlayer;->setOnErrorListener(Landroid/media/MediaPlayer$OnErrorListener;)V

    .line 207
    .line 208
    .line 209
    invoke-virtual {v0}, Landroid/media/MediaPlayer;->prepare()V

    .line 210
    .line 211
    .line 212
    invoke-virtual {v0}, Landroid/media/MediaPlayer;->start()V

    .line 213
    .line 214
    .line 215
    iput-object v0, p0, Lcom/dsh/mobile/DSHVoiceNoteModule;->player:Landroid/media/MediaPlayer;

    .line 216
    .line 217
    iput-object p1, p0, Lcom/dsh/mobile/DSHVoiceNoteModule;->loadedPath:Ljava/lang/String;

    .line 218
    .line 219
    invoke-direct {p0}, Lcom/dsh/mobile/DSHVoiceNoteModule;->startTicker()V

    .line 220
    .line 221
    .line 222
    invoke-virtual {v0}, Landroid/media/MediaPlayer;->getDuration()I

    .line 223
    .line 224
    .line 225
    move-result v2

    .line 226
    invoke-direct {p0, p1, v3, v4, v2}, Lcom/dsh/mobile/DSHVoiceNoteModule;->emit(Ljava/lang/String;ZII)V

    .line 227
    .line 228
    .line 229
    invoke-virtual {v0}, Landroid/media/MediaPlayer;->getDuration()I

    .line 230
    .line 231
    .line 232
    move-result p1

    .line 233
    invoke-direct {p0, p1}, Lcom/dsh/mobile/DSHVoiceNoteModule;->started(I)Lcom/facebook/react/bridge/WritableMap;

    .line 234
    .line 235
    .line 236
    move-result-object p0
    :try_end_1
    .catch Ljava/lang/Exception; {:try_start_1 .. :try_end_1} :catch_1

    .line 237
    return-object p0

    .line 238
    :catch_1
    move-exception p1

    .line 239
    invoke-direct {p0}, Lcom/dsh/mobile/DSHVoiceNoteModule;->releasePlayer()V

    .line 240
    .line 241
    .line 242
    invoke-virtual {p1}, Ljava/lang/Throwable;->getMessage()Ljava/lang/String;

    .line 243
    .line 244
    .line 245
    move-result-object p1

    .line 246
    if-eqz p1, :cond_9

    .line 247
    .line 248
    move-object v1, p1

    .line 249
    :cond_9
    invoke-direct {p0, v1}, Lcom/dsh/mobile/DSHVoiceNoteModule;->failure(Ljava/lang/String;)Lcom/facebook/react/bridge/WritableMap;

    .line 250
    .line 251
    .line 252
    move-result-object p0

    .line 253
    return-object p0
.end method

.method private static final startPlayback$lambda$0(Lcom/dsh/mobile/DSHVoiceNoteModule;Landroid/media/MediaPlayer;)V
    .locals 0

    .line 1
    invoke-direct {p0}, Lcom/dsh/mobile/DSHVoiceNoteModule;->onCompleted()V

    .line 2
    .line 3
    .line 4
    return-void
.end method

.method private static final startPlayback$lambda$1(Lcom/dsh/mobile/DSHVoiceNoteModule;Landroid/media/MediaPlayer;II)Z
    .locals 0

    .line 1
    iget-object p1, p0, Lcom/dsh/mobile/DSHVoiceNoteModule;->loadedPath:Ljava/lang/String;

    .line 2
    .line 3
    if-nez p1, :cond_0

    .line 4
    .line 5
    const-string p1, ""

    .line 6
    .line 7
    :cond_0
    invoke-direct {p0}, Lcom/dsh/mobile/DSHVoiceNoteModule;->stopTicker()V

    .line 8
    .line 9
    .line 10
    invoke-direct {p0}, Lcom/dsh/mobile/DSHVoiceNoteModule;->releasePlayer()V

    .line 11
    .line 12
    .line 13
    const/4 p2, 0x0

    .line 14
    invoke-direct {p0, p1, p2, p2, p2}, Lcom/dsh/mobile/DSHVoiceNoteModule;->emit(Ljava/lang/String;ZII)V

    .line 15
    .line 16
    .line 17
    const/4 p0, 0x1

    .line 18
    return p0
.end method

.method private final startTicker()V
    .locals 3

    .line 1
    invoke-direct {p0}, Lcom/dsh/mobile/DSHVoiceNoteModule;->stopTicker()V

    .line 2
    .line 3
    .line 4
    new-instance v0, Lcom/dsh/mobile/DSHVoiceNoteModule$startTicker$runnable$1;

    .line 5
    .line 6
    invoke-direct {v0, p0}, Lcom/dsh/mobile/DSHVoiceNoteModule$startTicker$runnable$1;-><init>(Lcom/dsh/mobile/DSHVoiceNoteModule;)V

    .line 7
    .line 8
    .line 9
    iput-object v0, p0, Lcom/dsh/mobile/DSHVoiceNoteModule;->ticker:Ljava/lang/Runnable;

    .line 10
    .line 11
    iget-object p0, p0, Lcom/dsh/mobile/DSHVoiceNoteModule;->main:Landroid/os/Handler;

    .line 12
    .line 13
    const-wide/16 v1, 0x96

    .line 14
    .line 15
    invoke-virtual {p0, v0, v1, v2}, Landroid/os/Handler;->postDelayed(Ljava/lang/Runnable;J)Z

    .line 16
    .line 17
    .line 18
    return-void
.end method

.method private final started(I)Lcom/facebook/react/bridge/WritableMap;
    .locals 2

    .line 1
    invoke-static {}, Lcom/facebook/react/bridge/Arguments;->createMap()Lcom/facebook/react/bridge/WritableMap;

    .line 2
    .line 3
    .line 4
    move-result-object p0

    .line 5
    const-string v0, "ok"

    .line 6
    .line 7
    const/4 v1, 0x1

    .line 8
    invoke-interface {p0, v0, v1}, Lcom/facebook/react/bridge/WritableMap;->putBoolean(Ljava/lang/String;Z)V

    .line 9
    .line 10
    .line 11
    const/4 v0, 0x0

    .line 12
    invoke-static {v0, p1}, Ljava/lang/Math;->max(II)I

    .line 13
    .line 14
    .line 15
    move-result p1

    .line 16
    const-string v0, "durationMs"

    .line 17
    .line 18
    invoke-interface {p0, v0, p1}, Lcom/facebook/react/bridge/WritableMap;->putInt(Ljava/lang/String;I)V

    .line 19
    .line 20
    .line 21
    return-object p0
.end method

.method private static final stop$lambda$0(Lcom/dsh/mobile/DSHVoiceNoteModule;)V
    .locals 1

    .line 1
    const/4 v0, 0x1

    .line 2
    invoke-direct {p0, v0}, Lcom/dsh/mobile/DSHVoiceNoteModule;->stopCurrent(Z)V

    .line 3
    .line 4
    .line 5
    return-void
.end method

.method private final stopCurrent(Z)V
    .locals 4

    .line 1
    iget-object v0, p0, Lcom/dsh/mobile/DSHVoiceNoteModule;->loadedPath:Ljava/lang/String;

    .line 2
    .line 3
    if-nez v0, :cond_0

    .line 4
    .line 5
    const-string v0, ""

    .line 6
    .line 7
    :cond_0
    iget-object v1, p0, Lcom/dsh/mobile/DSHVoiceNoteModule;->player:Landroid/media/MediaPlayer;

    .line 8
    .line 9
    const/4 v2, 0x0

    .line 10
    if-eqz v1, :cond_1

    .line 11
    .line 12
    invoke-virtual {v1}, Landroid/media/MediaPlayer;->getDuration()I

    .line 13
    .line 14
    .line 15
    move-result v1

    .line 16
    goto :goto_0

    .line 17
    :cond_1
    move v1, v2

    .line 18
    :goto_0
    iget-object v3, p0, Lcom/dsh/mobile/DSHVoiceNoteModule;->player:Landroid/media/MediaPlayer;

    .line 19
    .line 20
    if-eqz v3, :cond_2

    .line 21
    .line 22
    const/4 v3, 0x1

    .line 23
    goto :goto_1

    .line 24
    :cond_2
    move v3, v2

    .line 25
    :goto_1
    invoke-direct {p0}, Lcom/dsh/mobile/DSHVoiceNoteModule;->stopTicker()V

    .line 26
    .line 27
    .line 28
    invoke-direct {p0}, Lcom/dsh/mobile/DSHVoiceNoteModule;->releasePlayer()V

    .line 29
    .line 30
    .line 31
    if-eqz p1, :cond_3

    .line 32
    .line 33
    if-eqz v3, :cond_3

    .line 34
    .line 35
    invoke-direct {p0, v0, v2, v2, v1}, Lcom/dsh/mobile/DSHVoiceNoteModule;->emit(Ljava/lang/String;ZII)V

    .line 36
    .line 37
    .line 38
    :cond_3
    return-void
.end method

.method private final stopService()V
    .locals 2

    .line 1
    iget-boolean v0, p0, Lcom/dsh/mobile/DSHVoiceNoteModule;->serviceActive:Z

    .line 2
    .line 3
    if-nez v0, :cond_0

    .line 4
    .line 5
    return-void

    .line 6
    :cond_0
    const/4 v0, 0x0

    .line 7
    iput-boolean v0, p0, Lcom/dsh/mobile/DSHVoiceNoteModule;->serviceActive:Z

    .line 8
    .line 9
    sget-object v0, Lcom/dsh/mobile/MediaPlaybackNotification;->INSTANCE:Lcom/dsh/mobile/MediaPlaybackNotification;

    .line 10
    .line 11
    iget-object p0, p0, Lcom/dsh/mobile/DSHVoiceNoteModule;->reactContext:Lcom/facebook/react/bridge/ReactApplicationContext;

    .line 12
    .line 13
    const-string v1, "voice-note"

    .line 14
    .line 15
    invoke-virtual {v0, p0, v1}, Lcom/dsh/mobile/MediaPlaybackNotification;->stop(Landroid/content/Context;Ljava/lang/String;)V

    .line 16
    .line 17
    .line 18
    return-void
.end method

.method private final stopTicker()V
    .locals 2

    .line 1
    iget-object v0, p0, Lcom/dsh/mobile/DSHVoiceNoteModule;->ticker:Ljava/lang/Runnable;

    .line 2
    .line 3
    if-eqz v0, :cond_0

    .line 4
    .line 5
    iget-object v1, p0, Lcom/dsh/mobile/DSHVoiceNoteModule;->main:Landroid/os/Handler;

    .line 6
    .line 7
    invoke-virtual {v1, v0}, Landroid/os/Handler;->removeCallbacks(Ljava/lang/Runnable;)V

    .line 8
    .line 9
    .line 10
    :cond_0
    const/4 v0, 0x0

    .line 11
    iput-object v0, p0, Lcom/dsh/mobile/DSHVoiceNoteModule;->ticker:Ljava/lang/Runnable;

    .line 12
    .line 13
    return-void
.end method


# virtual methods
.method public final addListener(Ljava/lang/String;)V
    .locals 0
    .annotation runtime Lcom/facebook/react/bridge/ReactMethod;
    .end annotation

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    return-void
.end method

.method public getName()Ljava/lang/String;
    .locals 0

    .line 1
    const-string p0, "DSHVoiceNote"

    .line 2
    .line 3
    return-object p0
.end method

.method public invalidate()V
    .locals 3

    .line 1
    iget-object v0, p0, Lcom/dsh/mobile/DSHVoiceNoteModule;->main:Landroid/os/Handler;

    .line 2
    .line 3
    new-instance v1, Lw80;

    .line 4
    .line 5
    const/4 v2, 0x2

    .line 6
    invoke-direct {v1, p0, v2}, Lw80;-><init>(Lcom/dsh/mobile/DSHVoiceNoteModule;B)V

    .line 7
    .line 8
    .line 9
    invoke-virtual {v0, v1}, Landroid/os/Handler;->post(Ljava/lang/Runnable;)Z

    .line 10
    .line 11
    .line 12
    invoke-super {p0}, Lcom/facebook/react/bridge/BaseJavaModule;->invalidate()V

    .line 13
    .line 14
    .line 15
    return-void
.end method

.method public final pause()V
    .locals 3
    .annotation runtime Lcom/facebook/react/bridge/ReactMethod;
    .end annotation

    .line 1
    iget-object v0, p0, Lcom/dsh/mobile/DSHVoiceNoteModule;->main:Landroid/os/Handler;

    .line 2
    .line 3
    new-instance v1, Lw80;

    .line 4
    .line 5
    const/4 v2, 0x1

    .line 6
    invoke-direct {v1, p0, v2}, Lw80;-><init>(Lcom/dsh/mobile/DSHVoiceNoteModule;B)V

    .line 7
    .line 8
    .line 9
    invoke-virtual {v0, v1}, Landroid/os/Handler;->post(Ljava/lang/Runnable;)Z

    .line 10
    .line 11
    .line 12
    return-void
.end method

.method public final play(Lcom/facebook/react/bridge/ReadableMap;Lcom/facebook/react/bridge/Promise;)V
    .locals 3
    .annotation runtime Lcom/facebook/react/bridge/ReactMethod;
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
    const-string v0, "path"

    .line 8
    .line 9
    invoke-interface {p1, v0}, Lcom/facebook/react/bridge/ReadableMap;->hasKey(Ljava/lang/String;)Z

    .line 10
    .line 11
    .line 12
    move-result v1

    .line 13
    const-string v2, ""

    .line 14
    .line 15
    if-eqz v1, :cond_0

    .line 16
    .line 17
    invoke-interface {p1, v0}, Lcom/facebook/react/bridge/ReadableMap;->getString(Ljava/lang/String;)Ljava/lang/String;

    .line 18
    .line 19
    .line 20
    move-result-object p1

    .line 21
    if-eqz p1, :cond_0

    .line 22
    .line 23
    move-object v2, p1

    .line 24
    :cond_0
    iget-object p1, p0, Lcom/dsh/mobile/DSHVoiceNoteModule;->main:Landroid/os/Handler;

    .line 25
    .line 26
    new-instance v0, Lh;

    .line 27
    .line 28
    const/16 v1, 0x9

    .line 29
    .line 30
    invoke-direct {v0, p2, p0, v2, v1}, Lh;-><init>(Ljava/lang/Object;Ljava/lang/Object;Ljava/lang/Object;B)V

    .line 31
    .line 32
    .line 33
    invoke-virtual {p1, v0}, Landroid/os/Handler;->post(Ljava/lang/Runnable;)Z

    .line 34
    .line 35
    .line 36
    return-void
.end method

.method public final removeListeners(I)V
    .locals 0
    .annotation runtime Lcom/facebook/react/bridge/ReactMethod;
    .end annotation

    .line 1
    return-void
.end method

.method public final stop()V
    .locals 3
    .annotation runtime Lcom/facebook/react/bridge/ReactMethod;
    .end annotation

    .line 1
    iget-object v0, p0, Lcom/dsh/mobile/DSHVoiceNoteModule;->main:Landroid/os/Handler;

    .line 2
    .line 3
    new-instance v1, Lw80;

    .line 4
    .line 5
    const/4 v2, 0x0

    .line 6
    invoke-direct {v1, p0, v2}, Lw80;-><init>(Lcom/dsh/mobile/DSHVoiceNoteModule;B)V

    .line 7
    .line 8
    .line 9
    invoke-virtual {v0, v1}, Landroid/os/Handler;->post(Ljava/lang/Runnable;)Z

    .line 10
    .line 11
    .line 12
    return-void
.end method
