.class public final Lcom/dsh/mobile/SpeakModule;
.super Lcom/facebook/react/bridge/ReactContextBaseJavaModule;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"


# annotations
.annotation system Ldalvik/annotation/MemberClasses;
    value = {
        Lcom/dsh/mobile/SpeakModule$Companion;
    }
.end annotation


# static fields
.field public static final Companion:Lcom/dsh/mobile/SpeakModule$Companion;

.field private static final SEGMENT_GAP_MS:J = 0x7530L


# instance fields
.field private focusRequest:Landroid/media/AudioFocusRequest;

.field private idleStop:Ljava/lang/Runnable;

.field private final main:Landroid/os/Handler;

.field private pending:Lcom/facebook/react/bridge/Promise;

.field private player:Landroid/media/MediaPlayer;

.field private final reactContext:Lcom/facebook/react/bridge/ReactApplicationContext;

.field private serviceActive:Z


# direct methods
.method static constructor <clinit>()V
    .locals 2

    .line 1
    new-instance v0, Lcom/dsh/mobile/SpeakModule$Companion;

    .line 2
    .line 3
    const/4 v1, 0x0

    .line 4
    invoke-direct {v0, v1}, Lcom/dsh/mobile/SpeakModule$Companion;-><init>(Lkotlin/jvm/internal/DefaultConstructorMarker;)V

    .line 5
    .line 6
    .line 7
    sput-object v0, Lcom/dsh/mobile/SpeakModule;->Companion:Lcom/dsh/mobile/SpeakModule$Companion;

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
    iput-object p1, p0, Lcom/dsh/mobile/SpeakModule;->reactContext:Lcom/facebook/react/bridge/ReactApplicationContext;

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
    iput-object p1, p0, Lcom/dsh/mobile/SpeakModule;->main:Landroid/os/Handler;

    .line 19
    .line 20
    return-void
.end method

.method public static synthetic a(Lcom/dsh/mobile/SpeakModule;Ljava/lang/String;Lcom/facebook/react/bridge/Promise;)V
    .locals 0

    .line 1
    invoke-static {p0, p1, p2}, Lcom/dsh/mobile/SpeakModule;->playWav$lambda$0(Lcom/dsh/mobile/SpeakModule;Ljava/lang/String;Lcom/facebook/react/bridge/Promise;)V

    .line 2
    .line 3
    .line 4
    return-void
.end method

.method public static synthetic b(Lcom/dsh/mobile/SpeakModule;)V
    .locals 0

    .line 1
    invoke-static {p0}, Lcom/dsh/mobile/SpeakModule;->stop$lambda$0(Lcom/dsh/mobile/SpeakModule;)V

    .line 2
    .line 3
    .line 4
    return-void
.end method

.method private static final beginSession$lambda$0(Lcom/dsh/mobile/SpeakModule;)V
    .locals 0

    .line 1
    invoke-direct {p0}, Lcom/dsh/mobile/SpeakModule;->cancelIdleStop()V

    .line 2
    .line 3
    .line 4
    invoke-direct {p0}, Lcom/dsh/mobile/SpeakModule;->ensureService()V

    .line 5
    .line 6
    .line 7
    return-void
.end method

.method public static synthetic c(Lcom/dsh/mobile/SpeakModule;)V
    .locals 0

    .line 1
    invoke-static {p0}, Lcom/dsh/mobile/SpeakModule;->ensureService$lambda$0$0(Lcom/dsh/mobile/SpeakModule;)V

    .line 2
    .line 3
    .line 4
    return-void
.end method

.method private final cancelIdleStop()V
    .locals 2

    .line 1
    iget-object v0, p0, Lcom/dsh/mobile/SpeakModule;->idleStop:Ljava/lang/Runnable;

    .line 2
    .line 3
    if-eqz v0, :cond_0

    .line 4
    .line 5
    iget-object v1, p0, Lcom/dsh/mobile/SpeakModule;->main:Landroid/os/Handler;

    .line 6
    .line 7
    invoke-virtual {v1, v0}, Landroid/os/Handler;->removeCallbacks(Ljava/lang/Runnable;)V

    .line 8
    .line 9
    .line 10
    :cond_0
    const/4 v0, 0x0

    .line 11
    iput-object v0, p0, Lcom/dsh/mobile/SpeakModule;->idleStop:Ljava/lang/Runnable;

    .line 12
    .line 13
    return-void
.end method

.method public static synthetic d(Lcom/dsh/mobile/SpeakModule;Landroid/media/MediaPlayer;II)Z
    .locals 0

    .line 1
    invoke-static {p0, p1, p2, p3}, Lcom/dsh/mobile/SpeakModule;->start$lambda$1(Lcom/dsh/mobile/SpeakModule;Landroid/media/MediaPlayer;II)Z

    .line 2
    .line 3
    .line 4
    move-result p0

    .line 5
    return p0
.end method

.method public static synthetic e(Lcom/dsh/mobile/SpeakModule;)V
    .locals 0

    .line 1
    invoke-static {p0}, Lcom/dsh/mobile/SpeakModule;->beginSession$lambda$0(Lcom/dsh/mobile/SpeakModule;)V

    .line 2
    .line 3
    .line 4
    return-void
.end method

.method private static final endSession$lambda$0(Lcom/dsh/mobile/SpeakModule;)V
    .locals 0

    .line 1
    invoke-direct {p0}, Lcom/dsh/mobile/SpeakModule;->cancelIdleStop()V

    .line 2
    .line 3
    .line 4
    invoke-direct {p0}, Lcom/dsh/mobile/SpeakModule;->stopService()V

    .line 5
    .line 6
    .line 7
    return-void
.end method

.method private final ensureService()V
    .locals 4

    .line 1
    sget-object v0, Lcom/dsh/mobile/MediaPlaybackNotification;->INSTANCE:Lcom/dsh/mobile/MediaPlaybackNotification;

    .line 2
    .line 3
    iget-object v1, p0, Lcom/dsh/mobile/SpeakModule;->reactContext:Lcom/facebook/react/bridge/ReactApplicationContext;

    .line 4
    .line 5
    new-instance v2, Lh32;

    .line 6
    .line 7
    const/4 v3, 0x7

    .line 8
    invoke-direct {v2, p0, v3}, Lh32;-><init>(Ljava/lang/Object;B)V

    .line 9
    .line 10
    .line 11
    const-string v3, "speak"

    .line 12
    .line 13
    invoke-virtual {v0, v1, v3, v2}, Lcom/dsh/mobile/MediaPlaybackNotification;->start(Landroid/content/Context;Ljava/lang/String;Lsy0;)Z

    .line 14
    .line 15
    .line 16
    move-result v0

    .line 17
    if-nez v0, :cond_0

    .line 18
    .line 19
    iget-boolean v0, p0, Lcom/dsh/mobile/SpeakModule;->serviceActive:Z

    .line 20
    .line 21
    if-nez v0, :cond_0

    .line 22
    .line 23
    const/4 v0, 0x0

    .line 24
    goto :goto_0

    .line 25
    :cond_0
    const/4 v0, 0x1

    .line 26
    :goto_0
    iput-boolean v0, p0, Lcom/dsh/mobile/SpeakModule;->serviceActive:Z

    .line 27
    .line 28
    return-void
.end method

.method private static final ensureService$lambda$0(Lcom/dsh/mobile/SpeakModule;)Ln13;
    .locals 3

    .line 1
    iget-object v0, p0, Lcom/dsh/mobile/SpeakModule;->main:Landroid/os/Handler;

    .line 2
    .line 3
    new-instance v1, Lwn2;

    .line 4
    .line 5
    const/4 v2, 0x4

    .line 6
    invoke-direct {v1, p0, v2}, Lwn2;-><init>(Lcom/dsh/mobile/SpeakModule;B)V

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

.method private static final ensureService$lambda$0$0(Lcom/dsh/mobile/SpeakModule;)V
    .locals 1

    .line 1
    const/4 v0, 0x0

    .line 2
    invoke-direct {p0, v0}, Lcom/dsh/mobile/SpeakModule;->finishCurrent(Z)V

    .line 3
    .line 4
    .line 5
    return-void
.end method

.method public static synthetic f(Lcom/dsh/mobile/SpeakModule;)V
    .locals 0

    .line 1
    invoke-static {p0}, Lcom/dsh/mobile/SpeakModule;->onCompleted$lambda$0(Lcom/dsh/mobile/SpeakModule;)V

    .line 2
    .line 3
    .line 4
    return-void
.end method

.method private final finishCurrent(Z)V
    .locals 3

    .line 1
    invoke-direct {p0}, Lcom/dsh/mobile/SpeakModule;->cancelIdleStop()V

    .line 2
    .line 3
    .line 4
    const/4 v0, 0x0

    .line 5
    :try_start_0
    iget-object v1, p0, Lcom/dsh/mobile/SpeakModule;->player:Landroid/media/MediaPlayer;

    .line 6
    .line 7
    if-eqz v1, :cond_1

    .line 8
    .line 9
    invoke-virtual {v1}, Landroid/media/MediaPlayer;->isPlaying()Z

    .line 10
    .line 11
    .line 12
    move-result v2

    .line 13
    if-nez v2, :cond_0

    .line 14
    .line 15
    move-object v1, v0

    .line 16
    :cond_0
    if-eqz v1, :cond_1

    .line 17
    .line 18
    invoke-virtual {v1}, Landroid/media/MediaPlayer;->stop()V
    :try_end_0
    .catch Ljava/lang/Exception; {:try_start_0 .. :try_end_0} :catch_0

    .line 19
    .line 20
    .line 21
    :catch_0
    :cond_1
    iget-object v1, p0, Lcom/dsh/mobile/SpeakModule;->player:Landroid/media/MediaPlayer;

    .line 22
    .line 23
    if-eqz v1, :cond_2

    .line 24
    .line 25
    invoke-virtual {v1}, Landroid/media/MediaPlayer;->release()V

    .line 26
    .line 27
    .line 28
    :cond_2
    iput-object v0, p0, Lcom/dsh/mobile/SpeakModule;->player:Landroid/media/MediaPlayer;

    .line 29
    .line 30
    invoke-direct {p0}, Lcom/dsh/mobile/SpeakModule;->releaseFocus()V

    .line 31
    .line 32
    .line 33
    iget-object v1, p0, Lcom/dsh/mobile/SpeakModule;->pending:Lcom/facebook/react/bridge/Promise;

    .line 34
    .line 35
    if-eqz v1, :cond_3

    .line 36
    .line 37
    invoke-interface {v1, v0}, Lcom/facebook/react/bridge/Promise;->resolve(Ljava/lang/Object;)V

    .line 38
    .line 39
    .line 40
    :cond_3
    iput-object v0, p0, Lcom/dsh/mobile/SpeakModule;->pending:Lcom/facebook/react/bridge/Promise;

    .line 41
    .line 42
    if-nez p1, :cond_4

    .line 43
    .line 44
    invoke-direct {p0}, Lcom/dsh/mobile/SpeakModule;->stopService()V

    .line 45
    .line 46
    .line 47
    :cond_4
    return-void
.end method

.method public static synthetic g(Lcom/dsh/mobile/SpeakModule;)V
    .locals 0

    .line 1
    invoke-static {p0}, Lcom/dsh/mobile/SpeakModule;->endSession$lambda$0(Lcom/dsh/mobile/SpeakModule;)V

    .line 2
    .line 3
    .line 4
    return-void
.end method

.method private final getAudioManager()Landroid/media/AudioManager;
    .locals 1

    .line 1
    iget-object p0, p0, Lcom/dsh/mobile/SpeakModule;->reactContext:Lcom/facebook/react/bridge/ReactApplicationContext;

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

.method public static synthetic h(Lcom/dsh/mobile/SpeakModule;Landroid/media/MediaPlayer;)V
    .locals 0

    .line 1
    invoke-static {p0, p1}, Lcom/dsh/mobile/SpeakModule;->start$lambda$0(Lcom/dsh/mobile/SpeakModule;Landroid/media/MediaPlayer;)V

    .line 2
    .line 3
    .line 4
    return-void
.end method

.method public static synthetic i(Lcom/dsh/mobile/SpeakModule;)Ln13;
    .locals 0

    .line 1
    invoke-static {p0}, Lcom/dsh/mobile/SpeakModule;->ensureService$lambda$0(Lcom/dsh/mobile/SpeakModule;)Ln13;

    .line 2
    .line 3
    .line 4
    move-result-object p0

    .line 5
    return-object p0
.end method

.method private static final invalidate$lambda$0(Lcom/dsh/mobile/SpeakModule;)V
    .locals 1

    .line 1
    const/4 v0, 0x0

    .line 2
    invoke-direct {p0, v0}, Lcom/dsh/mobile/SpeakModule;->finishCurrent(Z)V

    .line 3
    .line 4
    .line 5
    return-void
.end method

.method public static synthetic j(Lcom/dsh/mobile/SpeakModule;)V
    .locals 0

    .line 1
    invoke-static {p0}, Lcom/dsh/mobile/SpeakModule;->invalidate$lambda$0(Lcom/dsh/mobile/SpeakModule;)V

    .line 2
    .line 3
    .line 4
    return-void
.end method

.method private final onCompleted()V
    .locals 3

    .line 1
    const/4 v0, 0x1

    .line 2
    invoke-direct {p0, v0}, Lcom/dsh/mobile/SpeakModule;->finishCurrent(Z)V

    .line 3
    .line 4
    .line 5
    new-instance v0, Lwn2;

    .line 6
    .line 7
    const/4 v1, 0x0

    .line 8
    invoke-direct {v0, p0, v1}, Lwn2;-><init>(Lcom/dsh/mobile/SpeakModule;B)V

    .line 9
    .line 10
    .line 11
    iput-object v0, p0, Lcom/dsh/mobile/SpeakModule;->idleStop:Ljava/lang/Runnable;

    .line 12
    .line 13
    iget-object p0, p0, Lcom/dsh/mobile/SpeakModule;->main:Landroid/os/Handler;

    .line 14
    .line 15
    const-wide/16 v1, 0x7530

    .line 16
    .line 17
    invoke-virtual {p0, v0, v1, v2}, Landroid/os/Handler;->postDelayed(Ljava/lang/Runnable;J)Z

    .line 18
    .line 19
    .line 20
    return-void
.end method

.method private static final onCompleted$lambda$0(Lcom/dsh/mobile/SpeakModule;)V
    .locals 1

    .line 1
    const/4 v0, 0x0

    .line 2
    invoke-direct {p0, v0}, Lcom/dsh/mobile/SpeakModule;->finishCurrent(Z)V

    .line 3
    .line 4
    .line 5
    return-void
.end method

.method private static final playWav$lambda$0(Lcom/dsh/mobile/SpeakModule;Ljava/lang/String;Lcom/facebook/react/bridge/Promise;)V
    .locals 0

    .line 1
    invoke-direct {p0, p1, p2}, Lcom/dsh/mobile/SpeakModule;->start(Ljava/lang/String;Lcom/facebook/react/bridge/Promise;)V

    .line 2
    .line 3
    .line 4
    return-void
.end method

.method private final releaseFocus()V
    .locals 5

    .line 1
    invoke-direct {p0}, Lcom/dsh/mobile/SpeakModule;->getAudioManager()Landroid/media/AudioManager;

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
    iget-object v1, p0, Lcom/dsh/mobile/SpeakModule;->focusRequest:Landroid/media/AudioFocusRequest;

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
    iput-object v3, p0, Lcom/dsh/mobile/SpeakModule;->focusRequest:Landroid/media/AudioFocusRequest;

    .line 27
    .line 28
    return-void
.end method

.method private final requestFocus(Landroid/media/AudioManager;)Z
    .locals 5

    .line 1
    sget v0, Landroid/os/Build$VERSION;->SDK_INT:I

    .line 2
    .line 3
    const/16 v1, 0x1a

    .line 4
    .line 5
    const/4 v2, 0x0

    .line 6
    const/4 v3, 0x3

    .line 7
    const/4 v4, 0x1

    .line 8
    if-lt v0, v1, :cond_2

    .line 9
    .line 10
    new-instance v0, Landroid/media/AudioFocusRequest$Builder;

    .line 11
    .line 12
    invoke-direct {v0, v3}, Landroid/media/AudioFocusRequest$Builder;-><init>(I)V

    .line 13
    .line 14
    .line 15
    new-instance v1, Landroid/media/AudioAttributes$Builder;

    .line 16
    .line 17
    invoke-direct {v1}, Landroid/media/AudioAttributes$Builder;-><init>()V

    .line 18
    .line 19
    .line 20
    invoke-virtual {v1, v4}, Landroid/media/AudioAttributes$Builder;->setUsage(I)Landroid/media/AudioAttributes$Builder;

    .line 21
    .line 22
    .line 23
    move-result-object v1

    .line 24
    invoke-virtual {v1, v4}, Landroid/media/AudioAttributes$Builder;->setContentType(I)Landroid/media/AudioAttributes$Builder;

    .line 25
    .line 26
    .line 27
    move-result-object v1

    .line 28
    invoke-virtual {v1}, Landroid/media/AudioAttributes$Builder;->build()Landroid/media/AudioAttributes;

    .line 29
    .line 30
    .line 31
    move-result-object v1

    .line 32
    invoke-virtual {v0, v1}, Landroid/media/AudioFocusRequest$Builder;->setAudioAttributes(Landroid/media/AudioAttributes;)Landroid/media/AudioFocusRequest$Builder;

    .line 33
    .line 34
    .line 35
    move-result-object v0

    .line 36
    invoke-virtual {v0}, Landroid/media/AudioFocusRequest$Builder;->build()Landroid/media/AudioFocusRequest;

    .line 37
    .line 38
    .line 39
    move-result-object v0

    .line 40
    invoke-virtual {p1, v0}, Landroid/media/AudioManager;->requestAudioFocus(Landroid/media/AudioFocusRequest;)I

    .line 41
    .line 42
    .line 43
    move-result p1

    .line 44
    if-ne p1, v4, :cond_0

    .line 45
    .line 46
    move v2, v4

    .line 47
    :cond_0
    if-eqz v2, :cond_1

    .line 48
    .line 49
    iput-object v0, p0, Lcom/dsh/mobile/SpeakModule;->focusRequest:Landroid/media/AudioFocusRequest;

    .line 50
    .line 51
    :cond_1
    return v2

    .line 52
    :cond_2
    const/4 p0, 0x0

    .line 53
    invoke-virtual {p1, p0, v3, v3}, Landroid/media/AudioManager;->requestAudioFocus(Landroid/media/AudioManager$OnAudioFocusChangeListener;II)I

    .line 54
    .line 55
    .line 56
    move-result p0

    .line 57
    if-ne p0, v4, :cond_3

    .line 58
    .line 59
    return v4

    .line 60
    :cond_3
    return v2
.end method

.method private final start(Ljava/lang/String;Lcom/facebook/react/bridge/Promise;)V
    .locals 4

    .line 1
    invoke-direct {p0}, Lcom/dsh/mobile/SpeakModule;->cancelIdleStop()V

    .line 2
    .line 3
    .line 4
    const/4 v0, 0x1

    .line 5
    invoke-direct {p0, v0}, Lcom/dsh/mobile/SpeakModule;->finishCurrent(Z)V

    .line 6
    .line 7
    .line 8
    const/4 v1, 0x0

    .line 9
    const-string v2, "file://"

    .line 10
    .line 11
    invoke-static {p1, v2, v1}, Lzq2;->o(Ljava/lang/String;Ljava/lang/String;Z)Z

    .line 12
    .line 13
    .line 14
    move-result v1

    .line 15
    if-eqz v1, :cond_0

    .line 16
    .line 17
    invoke-static {p1, v2}, Lrq2;->E(Ljava/lang/String;Ljava/lang/String;)Ljava/lang/String;

    .line 18
    .line 19
    .line 20
    move-result-object p1

    .line 21
    :cond_0
    invoke-virtual {p1}, Ljava/lang/String;->length()I

    .line 22
    .line 23
    .line 24
    move-result v1

    .line 25
    if-eqz v1, :cond_1

    .line 26
    .line 27
    new-instance v1, Ljava/io/File;

    .line 28
    .line 29
    invoke-direct {v1, p1}, Ljava/io/File;-><init>(Ljava/lang/String;)V

    .line 30
    .line 31
    .line 32
    invoke-virtual {v1}, Ljava/io/File;->exists()Z

    .line 33
    .line 34
    .line 35
    move-result v1

    .line 36
    if-nez v1, :cond_2

    .line 37
    .line 38
    :cond_1
    invoke-direct {p0}, Lcom/dsh/mobile/SpeakModule;->stopService()V

    .line 39
    .line 40
    .line 41
    const-string p0, "speak_bad_path"

    .line 42
    .line 43
    const-string p1, "\u6717\u8bfb\u97f3\u9891\u6587\u4ef6\u4e0d\u5b58\u5728"

    .line 44
    .line 45
    invoke-interface {p2, p0, p1}, Lcom/facebook/react/bridge/Promise;->reject(Ljava/lang/String;Ljava/lang/String;)V

    .line 46
    .line 47
    .line 48
    return-void

    .line 49
    :cond_2
    invoke-direct {p0}, Lcom/dsh/mobile/SpeakModule;->getAudioManager()Landroid/media/AudioManager;

    .line 50
    .line 51
    .line 52
    move-result-object v1

    .line 53
    const-string v2, "speak_play_failed"

    .line 54
    .line 55
    if-nez v1, :cond_3

    .line 56
    .line 57
    invoke-direct {p0}, Lcom/dsh/mobile/SpeakModule;->stopService()V

    .line 58
    .line 59
    .line 60
    const-string p0, "\u6ca1\u6709\u97f3\u9891\u670d\u52a1"

    .line 61
    .line 62
    invoke-interface {p2, v2, p0}, Lcom/facebook/react/bridge/Promise;->reject(Ljava/lang/String;Ljava/lang/String;)V

    .line 63
    .line 64
    .line 65
    return-void

    .line 66
    :cond_3
    invoke-direct {p0, v1}, Lcom/dsh/mobile/SpeakModule;->requestFocus(Landroid/media/AudioManager;)Z

    .line 67
    .line 68
    .line 69
    move-result v1

    .line 70
    if-nez v1, :cond_4

    .line 71
    .line 72
    invoke-direct {p0}, Lcom/dsh/mobile/SpeakModule;->stopService()V

    .line 73
    .line 74
    .line 75
    const-string p0, "speak_busy"

    .line 76
    .line 77
    const-string p1, "\u97f3\u9891\u6b63\u88ab\u5360\u7528"

    .line 78
    .line 79
    invoke-interface {p2, p0, p1}, Lcom/facebook/react/bridge/Promise;->reject(Ljava/lang/String;Ljava/lang/String;)V

    .line 80
    .line 81
    .line 82
    return-void

    .line 83
    :cond_4
    invoke-direct {p0}, Lcom/dsh/mobile/SpeakModule;->ensureService()V

    .line 84
    .line 85
    .line 86
    :try_start_0
    new-instance v1, Landroid/media/MediaPlayer;

    .line 87
    .line 88
    invoke-direct {v1}, Landroid/media/MediaPlayer;-><init>()V

    .line 89
    .line 90
    .line 91
    new-instance v3, Landroid/media/AudioAttributes$Builder;

    .line 92
    .line 93
    invoke-direct {v3}, Landroid/media/AudioAttributes$Builder;-><init>()V

    .line 94
    .line 95
    .line 96
    invoke-virtual {v3, v0}, Landroid/media/AudioAttributes$Builder;->setUsage(I)Landroid/media/AudioAttributes$Builder;

    .line 97
    .line 98
    .line 99
    move-result-object v3

    .line 100
    invoke-virtual {v3, v0}, Landroid/media/AudioAttributes$Builder;->setContentType(I)Landroid/media/AudioAttributes$Builder;

    .line 101
    .line 102
    .line 103
    move-result-object v0

    .line 104
    invoke-virtual {v0}, Landroid/media/AudioAttributes$Builder;->build()Landroid/media/AudioAttributes;

    .line 105
    .line 106
    .line 107
    move-result-object v0

    .line 108
    invoke-virtual {v1, v0}, Landroid/media/MediaPlayer;->setAudioAttributes(Landroid/media/AudioAttributes;)V

    .line 109
    .line 110
    .line 111
    invoke-virtual {v1, p1}, Landroid/media/MediaPlayer;->setDataSource(Ljava/lang/String;)V

    .line 112
    .line 113
    .line 114
    new-instance p1, Lx80;

    .line 115
    .line 116
    const/4 v0, 0x2

    .line 117
    invoke-direct {p1, p0, v0}, Lx80;-><init>(Ljava/lang/Object;B)V

    .line 118
    .line 119
    .line 120
    invoke-virtual {v1, p1}, Landroid/media/MediaPlayer;->setOnCompletionListener(Landroid/media/MediaPlayer$OnCompletionListener;)V

    .line 121
    .line 122
    .line 123
    new-instance p1, Ly80;

    .line 124
    .line 125
    invoke-direct {p1, p0, v0}, Ly80;-><init>(Ljava/lang/Object;B)V

    .line 126
    .line 127
    .line 128
    invoke-virtual {v1, p1}, Landroid/media/MediaPlayer;->setOnErrorListener(Landroid/media/MediaPlayer$OnErrorListener;)V

    .line 129
    .line 130
    .line 131
    invoke-virtual {v1}, Landroid/media/MediaPlayer;->prepare()V

    .line 132
    .line 133
    .line 134
    iput-object v1, p0, Lcom/dsh/mobile/SpeakModule;->player:Landroid/media/MediaPlayer;

    .line 135
    .line 136
    iput-object p2, p0, Lcom/dsh/mobile/SpeakModule;->pending:Lcom/facebook/react/bridge/Promise;

    .line 137
    .line 138
    invoke-virtual {v1}, Landroid/media/MediaPlayer;->start()V
    :try_end_0
    .catch Ljava/lang/Exception; {:try_start_0 .. :try_end_0} :catch_0

    .line 139
    .line 140
    .line 141
    return-void

    .line 142
    :catch_0
    move-exception p1

    .line 143
    invoke-direct {p0}, Lcom/dsh/mobile/SpeakModule;->releaseFocus()V

    .line 144
    .line 145
    .line 146
    invoke-direct {p0}, Lcom/dsh/mobile/SpeakModule;->stopService()V

    .line 147
    .line 148
    .line 149
    invoke-virtual {p1}, Ljava/lang/Throwable;->getMessage()Ljava/lang/String;

    .line 150
    .line 151
    .line 152
    move-result-object p0

    .line 153
    if-nez p0, :cond_5

    .line 154
    .line 155
    const-string p0, "\u6717\u8bfb\u64ad\u653e\u5931\u8d25"

    .line 156
    .line 157
    :cond_5
    invoke-interface {p2, v2, p0}, Lcom/facebook/react/bridge/Promise;->reject(Ljava/lang/String;Ljava/lang/String;)V

    .line 158
    .line 159
    .line 160
    return-void
.end method

.method private static final start$lambda$0(Lcom/dsh/mobile/SpeakModule;Landroid/media/MediaPlayer;)V
    .locals 0

    .line 1
    invoke-direct {p0}, Lcom/dsh/mobile/SpeakModule;->onCompleted()V

    .line 2
    .line 3
    .line 4
    return-void
.end method

.method private static final start$lambda$1(Lcom/dsh/mobile/SpeakModule;Landroid/media/MediaPlayer;II)Z
    .locals 0

    .line 1
    const/4 p1, 0x0

    .line 2
    invoke-direct {p0, p1}, Lcom/dsh/mobile/SpeakModule;->finishCurrent(Z)V

    .line 3
    .line 4
    .line 5
    const/4 p0, 0x1

    .line 6
    return p0
.end method

.method private static final stop$lambda$0(Lcom/dsh/mobile/SpeakModule;)V
    .locals 1

    .line 1
    const/4 v0, 0x0

    .line 2
    invoke-direct {p0, v0}, Lcom/dsh/mobile/SpeakModule;->finishCurrent(Z)V

    .line 3
    .line 4
    .line 5
    return-void
.end method

.method private final stopService()V
    .locals 2

    .line 1
    iget-boolean v0, p0, Lcom/dsh/mobile/SpeakModule;->serviceActive:Z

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
    iput-boolean v0, p0, Lcom/dsh/mobile/SpeakModule;->serviceActive:Z

    .line 8
    .line 9
    sget-object v0, Lcom/dsh/mobile/MediaPlaybackNotification;->INSTANCE:Lcom/dsh/mobile/MediaPlaybackNotification;

    .line 10
    .line 11
    iget-object p0, p0, Lcom/dsh/mobile/SpeakModule;->reactContext:Lcom/facebook/react/bridge/ReactApplicationContext;

    .line 12
    .line 13
    const-string v1, "speak"

    .line 14
    .line 15
    invoke-virtual {v0, p0, v1}, Lcom/dsh/mobile/MediaPlaybackNotification;->stop(Landroid/content/Context;Ljava/lang/String;)V

    .line 16
    .line 17
    .line 18
    return-void
.end method


# virtual methods
.method public final beginSession()V
    .locals 3
    .annotation runtime Lcom/facebook/react/bridge/ReactMethod;
    .end annotation

    .line 1
    iget-object v0, p0, Lcom/dsh/mobile/SpeakModule;->main:Landroid/os/Handler;

    .line 2
    .line 3
    new-instance v1, Lwn2;

    .line 4
    .line 5
    const/4 v2, 0x5

    .line 6
    invoke-direct {v1, p0, v2}, Lwn2;-><init>(Lcom/dsh/mobile/SpeakModule;B)V

    .line 7
    .line 8
    .line 9
    invoke-virtual {v0, v1}, Landroid/os/Handler;->post(Ljava/lang/Runnable;)Z

    .line 10
    .line 11
    .line 12
    return-void
.end method

.method public final endSession()V
    .locals 3
    .annotation runtime Lcom/facebook/react/bridge/ReactMethod;
    .end annotation

    .line 1
    iget-object v0, p0, Lcom/dsh/mobile/SpeakModule;->main:Landroid/os/Handler;

    .line 2
    .line 3
    new-instance v1, Lwn2;

    .line 4
    .line 5
    const/4 v2, 0x3

    .line 6
    invoke-direct {v1, p0, v2}, Lwn2;-><init>(Lcom/dsh/mobile/SpeakModule;B)V

    .line 7
    .line 8
    .line 9
    invoke-virtual {v0, v1}, Landroid/os/Handler;->post(Ljava/lang/Runnable;)Z

    .line 10
    .line 11
    .line 12
    return-void
.end method

.method public getName()Ljava/lang/String;
    .locals 0

    .line 1
    const-string p0, "DSHSpeak"

    .line 2
    .line 3
    return-object p0
.end method

.method public invalidate()V
    .locals 3

    .line 1
    iget-object v0, p0, Lcom/dsh/mobile/SpeakModule;->main:Landroid/os/Handler;

    .line 2
    .line 3
    new-instance v1, Lwn2;

    .line 4
    .line 5
    const/4 v2, 0x1

    .line 6
    invoke-direct {v1, p0, v2}, Lwn2;-><init>(Lcom/dsh/mobile/SpeakModule;B)V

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

.method public final isAvailable()Z
    .locals 0
    .annotation runtime Lcom/facebook/react/bridge/ReactMethod;
        isBlockingSynchronousMethod = true
    .end annotation

    .line 1
    invoke-direct {p0}, Lcom/dsh/mobile/SpeakModule;->getAudioManager()Landroid/media/AudioManager;

    .line 2
    .line 3
    .line 4
    move-result-object p0

    .line 5
    if-eqz p0, :cond_0

    .line 6
    .line 7
    const/4 p0, 0x1

    .line 8
    return p0

    .line 9
    :cond_0
    const/4 p0, 0x0

    .line 10
    return p0
.end method

.method public final playWav(Ljava/lang/String;Lcom/facebook/react/bridge/Promise;)V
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
    iget-object v0, p0, Lcom/dsh/mobile/SpeakModule;->main:Landroid/os/Handler;

    .line 8
    .line 9
    new-instance v1, Li72;

    .line 10
    .line 11
    const/4 v2, 0x5

    .line 12
    invoke-direct {v1, p0, p1, p2, v2}, Li72;-><init>(Ljava/lang/Object;Ljava/lang/Object;Ljava/lang/Object;B)V

    .line 13
    .line 14
    .line 15
    invoke-virtual {v0, v1}, Landroid/os/Handler;->post(Ljava/lang/Runnable;)Z

    .line 16
    .line 17
    .line 18
    return-void
.end method

.method public final stop()V
    .locals 3
    .annotation runtime Lcom/facebook/react/bridge/ReactMethod;
    .end annotation

    .line 1
    iget-object v0, p0, Lcom/dsh/mobile/SpeakModule;->main:Landroid/os/Handler;

    .line 2
    .line 3
    new-instance v1, Lwn2;

    .line 4
    .line 5
    const/4 v2, 0x2

    .line 6
    invoke-direct {v1, p0, v2}, Lwn2;-><init>(Lcom/dsh/mobile/SpeakModule;B)V

    .line 7
    .line 8
    .line 9
    invoke-virtual {v0, v1}, Landroid/os/Handler;->post(Ljava/lang/Runnable;)Z

    .line 10
    .line 11
    .line 12
    return-void
.end method
