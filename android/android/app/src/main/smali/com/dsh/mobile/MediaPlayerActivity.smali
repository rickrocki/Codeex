.class public final Lcom/dsh/mobile/MediaPlayerActivity;
.super Lh40;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"


# annotations
.annotation system Ldalvik/annotation/MemberClasses;
    value = {
        Lcom/dsh/mobile/MediaPlayerActivity$Companion;,
        Lcom/dsh/mobile/MediaPlayerActivity$GrowingSource;,
        Lcom/dsh/mobile/MediaPlayerActivity$PageEvents;,
        Lcom/dsh/mobile/MediaPlayerActivity$PlayToggle;,
        Lcom/dsh/mobile/MediaPlayerActivity$TimelineBar;
    }
.end annotation


# static fields
.field private static final CHIP_BACKGROUND:I = 0x1affffff

.field public static final Companion:Lcom/dsh/mobile/MediaPlayerActivity$Companion;

.field private static final DISABLED_TRACK_COLOR:I = 0x1affffff

.field public static final EXTRA_ACCENT:Ljava/lang/String; = "accent"

.field public static final EXTRA_BACKGROUND_AUDIO:Ljava/lang/String; = "backgroundAudio"

.field public static final EXTRA_CAPTIONS:Ljava/lang/String; = "captions"

.field public static final EXTRA_CLOSE:Ljava/lang/String; = "close"

.field public static final EXTRA_FAILED:Ljava/lang/String; = "failed"

.field public static final EXTRA_LOADING:Ljava/lang/String; = "loading"

.field public static final EXTRA_PATH:Ljava/lang/String; = "path"

.field public static final EXTRA_RETRY:Ljava/lang/String; = "retry"

.field public static final EXTRA_START_MS:Ljava/lang/String; = "startMs"

.field public static final EXTRA_STREAM_TOTAL:Ljava/lang/String; = "streamTotal"

.field public static final EXTRA_TITLE:Ljava/lang/String; = "title"

.field public static final EXTRA_UNSUPPORTED:Ljava/lang/String; = "unsupported"

.field public static final EXTRA_URI:Ljava/lang/String; = "uri"

.field public static final EXTRA_VIDEO:Ljava/lang/String; = "video"

.field private static final HIDE_DELAY_MS:J = 0xbb8L

.field private static final MEDIA_CHANNEL_ID:Ljava/lang/String; = "dsh.media.playback"

.field private static final MEDIA_NOTIFICATION_ID:I = 0x4b9

.field private static final NEED_TIMEOUT_MS:J = 0x7530L

.field private static final PAGE_BACKGROUND:I

.field private static final REQUEST_TOGGLE:I = 0x4ba

.field private static final RESUME_MIN_MS:I = 0xbb8

.field private static final RESUME_SLOTS:I = 0x8

.field private static final RESUME_TAIL_MS:I = 0x2710

.field private static final SPEED_STEPS:Ljava/util/List;
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "Ljava/util/List<",
            "Ljava/lang/Float;",
            ">;"
        }
    .end annotation
.end field

.field private static final TAG:Ljava/lang/String; = "MediaPlayerActivity"

.field private static final TEXT_PRIMARY:I

.field private static final TEXT_SECONDARY:I

.field private static final TICK_MS:J = 0xfaL

.field private static final TRACK_COLOR:I = 0x33ffffff

.field private static volatile events:Lcom/dsh/mobile/MediaPlayerActivity$PageEvents;

.field private static lastSpeed:F

.field private static volatile live:Lcom/dsh/mobile/MediaPlayerActivity;

.field private static volatile pageOpen:Z

.field private static final resumePositions:Ljava/util/LinkedHashMap;
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "Ljava/util/LinkedHashMap<",
            "Ljava/lang/String;",
            "Ljava/lang/Integer;",
            ">;"
        }
    .end annotation
.end field


# instance fields
.field private accent:I

.field private autoStart:Z

.field private backgroundAudio:Z

.field private bottomBar:Landroid/widget/LinearLayout;

.field private cachedAudioAttributes:Landroid/media/AudioAttributes;

.field private captionText:Ljava/lang/String;

.field private final captionTicker:Lcom/dsh/mobile/MediaPlayerActivity$captionTicker$1;

.field private captionView:Landroid/widget/TextView;

.field private captions:Ljava/util/List;
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "Ljava/util/List<",
            "Lcom/dsh/mobile/CaptionCue;",
            ">;"
        }
    .end annotation
.end field

.field private captionsPayload:Ljava/lang/String;

.field private closeLabel:Ljava/lang/String;

.field private completed:Z

.field private controls:Landroid/widget/FrameLayout;

.field private controlsVisible:Z

.field private durationMs:I

.field private explicitStart:Z

.field private failed:Z

.field private failedLabel:Ljava/lang/String;

.field private failureGroup:Landroid/widget/LinearLayout;

.field private failureText:Landroid/widget/TextView;

.field private focusHeld:Z

.field private final focusListener:Landroid/media/AudioManager$OnAudioFocusChangeListener;

.field private focusRequest:Landroid/media/AudioFocusRequest;

.field private final handler:Landroid/os/Handler;

.field private final hideRunnable:Ljava/lang/Runnable;

.field private hintRow:Landroid/widget/FrameLayout;

.field private hintView:Landroid/widget/TextView;

.field private isVideo:Z

.field private loadingLabel:Ljava/lang/String;

.field private loadingView:Landroid/widget/TextView;

.field private mediaSession:Landroid/media/session/MediaSession;

.field private noisyReceiver:Landroid/content/BroadcastReceiver;

.field private opened:Z

.field private path:Ljava/lang/String;

.field private playToggle:Lcom/dsh/mobile/MediaPlayerActivity$PlayToggle;

.field private playbackServiceActive:Z

.field private player:Landroid/media/MediaPlayer;

.field private playing:Z

.field private prepared:Z

.field private readySnapshot:Ljava/util/List;
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "Ljava/util/List<",
            "[J>;"
        }
    .end annotation
.end field

.field private resumeKey:Ljava/lang/String;

.field private retryLabel:Ljava/lang/String;

.field private root:Landroid/widget/FrameLayout;

.field private scrubbing:Z

.field private sink:Lcom/dsh/mobile/MediaPlayerActivity$PageEvents;

.field private source:Lcom/dsh/mobile/MediaPlayerActivity$GrowingSource;

.field private speed:F

.field private speedLabels:Ljava/util/List;
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "Ljava/util/List<",
            "+",
            "Li12;",
            ">;"
        }
    .end annotation
.end field

.field private startAtMs:I

.field private streamTotal:J

.field private surfaceReady:Z

.field private surfaceView:Landroid/view/SurfaceView;

.field private final ticker:Lcom/dsh/mobile/MediaPlayerActivity$ticker$1;

.field private timeNow:Landroid/widget/TextView;

.field private timeTotal:Landroid/widget/TextView;

.field private timeline:Lcom/dsh/mobile/MediaPlayerActivity$TimelineBar;

.field private title:Ljava/lang/String;

.field private topBar:Landroid/widget/LinearLayout;

.field private unsupportedLabel:Ljava/lang/String;

.field private uri:Ljava/lang/String;

.field private videoHeight:I

.field private videoWidth:I

.field private visible:Z


# direct methods
.method static constructor <clinit>()V
    .locals 4

    .line 1
    new-instance v0, Lcom/dsh/mobile/MediaPlayerActivity$Companion;

    .line 2
    .line 3
    const/4 v1, 0x0

    .line 4
    invoke-direct {v0, v1}, Lcom/dsh/mobile/MediaPlayerActivity$Companion;-><init>(Lkotlin/jvm/internal/DefaultConstructorMarker;)V

    .line 5
    .line 6
    .line 7
    sput-object v0, Lcom/dsh/mobile/MediaPlayerActivity;->Companion:Lcom/dsh/mobile/MediaPlayerActivity$Companion;

    .line 8
    .line 9
    const v0, -0xf6f5f3

    .line 10
    .line 11
    .line 12
    sput v0, Lcom/dsh/mobile/MediaPlayerActivity;->PAGE_BACKGROUND:I

    .line 13
    .line 14
    const/4 v0, -0x1

    .line 15
    sput v0, Lcom/dsh/mobile/MediaPlayerActivity;->TEXT_PRIMARY:I

    .line 16
    .line 17
    const v0, -0x4c000001

    .line 18
    .line 19
    .line 20
    sput v0, Lcom/dsh/mobile/MediaPlayerActivity;->TEXT_SECONDARY:I

    .line 21
    .line 22
    const/high16 v0, 0x3f800000    # 1.0f

    .line 23
    .line 24
    invoke-static {v0}, Ljava/lang/Float;->valueOf(F)Ljava/lang/Float;

    .line 25
    .line 26
    .line 27
    move-result-object v1

    .line 28
    const/high16 v2, 0x3fc00000    # 1.5f

    .line 29
    .line 30
    invoke-static {v2}, Ljava/lang/Float;->valueOf(F)Ljava/lang/Float;

    .line 31
    .line 32
    .line 33
    move-result-object v2

    .line 34
    const/high16 v3, 0x40000000    # 2.0f

    .line 35
    .line 36
    invoke-static {v3}, Ljava/lang/Float;->valueOf(F)Ljava/lang/Float;

    .line 37
    .line 38
    .line 39
    move-result-object v3

    .line 40
    filled-new-array {v1, v2, v3}, [Ljava/lang/Float;

    .line 41
    .line 42
    .line 43
    move-result-object v1

    .line 44
    invoke-static {v1}, Lq20;->g([Ljava/lang/Object;)Ljava/util/List;

    .line 45
    .line 46
    .line 47
    move-result-object v1

    .line 48
    sput-object v1, Lcom/dsh/mobile/MediaPlayerActivity;->SPEED_STEPS:Ljava/util/List;

    .line 49
    .line 50
    sput v0, Lcom/dsh/mobile/MediaPlayerActivity;->lastSpeed:F

    .line 51
    .line 52
    new-instance v0, Ljava/util/LinkedHashMap;

    .line 53
    .line 54
    const/high16 v1, 0x3f400000    # 0.75f

    .line 55
    .line 56
    const/4 v2, 0x1

    .line 57
    const/16 v3, 0x8

    .line 58
    .line 59
    invoke-direct {v0, v3, v1, v2}, Ljava/util/LinkedHashMap;-><init>(IFZ)V

    .line 60
    .line 61
    .line 62
    sput-object v0, Lcom/dsh/mobile/MediaPlayerActivity;->resumePositions:Ljava/util/LinkedHashMap;

    .line 63
    .line 64
    return-void
.end method

.method public constructor <init>()V
    .locals 3

    .line 1
    invoke-direct {p0}, Lh40;-><init>()V

    .line 2
    .line 3
    .line 4
    const-string v0, ""

    .line 5
    .line 6
    iput-object v0, p0, Lcom/dsh/mobile/MediaPlayerActivity;->path:Ljava/lang/String;

    .line 7
    .line 8
    iput-object v0, p0, Lcom/dsh/mobile/MediaPlayerActivity;->uri:Ljava/lang/String;

    .line 9
    .line 10
    const/4 v1, 0x1

    .line 11
    iput-boolean v1, p0, Lcom/dsh/mobile/MediaPlayerActivity;->isVideo:Z

    .line 12
    .line 13
    iput-object v0, p0, Lcom/dsh/mobile/MediaPlayerActivity;->title:Ljava/lang/String;

    .line 14
    .line 15
    iput-object v0, p0, Lcom/dsh/mobile/MediaPlayerActivity;->closeLabel:Ljava/lang/String;

    .line 16
    .line 17
    iput-object v0, p0, Lcom/dsh/mobile/MediaPlayerActivity;->failedLabel:Ljava/lang/String;

    .line 18
    .line 19
    iput-object v0, p0, Lcom/dsh/mobile/MediaPlayerActivity;->retryLabel:Ljava/lang/String;

    .line 20
    .line 21
    iput-object v0, p0, Lcom/dsh/mobile/MediaPlayerActivity;->loadingLabel:Ljava/lang/String;

    .line 22
    .line 23
    iput-object v0, p0, Lcom/dsh/mobile/MediaPlayerActivity;->unsupportedLabel:Ljava/lang/String;

    .line 24
    .line 25
    sget v2, Lcom/dsh/mobile/MediaPlayerActivity;->TEXT_PRIMARY:I

    .line 26
    .line 27
    iput v2, p0, Lcom/dsh/mobile/MediaPlayerActivity;->accent:I

    .line 28
    .line 29
    sget-object v2, Lvk0;->W:Lvk0;

    .line 30
    .line 31
    iput-object v2, p0, Lcom/dsh/mobile/MediaPlayerActivity;->readySnapshot:Ljava/util/List;

    .line 32
    .line 33
    iput-object v2, p0, Lcom/dsh/mobile/MediaPlayerActivity;->captions:Ljava/util/List;

    .line 34
    .line 35
    iput-object v0, p0, Lcom/dsh/mobile/MediaPlayerActivity;->captionsPayload:Ljava/lang/String;

    .line 36
    .line 37
    iput-object v2, p0, Lcom/dsh/mobile/MediaPlayerActivity;->speedLabels:Ljava/util/List;

    .line 38
    .line 39
    iput-boolean v1, p0, Lcom/dsh/mobile/MediaPlayerActivity;->autoStart:Z

    .line 40
    .line 41
    iput-boolean v1, p0, Lcom/dsh/mobile/MediaPlayerActivity;->controlsVisible:Z

    .line 42
    .line 43
    const/high16 v1, 0x3f800000    # 1.0f

    .line 44
    .line 45
    iput v1, p0, Lcom/dsh/mobile/MediaPlayerActivity;->speed:F

    .line 46
    .line 47
    iput-object v0, p0, Lcom/dsh/mobile/MediaPlayerActivity;->resumeKey:Ljava/lang/String;

    .line 48
    .line 49
    new-instance v0, Landroid/os/Handler;

    .line 50
    .line 51
    invoke-static {}, Landroid/os/Looper;->getMainLooper()Landroid/os/Looper;

    .line 52
    .line 53
    .line 54
    move-result-object v1

    .line 55
    invoke-direct {v0, v1}, Landroid/os/Handler;-><init>(Landroid/os/Looper;)V

    .line 56
    .line 57
    .line 58
    iput-object v0, p0, Lcom/dsh/mobile/MediaPlayerActivity;->handler:Landroid/os/Handler;

    .line 59
    .line 60
    new-instance v0, Lcom/dsh/mobile/MediaPlayerActivity$captionTicker$1;

    .line 61
    .line 62
    invoke-direct {v0, p0}, Lcom/dsh/mobile/MediaPlayerActivity$captionTicker$1;-><init>(Lcom/dsh/mobile/MediaPlayerActivity;)V

    .line 63
    .line 64
    .line 65
    iput-object v0, p0, Lcom/dsh/mobile/MediaPlayerActivity;->captionTicker:Lcom/dsh/mobile/MediaPlayerActivity$captionTicker$1;

    .line 66
    .line 67
    new-instance v0, Lcom/dsh/mobile/MediaPlayerActivity$ticker$1;

    .line 68
    .line 69
    invoke-direct {v0, p0}, Lcom/dsh/mobile/MediaPlayerActivity$ticker$1;-><init>(Lcom/dsh/mobile/MediaPlayerActivity;)V

    .line 70
    .line 71
    .line 72
    iput-object v0, p0, Lcom/dsh/mobile/MediaPlayerActivity;->ticker:Lcom/dsh/mobile/MediaPlayerActivity$ticker$1;

    .line 73
    .line 74
    new-instance v0, Lxp1;

    .line 75
    .line 76
    const/4 v1, 0x0

    .line 77
    invoke-direct {v0, p0, v1}, Lxp1;-><init>(Lcom/dsh/mobile/MediaPlayerActivity;B)V

    .line 78
    .line 79
    .line 80
    iput-object v0, p0, Lcom/dsh/mobile/MediaPlayerActivity;->hideRunnable:Ljava/lang/Runnable;

    .line 81
    .line 82
    new-instance v0, Lyp1;

    .line 83
    .line 84
    invoke-direct {v0, p0}, Lyp1;-><init>(Lcom/dsh/mobile/MediaPlayerActivity;)V

    .line 85
    .line 86
    .line 87
    iput-object v0, p0, Lcom/dsh/mobile/MediaPlayerActivity;->focusListener:Landroid/media/AudioManager$OnAudioFocusChangeListener;

    .line 88
    .line 89
    return-void
.end method

.method private final abandonAudioFocus()V
    .locals 5

    .line 1
    const-string v0, "audio"

    .line 2
    .line 3
    invoke-virtual {p0, v0}, Landroid/content/Context;->getSystemService(Ljava/lang/String;)Ljava/lang/Object;

    .line 4
    .line 5
    .line 6
    move-result-object v0

    .line 7
    instance-of v1, v0, Landroid/media/AudioManager;

    .line 8
    .line 9
    const/4 v2, 0x0

    .line 10
    if-eqz v1, :cond_0

    .line 11
    .line 12
    check-cast v0, Landroid/media/AudioManager;

    .line 13
    .line 14
    goto :goto_0

    .line 15
    :cond_0
    move-object v0, v2

    .line 16
    :goto_0
    if-eqz v0, :cond_2

    .line 17
    .line 18
    sget v1, Landroid/os/Build$VERSION;->SDK_INT:I

    .line 19
    .line 20
    const/16 v3, 0x1a

    .line 21
    .line 22
    const/4 v4, 0x0

    .line 23
    if-lt v1, v3, :cond_1

    .line 24
    .line 25
    iget-object v1, p0, Lcom/dsh/mobile/MediaPlayerActivity;->focusRequest:Landroid/media/AudioFocusRequest;

    .line 26
    .line 27
    iput-object v2, p0, Lcom/dsh/mobile/MediaPlayerActivity;->focusRequest:Landroid/media/AudioFocusRequest;

    .line 28
    .line 29
    iput-boolean v4, p0, Lcom/dsh/mobile/MediaPlayerActivity;->focusHeld:Z

    .line 30
    .line 31
    if-eqz v1, :cond_2

    .line 32
    .line 33
    invoke-static {v0, v1}, Lcr;->m(Landroid/media/AudioManager;Landroid/media/AudioFocusRequest;)V

    .line 34
    .line 35
    .line 36
    return-void

    .line 37
    :cond_1
    iget-boolean v1, p0, Lcom/dsh/mobile/MediaPlayerActivity;->focusHeld:Z

    .line 38
    .line 39
    if-nez v1, :cond_3

    .line 40
    .line 41
    :cond_2
    return-void

    .line 42
    :cond_3
    iput-boolean v4, p0, Lcom/dsh/mobile/MediaPlayerActivity;->focusHeld:Z

    .line 43
    .line 44
    iget-object p0, p0, Lcom/dsh/mobile/MediaPlayerActivity;->focusListener:Landroid/media/AudioManager$OnAudioFocusChangeListener;

    .line 45
    .line 46
    invoke-virtual {v0, p0}, Landroid/media/AudioManager;->abandonAudioFocus(Landroid/media/AudioManager$OnAudioFocusChangeListener;)I

    .line 47
    .line 48
    .line 49
    return-void
.end method

.method public static final synthetic access$attachDisplayIfReady(Lcom/dsh/mobile/MediaPlayerActivity;)V
    .locals 0

    .line 1
    invoke-direct {p0}, Lcom/dsh/mobile/MediaPlayerActivity;->attachDisplayIfReady()V

    .line 2
    .line 3
    .line 4
    return-void
.end method

.method public static final synthetic access$dp(Lcom/dsh/mobile/MediaPlayerActivity;I)I
    .locals 0

    .line 1
    invoke-direct {p0, p1}, Lcom/dsh/mobile/MediaPlayerActivity;->dp(I)I

    .line 2
    .line 3
    .line 4
    move-result p0

    .line 5
    return p0
.end method

.method public static final synthetic access$getAccent$p(Lcom/dsh/mobile/MediaPlayerActivity;)I
    .locals 0

    .line 1
    iget p0, p0, Lcom/dsh/mobile/MediaPlayerActivity;->accent:I

    .line 2
    .line 3
    return p0
.end method

.method public static final synthetic access$getControlsVisible$p(Lcom/dsh/mobile/MediaPlayerActivity;)Z
    .locals 0

    .line 1
    iget-boolean p0, p0, Lcom/dsh/mobile/MediaPlayerActivity;->controlsVisible:Z

    .line 2
    .line 3
    return p0
.end method

.method public static final synthetic access$getEvents$cp()Lcom/dsh/mobile/MediaPlayerActivity$PageEvents;
    .locals 1

    .line 1
    sget-object v0, Lcom/dsh/mobile/MediaPlayerActivity;->events:Lcom/dsh/mobile/MediaPlayerActivity$PageEvents;

    .line 2
    .line 3
    return-object v0
.end method

.method public static final synthetic access$getHandler$p(Lcom/dsh/mobile/MediaPlayerActivity;)Landroid/os/Handler;
    .locals 0

    .line 1
    iget-object p0, p0, Lcom/dsh/mobile/MediaPlayerActivity;->handler:Landroid/os/Handler;

    .line 2
    .line 3
    return-object p0
.end method

.method public static final synthetic access$getLive$cp()Lcom/dsh/mobile/MediaPlayerActivity;
    .locals 1

    .line 1
    sget-object v0, Lcom/dsh/mobile/MediaPlayerActivity;->live:Lcom/dsh/mobile/MediaPlayerActivity;

    .line 2
    .line 3
    return-object v0
.end method

.method public static final synthetic access$getPageOpen$cp()Z
    .locals 1

    .line 1
    sget-boolean v0, Lcom/dsh/mobile/MediaPlayerActivity;->pageOpen:Z

    .line 2
    .line 3
    return v0
.end method

.method public static final synthetic access$getPlayer$p(Lcom/dsh/mobile/MediaPlayerActivity;)Landroid/media/MediaPlayer;
    .locals 0

    .line 1
    iget-object p0, p0, Lcom/dsh/mobile/MediaPlayerActivity;->player:Landroid/media/MediaPlayer;

    .line 2
    .line 3
    return-object p0
.end method

.method public static final synthetic access$getPlaying$p(Lcom/dsh/mobile/MediaPlayerActivity;)Z
    .locals 0

    .line 1
    iget-boolean p0, p0, Lcom/dsh/mobile/MediaPlayerActivity;->playing:Z

    .line 2
    .line 3
    return p0
.end method

.method public static final synthetic access$getScrubbing$p(Lcom/dsh/mobile/MediaPlayerActivity;)Z
    .locals 0

    .line 1
    iget-boolean p0, p0, Lcom/dsh/mobile/MediaPlayerActivity;->scrubbing:Z

    .line 2
    .line 3
    return p0
.end method

.method public static final synthetic access$getTEXT_PRIMARY$cp()I
    .locals 1

    .line 1
    sget v0, Lcom/dsh/mobile/MediaPlayerActivity;->TEXT_PRIMARY:I

    .line 2
    .line 3
    return v0
.end method

.method public static final synthetic access$layoutVideo(Lcom/dsh/mobile/MediaPlayerActivity;)V
    .locals 0

    .line 1
    invoke-direct {p0}, Lcom/dsh/mobile/MediaPlayerActivity;->layoutVideo()V

    .line 2
    .line 3
    .line 4
    return-void
.end method

.method public static final synthetic access$maybeOpen(Lcom/dsh/mobile/MediaPlayerActivity;)V
    .locals 0

    .line 1
    invoke-direct {p0}, Lcom/dsh/mobile/MediaPlayerActivity;->maybeOpen()V

    .line 2
    .line 3
    .line 4
    return-void
.end method

.method public static final synthetic access$onRangeSupplied(Lcom/dsh/mobile/MediaPlayerActivity;Ljava/lang/String;JJ)V
    .locals 0

    .line 1
    invoke-direct/range {p0 .. p5}, Lcom/dsh/mobile/MediaPlayerActivity;->onRangeSupplied(Ljava/lang/String;JJ)V

    .line 2
    .line 3
    .line 4
    return-void
.end method

.method public static final synthetic access$onSourceFailed(Lcom/dsh/mobile/MediaPlayerActivity;Ljava/lang/String;Ljava/lang/String;)V
    .locals 0

    .line 1
    invoke-direct {p0, p1, p2}, Lcom/dsh/mobile/MediaPlayerActivity;->onSourceFailed(Ljava/lang/String;Ljava/lang/String;)V

    .line 2
    .line 3
    .line 4
    return-void
.end method

.method public static final synthetic access$pausePlayback(Lcom/dsh/mobile/MediaPlayerActivity;)V
    .locals 0

    .line 1
    invoke-direct {p0}, Lcom/dsh/mobile/MediaPlayerActivity;->pausePlayback()V

    .line 2
    .line 3
    .line 4
    return-void
.end method

.method public static final synthetic access$requestRange(Lcom/dsh/mobile/MediaPlayerActivity;JJ)V
    .locals 0

    .line 1
    invoke-direct {p0, p1, p2, p3, p4}, Lcom/dsh/mobile/MediaPlayerActivity;->requestRange(JJ)V

    .line 2
    .line 3
    .line 4
    return-void
.end method

.method public static final synthetic access$seekToMs(Lcom/dsh/mobile/MediaPlayerActivity;I)V
    .locals 0

    .line 1
    invoke-direct {p0, p1}, Lcom/dsh/mobile/MediaPlayerActivity;->seekToMs(I)V

    .line 2
    .line 3
    .line 4
    return-void
.end method

.method public static final synthetic access$setEvents$cp(Lcom/dsh/mobile/MediaPlayerActivity$PageEvents;)V
    .locals 0

    .line 1
    sput-object p0, Lcom/dsh/mobile/MediaPlayerActivity;->events:Lcom/dsh/mobile/MediaPlayerActivity$PageEvents;

    .line 2
    .line 3
    return-void
.end method

.method public static final synthetic access$setPageOpen$cp(Z)V
    .locals 0

    .line 1
    sput-boolean p0, Lcom/dsh/mobile/MediaPlayerActivity;->pageOpen:Z

    .line 2
    .line 3
    return-void
.end method

.method public static final synthetic access$setSurfaceReady$p(Lcom/dsh/mobile/MediaPlayerActivity;Z)V
    .locals 0

    .line 1
    iput-boolean p1, p0, Lcom/dsh/mobile/MediaPlayerActivity;->surfaceReady:Z

    .line 2
    .line 3
    return-void
.end method

.method public static final synthetic access$startPlayback(Lcom/dsh/mobile/MediaPlayerActivity;)V
    .locals 0

    .line 1
    invoke-direct {p0}, Lcom/dsh/mobile/MediaPlayerActivity;->startPlayback()V

    .line 2
    .line 3
    .line 4
    return-void
.end method

.method public static final synthetic access$togglePlayback(Lcom/dsh/mobile/MediaPlayerActivity;)V
    .locals 0

    .line 1
    invoke-direct {p0}, Lcom/dsh/mobile/MediaPlayerActivity;->togglePlayback()V

    .line 2
    .line 3
    .line 4
    return-void
.end method

.method public static final synthetic access$updateProgress(Lcom/dsh/mobile/MediaPlayerActivity;)V
    .locals 0

    .line 1
    invoke-direct {p0}, Lcom/dsh/mobile/MediaPlayerActivity;->updateProgress()V

    .line 2
    .line 3
    .line 4
    return-void
.end method

.method private final applyInsets()V
    .locals 5

    .line 1
    iget-object v0, p0, Lcom/dsh/mobile/MediaPlayerActivity;->root:Landroid/widget/FrameLayout;

    .line 2
    .line 3
    const/4 v1, 0x0

    .line 4
    const-string v2, "root"

    .line 5
    .line 6
    if-eqz v0, :cond_1

    .line 7
    .line 8
    new-instance v3, Lb70;

    .line 9
    .line 10
    const/16 v4, 0x16

    .line 11
    .line 12
    invoke-direct {v3, p0, v4}, Lb70;-><init>(Ljava/lang/Object;B)V

    .line 13
    .line 14
    .line 15
    sget-object v4, Lu63;->a:Ljava/util/WeakHashMap;

    .line 16
    .line 17
    invoke-static {v0, v3}, Ln63;->c(Landroid/view/View;Lty1;)V

    .line 18
    .line 19
    .line 20
    iget-object p0, p0, Lcom/dsh/mobile/MediaPlayerActivity;->root:Landroid/widget/FrameLayout;

    .line 21
    .line 22
    if-eqz p0, :cond_0

    .line 23
    .line 24
    invoke-virtual {p0}, Landroid/view/View;->requestApplyInsets()V

    .line 25
    .line 26
    .line 27
    return-void

    .line 28
    :cond_0
    invoke-static {v2}, Lag1;->j(Ljava/lang/String;)V

    .line 29
    .line 30
    .line 31
    throw v1

    .line 32
    :cond_1
    invoke-static {v2}, Lag1;->j(Ljava/lang/String;)V

    .line 33
    .line 34
    .line 35
    throw v1
.end method

.method private static final applyInsets$lambda$0(Lcom/dsh/mobile/MediaPlayerActivity;Landroid/view/View;Lhb3;)Lhb3;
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
    const/16 p1, 0x287

    .line 8
    .line 9
    iget-object v0, p2, Lhb3;->a:Ldb3;

    .line 10
    .line 11
    invoke-virtual {v0, p1}, Ldb3;->h(I)Lhf1;

    .line 12
    .line 13
    .line 14
    move-result-object p1

    .line 15
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 16
    .line 17
    .line 18
    iget v0, p1, Lhf1;->c:I

    .line 19
    .line 20
    iget v1, p1, Lhf1;->a:I

    .line 21
    .line 22
    iget-object v2, p0, Lcom/dsh/mobile/MediaPlayerActivity;->topBar:Landroid/widget/LinearLayout;

    .line 23
    .line 24
    const/4 v3, 0x0

    .line 25
    if-eqz v2, :cond_2

    .line 26
    .line 27
    const/16 v4, 0x10

    .line 28
    .line 29
    invoke-direct {p0, v4}, Lcom/dsh/mobile/MediaPlayerActivity;->dp(I)I

    .line 30
    .line 31
    .line 32
    move-result v5

    .line 33
    add-int/2addr v5, v1

    .line 34
    const/16 v6, 0x8

    .line 35
    .line 36
    invoke-direct {p0, v6}, Lcom/dsh/mobile/MediaPlayerActivity;->dp(I)I

    .line 37
    .line 38
    .line 39
    move-result v7

    .line 40
    iget v8, p1, Lhf1;->b:I

    .line 41
    .line 42
    add-int/2addr v7, v8

    .line 43
    invoke-direct {p0, v4}, Lcom/dsh/mobile/MediaPlayerActivity;->dp(I)I

    .line 44
    .line 45
    .line 46
    move-result v8

    .line 47
    add-int/2addr v8, v0

    .line 48
    invoke-direct {p0, v6}, Lcom/dsh/mobile/MediaPlayerActivity;->dp(I)I

    .line 49
    .line 50
    .line 51
    move-result v6

    .line 52
    invoke-virtual {v2, v5, v7, v8, v6}, Landroid/view/View;->setPadding(IIII)V

    .line 53
    .line 54
    .line 55
    iget-object v2, p0, Lcom/dsh/mobile/MediaPlayerActivity;->bottomBar:Landroid/widget/LinearLayout;

    .line 56
    .line 57
    if-eqz v2, :cond_1

    .line 58
    .line 59
    invoke-direct {p0, v4}, Lcom/dsh/mobile/MediaPlayerActivity;->dp(I)I

    .line 60
    .line 61
    .line 62
    move-result v3

    .line 63
    add-int/2addr v3, v1

    .line 64
    invoke-direct {p0, v4}, Lcom/dsh/mobile/MediaPlayerActivity;->dp(I)I

    .line 65
    .line 66
    .line 67
    move-result v5

    .line 68
    add-int/2addr v5, v0

    .line 69
    invoke-direct {p0, v4}, Lcom/dsh/mobile/MediaPlayerActivity;->dp(I)I

    .line 70
    .line 71
    .line 72
    move-result v6

    .line 73
    iget p1, p1, Lhf1;->d:I

    .line 74
    .line 75
    add-int/2addr v6, p1

    .line 76
    const/4 p1, 0x0

    .line 77
    invoke-virtual {v2, v3, p1, v5, v6}, Landroid/view/View;->setPadding(IIII)V

    .line 78
    .line 79
    .line 80
    iget-object v2, p0, Lcom/dsh/mobile/MediaPlayerActivity;->captionView:Landroid/widget/TextView;

    .line 81
    .line 82
    if-eqz v2, :cond_0

    .line 83
    .line 84
    invoke-direct {p0, v4}, Lcom/dsh/mobile/MediaPlayerActivity;->dp(I)I

    .line 85
    .line 86
    .line 87
    move-result v3

    .line 88
    add-int/2addr v3, v1

    .line 89
    invoke-direct {p0, v4}, Lcom/dsh/mobile/MediaPlayerActivity;->dp(I)I

    .line 90
    .line 91
    .line 92
    move-result p0

    .line 93
    add-int/2addr p0, v0

    .line 94
    invoke-virtual {v2, v3, p1, p0, p1}, Landroid/widget/TextView;->setPadding(IIII)V

    .line 95
    .line 96
    .line 97
    :cond_0
    return-object p2

    .line 98
    :cond_1
    const-string p0, "bottomBar"

    .line 99
    .line 100
    invoke-static {p0}, Lag1;->j(Ljava/lang/String;)V

    .line 101
    .line 102
    .line 103
    throw v3

    .line 104
    :cond_2
    const-string p0, "topBar"

    .line 105
    .line 106
    invoke-static {p0}, Lag1;->j(Ljava/lang/String;)V

    .line 107
    .line 108
    .line 109
    throw v3
.end method

.method private final applySpeed(Landroid/media/MediaPlayer;)V
    .locals 1

    .line 1
    :try_start_0
    new-instance v0, Landroid/media/PlaybackParams;

    .line 2
    .line 3
    invoke-direct {v0}, Landroid/media/PlaybackParams;-><init>()V

    .line 4
    .line 5
    .line 6
    iget p0, p0, Lcom/dsh/mobile/MediaPlayerActivity;->speed:F

    .line 7
    .line 8
    invoke-virtual {v0, p0}, Landroid/media/PlaybackParams;->setSpeed(F)Landroid/media/PlaybackParams;

    .line 9
    .line 10
    .line 11
    move-result-object p0

    .line 12
    const/high16 v0, 0x3f800000    # 1.0f

    .line 13
    .line 14
    invoke-virtual {p0, v0}, Landroid/media/PlaybackParams;->setPitch(F)Landroid/media/PlaybackParams;

    .line 15
    .line 16
    .line 17
    move-result-object p0

    .line 18
    invoke-virtual {p1, p0}, Landroid/media/MediaPlayer;->setPlaybackParams(Landroid/media/PlaybackParams;)V
    :try_end_0
    .catch Ljava/lang/Exception; {:try_start_0 .. :try_end_0} :catch_0

    .line 19
    .line 20
    .line 21
    return-void

    .line 22
    :catch_0
    move-exception p0

    .line 23
    const-string p1, "MediaPlayerActivity"

    .line 24
    .line 25
    const-string v0, "speed change rejected"

    .line 26
    .line 27
    invoke-static {p1, v0, p0}, Landroid/util/Log;->w(Ljava/lang/String;Ljava/lang/String;Ljava/lang/Throwable;)I

    .line 28
    .line 29
    .line 30
    return-void
.end method

.method private final applySpeedSelection()V
    .locals 4

    .line 1
    iget-object v0, p0, Lcom/dsh/mobile/MediaPlayerActivity;->speedLabels:Ljava/util/List;

    .line 2
    .line 3
    invoke-interface {v0}, Ljava/lang/Iterable;->iterator()Ljava/util/Iterator;

    .line 4
    .line 5
    .line 6
    move-result-object v0

    .line 7
    :goto_0
    invoke-interface {v0}, Ljava/util/Iterator;->hasNext()Z

    .line 8
    .line 9
    .line 10
    move-result v1

    .line 11
    if-eqz v1, :cond_3

    .line 12
    .line 13
    invoke-interface {v0}, Ljava/util/Iterator;->next()Ljava/lang/Object;

    .line 14
    .line 15
    .line 16
    move-result-object v1

    .line 17
    check-cast v1, Li12;

    .line 18
    .line 19
    iget-object v2, v1, Li12;->W:Ljava/lang/Object;

    .line 20
    .line 21
    check-cast v2, Ljava/lang/Number;

    .line 22
    .line 23
    invoke-virtual {v2}, Ljava/lang/Number;->floatValue()F

    .line 24
    .line 25
    .line 26
    move-result v2

    .line 27
    iget-object v1, v1, Li12;->X:Ljava/lang/Object;

    .line 28
    .line 29
    check-cast v1, Landroid/widget/TextView;

    .line 30
    .line 31
    iget v3, p0, Lcom/dsh/mobile/MediaPlayerActivity;->speed:F

    .line 32
    .line 33
    cmpg-float v2, v2, v3

    .line 34
    .line 35
    if-nez v2, :cond_0

    .line 36
    .line 37
    const/4 v2, 0x1

    .line 38
    goto :goto_1

    .line 39
    :cond_0
    const/4 v2, 0x0

    .line 40
    :goto_1
    if-eqz v2, :cond_1

    .line 41
    .line 42
    iget v3, p0, Lcom/dsh/mobile/MediaPlayerActivity;->accent:I

    .line 43
    .line 44
    goto :goto_2

    .line 45
    :cond_1
    sget v3, Lcom/dsh/mobile/MediaPlayerActivity;->TEXT_SECONDARY:I

    .line 46
    .line 47
    :goto_2
    invoke-virtual {v1, v3}, Landroid/widget/TextView;->setTextColor(I)V

    .line 48
    .line 49
    .line 50
    if-eqz v2, :cond_2

    .line 51
    .line 52
    iget v2, p0, Lcom/dsh/mobile/MediaPlayerActivity;->accent:I

    .line 53
    .line 54
    const v3, 0xffffff

    .line 55
    .line 56
    .line 57
    and-int/2addr v2, v3

    .line 58
    const/high16 v3, 0x40000000    # 2.0f

    .line 59
    .line 60
    or-int/2addr v2, v3

    .line 61
    goto :goto_3

    .line 62
    :cond_2
    const v2, 0x1affffff

    .line 63
    .line 64
    .line 65
    :goto_3
    const/16 v3, 0x3e7

    .line 66
    .line 67
    invoke-direct {p0, v3}, Lcom/dsh/mobile/MediaPlayerActivity;->dp(I)I

    .line 68
    .line 69
    .line 70
    move-result v3

    .line 71
    invoke-direct {p0, v2, v3}, Lcom/dsh/mobile/MediaPlayerActivity;->pillBackground(II)Landroid/graphics/drawable/GradientDrawable;

    .line 72
    .line 73
    .line 74
    move-result-object v2

    .line 75
    invoke-virtual {v1, v2}, Landroid/view/View;->setBackground(Landroid/graphics/drawable/Drawable;)V

    .line 76
    .line 77
    .line 78
    goto :goto_0

    .line 79
    :cond_3
    return-void
.end method

.method private final applyWindowStyle()V
    .locals 4

    .line 1
    invoke-virtual {p0}, Landroid/app/Activity;->getWindow()Landroid/view/Window;

    .line 2
    .line 3
    .line 4
    move-result-object v0

    .line 5
    const/4 v1, 0x0

    .line 6
    invoke-static {v0, v1}, Lsz3;->b(Landroid/view/Window;Z)V

    .line 7
    .line 8
    .line 9
    invoke-virtual {p0}, Landroid/app/Activity;->getWindow()Landroid/view/Window;

    .line 10
    .line 11
    .line 12
    move-result-object v0

    .line 13
    invoke-virtual {v0, v1}, Landroid/view/Window;->setStatusBarColor(I)V

    .line 14
    .line 15
    .line 16
    invoke-virtual {p0}, Landroid/app/Activity;->getWindow()Landroid/view/Window;

    .line 17
    .line 18
    .line 19
    move-result-object v0

    .line 20
    invoke-virtual {v0, v1}, Landroid/view/Window;->setNavigationBarColor(I)V

    .line 21
    .line 22
    .line 23
    invoke-virtual {p0}, Landroid/app/Activity;->getWindow()Landroid/view/Window;

    .line 24
    .line 25
    .line 26
    move-result-object v0

    .line 27
    invoke-virtual {p0}, Landroid/app/Activity;->getWindow()Landroid/view/Window;

    .line 28
    .line 29
    .line 30
    move-result-object p0

    .line 31
    invoke-virtual {p0}, Landroid/view/Window;->getDecorView()Landroid/view/View;

    .line 32
    .line 33
    .line 34
    move-result-object p0

    .line 35
    new-instance v2, Lnu0;

    .line 36
    .line 37
    invoke-direct {v2, p0}, Lnu0;-><init>(Landroid/view/View;)V

    .line 38
    .line 39
    .line 40
    sget p0, Landroid/os/Build$VERSION;->SDK_INT:I

    .line 41
    .line 42
    const/16 v3, 0x23

    .line 43
    .line 44
    if-lt p0, v3, :cond_0

    .line 45
    .line 46
    new-instance p0, Llb3;

    .line 47
    .line 48
    invoke-direct {p0, v0, v2}, Lkb3;-><init>(Landroid/view/Window;Lnu0;)V

    .line 49
    .line 50
    .line 51
    goto :goto_0

    .line 52
    :cond_0
    const/16 v3, 0x1e

    .line 53
    .line 54
    if-lt p0, v3, :cond_1

    .line 55
    .line 56
    new-instance p0, Lkb3;

    .line 57
    .line 58
    invoke-direct {p0, v0, v2}, Lkb3;-><init>(Landroid/view/Window;Lnu0;)V

    .line 59
    .line 60
    .line 61
    goto :goto_0

    .line 62
    :cond_1
    const/16 v3, 0x1a

    .line 63
    .line 64
    if-lt p0, v3, :cond_2

    .line 65
    .line 66
    new-instance p0, Ljb3;

    .line 67
    .line 68
    invoke-direct {p0, v0, v2}, Lib3;-><init>(Landroid/view/Window;Lnu0;)V

    .line 69
    .line 70
    .line 71
    goto :goto_0

    .line 72
    :cond_2
    new-instance p0, Lib3;

    .line 73
    .line 74
    invoke-direct {p0, v0, v2}, Lib3;-><init>(Landroid/view/Window;Lnu0;)V

    .line 75
    .line 76
    .line 77
    :goto_0
    invoke-virtual {p0, v1}, Lyz3;->d(Z)V

    .line 78
    .line 79
    .line 80
    invoke-virtual {p0, v1}, Lyz3;->c(Z)V

    .line 81
    .line 82
    .line 83
    return-void
.end method

.method private final attachDisplayIfReady()V
    .locals 2

    .line 1
    iget-boolean v0, p0, Lcom/dsh/mobile/MediaPlayerActivity;->isVideo:Z

    .line 2
    .line 3
    if-eqz v0, :cond_1

    .line 4
    .line 5
    iget-boolean v0, p0, Lcom/dsh/mobile/MediaPlayerActivity;->prepared:Z

    .line 6
    .line 7
    if-eqz v0, :cond_1

    .line 8
    .line 9
    iget-boolean v0, p0, Lcom/dsh/mobile/MediaPlayerActivity;->surfaceReady:Z

    .line 10
    .line 11
    if-eqz v0, :cond_1

    .line 12
    .line 13
    :try_start_0
    iget-object v0, p0, Lcom/dsh/mobile/MediaPlayerActivity;->player:Landroid/media/MediaPlayer;

    .line 14
    .line 15
    if-eqz v0, :cond_1

    .line 16
    .line 17
    iget-object p0, p0, Lcom/dsh/mobile/MediaPlayerActivity;->surfaceView:Landroid/view/SurfaceView;

    .line 18
    .line 19
    if-eqz p0, :cond_0

    .line 20
    .line 21
    invoke-virtual {p0}, Landroid/view/SurfaceView;->getHolder()Landroid/view/SurfaceHolder;

    .line 22
    .line 23
    .line 24
    move-result-object p0

    .line 25
    invoke-virtual {v0, p0}, Landroid/media/MediaPlayer;->setDisplay(Landroid/view/SurfaceHolder;)V

    .line 26
    .line 27
    .line 28
    return-void

    .line 29
    :cond_0
    const-string p0, "surfaceView"

    .line 30
    .line 31
    invoke-static {p0}, Lag1;->j(Ljava/lang/String;)V

    .line 32
    .line 33
    .line 34
    const/4 p0, 0x0

    .line 35
    throw p0
    :try_end_0
    .catch Ljava/lang/Exception; {:try_start_0 .. :try_end_0} :catch_0

    .line 36
    :catch_0
    move-exception p0

    .line 37
    const-string v0, "MediaPlayerActivity"

    .line 38
    .line 39
    const-string v1, "surface attach failed"

    .line 40
    .line 41
    invoke-static {v0, v1, p0}, Landroid/util/Log;->w(Ljava/lang/String;Ljava/lang/String;Ljava/lang/Throwable;)I

    .line 42
    .line 43
    .line 44
    :cond_1
    return-void
.end method

.method private final audioAttributes()Landroid/media/AudioAttributes;
    .locals 2

    .line 1
    iget-object v0, p0, Lcom/dsh/mobile/MediaPlayerActivity;->cachedAudioAttributes:Landroid/media/AudioAttributes;

    .line 2
    .line 3
    if-eqz v0, :cond_0

    .line 4
    .line 5
    return-object v0

    .line 6
    :cond_0
    new-instance v0, Landroid/media/AudioAttributes$Builder;

    .line 7
    .line 8
    invoke-direct {v0}, Landroid/media/AudioAttributes$Builder;-><init>()V

    .line 9
    .line 10
    .line 11
    const/4 v1, 0x1

    .line 12
    invoke-virtual {v0, v1}, Landroid/media/AudioAttributes$Builder;->setUsage(I)Landroid/media/AudioAttributes$Builder;

    .line 13
    .line 14
    .line 15
    move-result-object v0

    .line 16
    iget-boolean v1, p0, Lcom/dsh/mobile/MediaPlayerActivity;->isVideo:Z

    .line 17
    .line 18
    if-eqz v1, :cond_1

    .line 19
    .line 20
    const/4 v1, 0x3

    .line 21
    goto :goto_0

    .line 22
    :cond_1
    const/4 v1, 0x2

    .line 23
    :goto_0
    invoke-virtual {v0, v1}, Landroid/media/AudioAttributes$Builder;->setContentType(I)Landroid/media/AudioAttributes$Builder;

    .line 24
    .line 25
    .line 26
    move-result-object v0

    .line 27
    invoke-virtual {v0}, Landroid/media/AudioAttributes$Builder;->build()Landroid/media/AudioAttributes;

    .line 28
    .line 29
    .line 30
    move-result-object v0

    .line 31
    iput-object v0, p0, Lcom/dsh/mobile/MediaPlayerActivity;->cachedAudioAttributes:Landroid/media/AudioAttributes;

    .line 32
    .line 33
    invoke-virtual {v0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 34
    .line 35
    .line 36
    return-object v0
.end method

.method private final beginScrub()V
    .locals 3

    .line 1
    const/4 v0, 0x1

    .line 2
    iput-boolean v0, p0, Lcom/dsh/mobile/MediaPlayerActivity;->scrubbing:Z

    .line 3
    .line 4
    invoke-direct {p0}, Lcom/dsh/mobile/MediaPlayerActivity;->stopTicker()V

    .line 5
    .line 6
    .line 7
    invoke-direct {p0}, Lcom/dsh/mobile/MediaPlayerActivity;->cancelAutoHide()V

    .line 8
    .line 9
    .line 10
    iget-object v0, p0, Lcom/dsh/mobile/MediaPlayerActivity;->hintView:Landroid/widget/TextView;

    .line 11
    .line 12
    const/4 v1, 0x0

    .line 13
    if-eqz v0, :cond_1

    .line 14
    .line 15
    const/4 v2, 0x0

    .line 16
    invoke-virtual {v0, v2}, Landroid/view/View;->setVisibility(I)V

    .line 17
    .line 18
    .line 19
    iget-object v0, p0, Lcom/dsh/mobile/MediaPlayerActivity;->timeline:Lcom/dsh/mobile/MediaPlayerActivity$TimelineBar;

    .line 20
    .line 21
    if-eqz v0, :cond_0

    .line 22
    .line 23
    invoke-virtual {v0}, Lcom/dsh/mobile/MediaPlayerActivity$TimelineBar;->getFraction()F

    .line 24
    .line 25
    .line 26
    move-result v0

    .line 27
    invoke-direct {p0, v0}, Lcom/dsh/mobile/MediaPlayerActivity;->updateScrubUi(F)V

    .line 28
    .line 29
    .line 30
    return-void

    .line 31
    :cond_0
    const-string p0, "timeline"

    .line 32
    .line 33
    invoke-static {p0}, Lag1;->j(Ljava/lang/String;)V

    .line 34
    .line 35
    .line 36
    throw v1

    .line 37
    :cond_1
    const-string p0, "hintView"

    .line 38
    .line 39
    invoke-static {p0}, Lag1;->j(Ljava/lang/String;)V

    .line 40
    .line 41
    .line 42
    throw v1
.end method

.method private final buildBottomBar()V
    .locals 11

    .line 1
    const-string v0, "00:00"

    .line 2
    .line 3
    invoke-direct {p0, v0}, Lcom/dsh/mobile/MediaPlayerActivity;->timeLabel(Ljava/lang/String;)Landroid/widget/TextView;

    .line 4
    .line 5
    .line 6
    move-result-object v0

    .line 7
    iput-object v0, p0, Lcom/dsh/mobile/MediaPlayerActivity;->timeNow:Landroid/widget/TextView;

    .line 8
    .line 9
    const-string v0, "--:--"

    .line 10
    .line 11
    invoke-direct {p0, v0}, Lcom/dsh/mobile/MediaPlayerActivity;->timeLabel(Ljava/lang/String;)Landroid/widget/TextView;

    .line 12
    .line 13
    .line 14
    move-result-object v0

    .line 15
    iput-object v0, p0, Lcom/dsh/mobile/MediaPlayerActivity;->timeTotal:Landroid/widget/TextView;

    .line 16
    .line 17
    new-instance v0, Lcom/dsh/mobile/MediaPlayerActivity$TimelineBar;

    .line 18
    .line 19
    invoke-direct {v0, p0, p0}, Lcom/dsh/mobile/MediaPlayerActivity$TimelineBar;-><init>(Lcom/dsh/mobile/MediaPlayerActivity;Landroid/content/Context;)V

    .line 20
    .line 21
    .line 22
    new-instance v1, Lia;

    .line 23
    .line 24
    const/16 v2, 0x1a

    .line 25
    .line 26
    invoke-direct {v1, p0, v2}, Lia;-><init>(Ljava/lang/Object;B)V

    .line 27
    .line 28
    .line 29
    invoke-virtual {v0, v1}, Lcom/dsh/mobile/MediaPlayerActivity$TimelineBar;->setOnScrubStart(Lsy0;)V

    .line 30
    .line 31
    .line 32
    new-instance v1, Lbq1;

    .line 33
    .line 34
    const/4 v2, 0x0

    .line 35
    invoke-direct {v1, p0, v2}, Lbq1;-><init>(Lcom/dsh/mobile/MediaPlayerActivity;B)V

    .line 36
    .line 37
    .line 38
    invoke-virtual {v0, v1}, Lcom/dsh/mobile/MediaPlayerActivity$TimelineBar;->setOnScrub(Lkotlin/jvm/functions/Function1;)V

    .line 39
    .line 40
    .line 41
    new-instance v1, Lbq1;

    .line 42
    .line 43
    const/4 v3, 0x1

    .line 44
    invoke-direct {v1, p0, v3}, Lbq1;-><init>(Lcom/dsh/mobile/MediaPlayerActivity;B)V

    .line 45
    .line 46
    .line 47
    invoke-virtual {v0, v1}, Lcom/dsh/mobile/MediaPlayerActivity$TimelineBar;->setOnScrubEnd(Lkotlin/jvm/functions/Function1;)V

    .line 48
    .line 49
    .line 50
    iput-object v0, p0, Lcom/dsh/mobile/MediaPlayerActivity;->timeline:Lcom/dsh/mobile/MediaPlayerActivity$TimelineBar;

    .line 51
    .line 52
    new-instance v0, Landroid/widget/LinearLayout;

    .line 53
    .line 54
    invoke-direct {v0, p0}, Landroid/widget/LinearLayout;-><init>(Landroid/content/Context;)V

    .line 55
    .line 56
    .line 57
    invoke-virtual {v0, v2}, Landroid/widget/LinearLayout;->setOrientation(I)V

    .line 58
    .line 59
    .line 60
    const/16 v1, 0x10

    .line 61
    .line 62
    invoke-virtual {v0, v1}, Landroid/widget/LinearLayout;->setGravity(I)V

    .line 63
    .line 64
    .line 65
    iget-object v1, p0, Lcom/dsh/mobile/MediaPlayerActivity;->timeNow:Landroid/widget/TextView;

    .line 66
    .line 67
    const/4 v4, 0x0

    .line 68
    if-eqz v1, :cond_6

    .line 69
    .line 70
    new-instance v5, Landroid/widget/LinearLayout$LayoutParams;

    .line 71
    .line 72
    const/4 v6, -0x2

    .line 73
    invoke-direct {v5, v6, v6}, Landroid/widget/LinearLayout$LayoutParams;-><init>(II)V

    .line 74
    .line 75
    .line 76
    invoke-virtual {v0, v1, v5}, Landroid/view/ViewGroup;->addView(Landroid/view/View;Landroid/view/ViewGroup$LayoutParams;)V

    .line 77
    .line 78
    .line 79
    iget-object v1, p0, Lcom/dsh/mobile/MediaPlayerActivity;->timeline:Lcom/dsh/mobile/MediaPlayerActivity$TimelineBar;

    .line 80
    .line 81
    if-eqz v1, :cond_5

    .line 82
    .line 83
    new-instance v5, Landroid/widget/LinearLayout$LayoutParams;

    .line 84
    .line 85
    const/16 v7, 0x1e

    .line 86
    .line 87
    invoke-direct {p0, v7}, Lcom/dsh/mobile/MediaPlayerActivity;->dp(I)I

    .line 88
    .line 89
    .line 90
    move-result v7

    .line 91
    const/high16 v8, 0x3f800000    # 1.0f

    .line 92
    .line 93
    invoke-direct {v5, v2, v7, v8}, Landroid/widget/LinearLayout$LayoutParams;-><init>(IIF)V

    .line 94
    .line 95
    .line 96
    const/16 v7, 0xa

    .line 97
    .line 98
    invoke-direct {p0, v7}, Lcom/dsh/mobile/MediaPlayerActivity;->dp(I)I

    .line 99
    .line 100
    .line 101
    move-result v8

    .line 102
    invoke-virtual {v5, v8}, Landroid/view/ViewGroup$MarginLayoutParams;->setMarginStart(I)V

    .line 103
    .line 104
    .line 105
    invoke-direct {p0, v7}, Lcom/dsh/mobile/MediaPlayerActivity;->dp(I)I

    .line 106
    .line 107
    .line 108
    move-result v7

    .line 109
    invoke-virtual {v5, v7}, Landroid/view/ViewGroup$MarginLayoutParams;->setMarginEnd(I)V

    .line 110
    .line 111
    .line 112
    invoke-virtual {v0, v1, v5}, Landroid/view/ViewGroup;->addView(Landroid/view/View;Landroid/view/ViewGroup$LayoutParams;)V

    .line 113
    .line 114
    .line 115
    iget-object v1, p0, Lcom/dsh/mobile/MediaPlayerActivity;->timeTotal:Landroid/widget/TextView;

    .line 116
    .line 117
    if-eqz v1, :cond_4

    .line 118
    .line 119
    new-instance v5, Landroid/widget/LinearLayout$LayoutParams;

    .line 120
    .line 121
    invoke-direct {v5, v6, v6}, Landroid/widget/LinearLayout$LayoutParams;-><init>(II)V

    .line 122
    .line 123
    .line 124
    invoke-virtual {v0, v1, v5}, Landroid/view/ViewGroup;->addView(Landroid/view/View;Landroid/view/ViewGroup$LayoutParams;)V

    .line 125
    .line 126
    .line 127
    new-instance v1, Landroid/widget/TextView;

    .line 128
    .line 129
    invoke-direct {v1, p0}, Landroid/widget/TextView;-><init>(Landroid/content/Context;)V

    .line 130
    .line 131
    .line 132
    sget v5, Lcom/dsh/mobile/MediaPlayerActivity;->TEXT_PRIMARY:I

    .line 133
    .line 134
    invoke-virtual {v1, v5}, Landroid/widget/TextView;->setTextColor(I)V

    .line 135
    .line 136
    .line 137
    const/high16 v5, 0x41400000    # 12.0f

    .line 138
    .line 139
    invoke-virtual {v1, v5}, Landroid/widget/TextView;->setTextSize(F)V

    .line 140
    .line 141
    .line 142
    sget-object v5, Landroid/graphics/Typeface;->MONOSPACE:Landroid/graphics/Typeface;

    .line 143
    .line 144
    invoke-virtual {v1, v5}, Landroid/widget/TextView;->setTypeface(Landroid/graphics/Typeface;)V

    .line 145
    .line 146
    .line 147
    const/16 v5, 0x8

    .line 148
    .line 149
    invoke-direct {p0, v5}, Lcom/dsh/mobile/MediaPlayerActivity;->dp(I)I

    .line 150
    .line 151
    .line 152
    move-result v7

    .line 153
    const/4 v8, 0x3

    .line 154
    invoke-direct {p0, v8}, Lcom/dsh/mobile/MediaPlayerActivity;->dp(I)I

    .line 155
    .line 156
    .line 157
    move-result v9

    .line 158
    invoke-direct {p0, v5}, Lcom/dsh/mobile/MediaPlayerActivity;->dp(I)I

    .line 159
    .line 160
    .line 161
    move-result v10

    .line 162
    invoke-direct {p0, v8}, Lcom/dsh/mobile/MediaPlayerActivity;->dp(I)I

    .line 163
    .line 164
    .line 165
    move-result v8

    .line 166
    invoke-virtual {v1, v7, v9, v10, v8}, Landroid/widget/TextView;->setPadding(IIII)V

    .line 167
    .line 168
    .line 169
    const/high16 v7, -0x34000000    # -3.3554432E7f

    .line 170
    .line 171
    const/4 v8, 0x6

    .line 172
    invoke-direct {p0, v8}, Lcom/dsh/mobile/MediaPlayerActivity;->dp(I)I

    .line 173
    .line 174
    .line 175
    move-result v9

    .line 176
    invoke-direct {p0, v7, v9}, Lcom/dsh/mobile/MediaPlayerActivity;->pillBackground(II)Landroid/graphics/drawable/GradientDrawable;

    .line 177
    .line 178
    .line 179
    move-result-object v7

    .line 180
    invoke-virtual {v1, v7}, Landroid/view/View;->setBackground(Landroid/graphics/drawable/Drawable;)V

    .line 181
    .line 182
    .line 183
    invoke-virtual {v1, v5}, Landroid/view/View;->setVisibility(I)V

    .line 184
    .line 185
    .line 186
    iput-object v1, p0, Lcom/dsh/mobile/MediaPlayerActivity;->hintView:Landroid/widget/TextView;

    .line 187
    .line 188
    new-instance v1, Landroid/widget/FrameLayout;

    .line 189
    .line 190
    invoke-direct {v1, p0}, Landroid/widget/FrameLayout;-><init>(Landroid/content/Context;)V

    .line 191
    .line 192
    .line 193
    iget-object v7, p0, Lcom/dsh/mobile/MediaPlayerActivity;->hintView:Landroid/widget/TextView;

    .line 194
    .line 195
    if-eqz v7, :cond_3

    .line 196
    .line 197
    new-instance v9, Landroid/widget/FrameLayout$LayoutParams;

    .line 198
    .line 199
    invoke-direct {v9, v6, v6}, Landroid/widget/FrameLayout$LayoutParams;-><init>(II)V

    .line 200
    .line 201
    .line 202
    invoke-virtual {v1, v7, v9}, Landroid/view/ViewGroup;->addView(Landroid/view/View;Landroid/view/ViewGroup$LayoutParams;)V

    .line 203
    .line 204
    .line 205
    iput-object v1, p0, Lcom/dsh/mobile/MediaPlayerActivity;->hintRow:Landroid/widget/FrameLayout;

    .line 206
    .line 207
    invoke-direct {p0}, Lcom/dsh/mobile/MediaPlayerActivity;->buildSpeedLabels()Ljava/util/List;

    .line 208
    .line 209
    .line 210
    move-result-object v1

    .line 211
    iput-object v1, p0, Lcom/dsh/mobile/MediaPlayerActivity;->speedLabels:Ljava/util/List;

    .line 212
    .line 213
    new-instance v1, Landroid/widget/LinearLayout;

    .line 214
    .line 215
    invoke-direct {v1, p0}, Landroid/widget/LinearLayout;-><init>(Landroid/content/Context;)V

    .line 216
    .line 217
    .line 218
    invoke-virtual {v1, v2}, Landroid/widget/LinearLayout;->setOrientation(I)V

    .line 219
    .line 220
    .line 221
    iget-object v2, p0, Lcom/dsh/mobile/MediaPlayerActivity;->speedLabels:Ljava/util/List;

    .line 222
    .line 223
    invoke-interface {v2}, Ljava/lang/Iterable;->iterator()Ljava/util/Iterator;

    .line 224
    .line 225
    .line 226
    move-result-object v2

    .line 227
    :goto_0
    invoke-interface {v2}, Ljava/util/Iterator;->hasNext()Z

    .line 228
    .line 229
    .line 230
    move-result v7

    .line 231
    if-eqz v7, :cond_0

    .line 232
    .line 233
    invoke-interface {v2}, Ljava/util/Iterator;->next()Ljava/lang/Object;

    .line 234
    .line 235
    .line 236
    move-result-object v7

    .line 237
    check-cast v7, Li12;

    .line 238
    .line 239
    iget-object v7, v7, Li12;->X:Ljava/lang/Object;

    .line 240
    .line 241
    check-cast v7, Landroid/widget/TextView;

    .line 242
    .line 243
    new-instance v9, Landroid/widget/LinearLayout$LayoutParams;

    .line 244
    .line 245
    invoke-direct {v9, v6, v6}, Landroid/widget/LinearLayout$LayoutParams;-><init>(II)V

    .line 246
    .line 247
    .line 248
    invoke-direct {p0, v5}, Lcom/dsh/mobile/MediaPlayerActivity;->dp(I)I

    .line 249
    .line 250
    .line 251
    move-result v10

    .line 252
    invoke-virtual {v9, v10}, Landroid/view/ViewGroup$MarginLayoutParams;->setMarginEnd(I)V

    .line 253
    .line 254
    .line 255
    invoke-virtual {v1, v7, v9}, Landroid/view/ViewGroup;->addView(Landroid/view/View;Landroid/view/ViewGroup$LayoutParams;)V

    .line 256
    .line 257
    .line 258
    goto :goto_0

    .line 259
    :cond_0
    invoke-direct {p0}, Lcom/dsh/mobile/MediaPlayerActivity;->applySpeedSelection()V

    .line 260
    .line 261
    .line 262
    new-instance v2, Landroid/widget/LinearLayout;

    .line 263
    .line 264
    invoke-direct {v2, p0}, Landroid/widget/LinearLayout;-><init>(Landroid/content/Context;)V

    .line 265
    .line 266
    .line 267
    invoke-virtual {v2, v3}, Landroid/widget/LinearLayout;->setOrientation(I)V

    .line 268
    .line 269
    .line 270
    iget-object v3, p0, Lcom/dsh/mobile/MediaPlayerActivity;->hintRow:Landroid/widget/FrameLayout;

    .line 271
    .line 272
    if-eqz v3, :cond_2

    .line 273
    .line 274
    new-instance v5, Landroid/widget/LinearLayout$LayoutParams;

    .line 275
    .line 276
    const/16 v7, 0x18

    .line 277
    .line 278
    invoke-direct {p0, v7}, Lcom/dsh/mobile/MediaPlayerActivity;->dp(I)I

    .line 279
    .line 280
    .line 281
    move-result v7

    .line 282
    const/4 v9, -0x1

    .line 283
    invoke-direct {v5, v9, v7}, Landroid/widget/LinearLayout$LayoutParams;-><init>(II)V

    .line 284
    .line 285
    .line 286
    invoke-virtual {v2, v3, v5}, Landroid/view/ViewGroup;->addView(Landroid/view/View;Landroid/view/ViewGroup$LayoutParams;)V

    .line 287
    .line 288
    .line 289
    new-instance v3, Landroid/widget/LinearLayout$LayoutParams;

    .line 290
    .line 291
    invoke-direct {v3, v9, v6}, Landroid/widget/LinearLayout$LayoutParams;-><init>(II)V

    .line 292
    .line 293
    .line 294
    invoke-virtual {v2, v0, v3}, Landroid/view/ViewGroup;->addView(Landroid/view/View;Landroid/view/ViewGroup$LayoutParams;)V

    .line 295
    .line 296
    .line 297
    new-instance v0, Landroid/widget/LinearLayout$LayoutParams;

    .line 298
    .line 299
    invoke-direct {v0, v6, v6}, Landroid/widget/LinearLayout$LayoutParams;-><init>(II)V

    .line 300
    .line 301
    .line 302
    invoke-direct {p0, v8}, Lcom/dsh/mobile/MediaPlayerActivity;->dp(I)I

    .line 303
    .line 304
    .line 305
    move-result v3

    .line 306
    iput v3, v0, Landroid/widget/LinearLayout$LayoutParams;->topMargin:I

    .line 307
    .line 308
    invoke-virtual {v2, v1, v0}, Landroid/view/ViewGroup;->addView(Landroid/view/View;Landroid/view/ViewGroup$LayoutParams;)V

    .line 309
    .line 310
    .line 311
    iput-object v2, p0, Lcom/dsh/mobile/MediaPlayerActivity;->bottomBar:Landroid/widget/LinearLayout;

    .line 312
    .line 313
    iget-object p0, p0, Lcom/dsh/mobile/MediaPlayerActivity;->controls:Landroid/widget/FrameLayout;

    .line 314
    .line 315
    if-eqz p0, :cond_1

    .line 316
    .line 317
    new-instance v0, Landroid/widget/FrameLayout$LayoutParams;

    .line 318
    .line 319
    const/16 v1, 0x50

    .line 320
    .line 321
    invoke-direct {v0, v9, v6, v1}, Landroid/widget/FrameLayout$LayoutParams;-><init>(III)V

    .line 322
    .line 323
    .line 324
    invoke-virtual {p0, v2, v0}, Landroid/view/ViewGroup;->addView(Landroid/view/View;Landroid/view/ViewGroup$LayoutParams;)V

    .line 325
    .line 326
    .line 327
    return-void

    .line 328
    :cond_1
    const-string p0, "controls"

    .line 329
    .line 330
    invoke-static {p0}, Lag1;->j(Ljava/lang/String;)V

    .line 331
    .line 332
    .line 333
    throw v4

    .line 334
    :cond_2
    const-string p0, "hintRow"

    .line 335
    .line 336
    invoke-static {p0}, Lag1;->j(Ljava/lang/String;)V

    .line 337
    .line 338
    .line 339
    throw v4

    .line 340
    :cond_3
    const-string p0, "hintView"

    .line 341
    .line 342
    invoke-static {p0}, Lag1;->j(Ljava/lang/String;)V

    .line 343
    .line 344
    .line 345
    throw v4

    .line 346
    :cond_4
    const-string p0, "timeTotal"

    .line 347
    .line 348
    invoke-static {p0}, Lag1;->j(Ljava/lang/String;)V

    .line 349
    .line 350
    .line 351
    throw v4

    .line 352
    :cond_5
    const-string p0, "timeline"

    .line 353
    .line 354
    invoke-static {p0}, Lag1;->j(Ljava/lang/String;)V

    .line 355
    .line 356
    .line 357
    throw v4

    .line 358
    :cond_6
    const-string p0, "timeNow"

    .line 359
    .line 360
    invoke-static {p0}, Lag1;->j(Ljava/lang/String;)V

    .line 361
    .line 362
    .line 363
    throw v4
.end method

.method private static final buildBottomBar$lambda$0$0(Lcom/dsh/mobile/MediaPlayerActivity;)Ln13;
    .locals 0

    .line 1
    invoke-direct {p0}, Lcom/dsh/mobile/MediaPlayerActivity;->beginScrub()V

    .line 2
    .line 3
    .line 4
    sget-object p0, Ln13;->a:Ln13;

    .line 5
    .line 6
    return-object p0
.end method

.method private static final buildBottomBar$lambda$0$1(Lcom/dsh/mobile/MediaPlayerActivity;F)Ln13;
    .locals 0

    .line 1
    invoke-direct {p0, p1}, Lcom/dsh/mobile/MediaPlayerActivity;->updateScrubUi(F)V

    .line 2
    .line 3
    .line 4
    sget-object p0, Ln13;->a:Ln13;

    .line 5
    .line 6
    return-object p0
.end method

.method private static final buildBottomBar$lambda$0$2(Lcom/dsh/mobile/MediaPlayerActivity;F)Ln13;
    .locals 0

    .line 1
    invoke-direct {p0, p1}, Lcom/dsh/mobile/MediaPlayerActivity;->endScrub(F)V

    .line 2
    .line 3
    .line 4
    sget-object p0, Ln13;->a:Ln13;

    .line 5
    .line 6
    return-object p0
.end method

.method private final buildCaptionLayer()V
    .locals 8

    .line 1
    iget-object v0, p0, Lcom/dsh/mobile/MediaPlayerActivity;->captions:Ljava/util/List;

    .line 2
    .line 3
    invoke-interface {v0}, Ljava/util/List;->isEmpty()Z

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
    new-instance v0, Landroid/widget/TextView;

    .line 11
    .line 12
    invoke-direct {v0, p0}, Landroid/widget/TextView;-><init>(Landroid/content/Context;)V

    .line 13
    .line 14
    .line 15
    sget v1, Lcom/dsh/mobile/MediaPlayerActivity;->TEXT_PRIMARY:I

    .line 16
    .line 17
    invoke-virtual {v0, v1}, Landroid/widget/TextView;->setTextColor(I)V

    .line 18
    .line 19
    .line 20
    const/high16 v1, 0x41800000    # 16.0f

    .line 21
    .line 22
    invoke-virtual {v0, v1}, Landroid/widget/TextView;->setTextSize(F)V

    .line 23
    .line 24
    .line 25
    const/4 v1, 0x1

    .line 26
    invoke-virtual {v0, v1}, Landroid/widget/TextView;->setMaxLines(I)V

    .line 27
    .line 28
    .line 29
    sget-object v1, Landroid/text/TextUtils$TruncateAt;->END:Landroid/text/TextUtils$TruncateAt;

    .line 30
    .line 31
    invoke-virtual {v0, v1}, Landroid/widget/TextView;->setEllipsize(Landroid/text/TextUtils$TruncateAt;)V

    .line 32
    .line 33
    .line 34
    const/16 v1, 0x11

    .line 35
    .line 36
    invoke-virtual {v0, v1}, Landroid/widget/TextView;->setGravity(I)V

    .line 37
    .line 38
    .line 39
    const/16 v1, 0x10

    .line 40
    .line 41
    invoke-direct {p0, v1}, Lcom/dsh/mobile/MediaPlayerActivity;->dp(I)I

    .line 42
    .line 43
    .line 44
    move-result v2

    .line 45
    invoke-direct {p0, v1}, Lcom/dsh/mobile/MediaPlayerActivity;->dp(I)I

    .line 46
    .line 47
    .line 48
    move-result v1

    .line 49
    const/4 v3, 0x0

    .line 50
    invoke-virtual {v0, v2, v3, v1, v3}, Landroid/widget/TextView;->setPadding(IIII)V

    .line 51
    .line 52
    .line 53
    const/high16 v1, 0x3f800000    # 1.0f

    .line 54
    .line 55
    const/high16 v2, -0x1000000

    .line 56
    .line 57
    const/high16 v3, 0x40400000    # 3.0f

    .line 58
    .line 59
    const/4 v4, 0x0

    .line 60
    invoke-virtual {v0, v3, v4, v1, v2}, Landroid/widget/TextView;->setShadowLayer(FFFI)V

    .line 61
    .line 62
    .line 63
    const/16 v1, 0x8

    .line 64
    .line 65
    invoke-virtual {v0, v1}, Landroid/view/View;->setVisibility(I)V

    .line 66
    .line 67
    .line 68
    iget-object v1, p0, Lcom/dsh/mobile/MediaPlayerActivity;->root:Landroid/widget/FrameLayout;

    .line 69
    .line 70
    const/4 v2, 0x0

    .line 71
    if-eqz v1, :cond_3

    .line 72
    .line 73
    iget-object v3, p0, Lcom/dsh/mobile/MediaPlayerActivity;->controls:Landroid/widget/FrameLayout;

    .line 74
    .line 75
    if-eqz v3, :cond_2

    .line 76
    .line 77
    invoke-virtual {v1, v3}, Landroid/view/ViewGroup;->indexOfChild(Landroid/view/View;)I

    .line 78
    .line 79
    .line 80
    move-result v3

    .line 81
    new-instance v4, Landroid/widget/FrameLayout$LayoutParams;

    .line 82
    .line 83
    const/4 v5, -0x2

    .line 84
    const/16 v6, 0x50

    .line 85
    .line 86
    const/4 v7, -0x1

    .line 87
    invoke-direct {v4, v7, v5, v6}, Landroid/widget/FrameLayout$LayoutParams;-><init>(III)V

    .line 88
    .line 89
    .line 90
    invoke-virtual {v1, v0, v3, v4}, Landroid/view/ViewGroup;->addView(Landroid/view/View;ILandroid/view/ViewGroup$LayoutParams;)V

    .line 91
    .line 92
    .line 93
    iput-object v0, p0, Lcom/dsh/mobile/MediaPlayerActivity;->captionView:Landroid/widget/TextView;

    .line 94
    .line 95
    iget-object v1, p0, Lcom/dsh/mobile/MediaPlayerActivity;->bottomBar:Landroid/widget/LinearLayout;

    .line 96
    .line 97
    if-eqz v1, :cond_1

    .line 98
    .line 99
    new-instance v2, Lwp1;

    .line 100
    .line 101
    invoke-direct {v2, p0, v0}, Lwp1;-><init>(Lcom/dsh/mobile/MediaPlayerActivity;Landroid/widget/TextView;)V

    .line 102
    .line 103
    .line 104
    invoke-virtual {v1, v2}, Landroid/view/View;->addOnLayoutChangeListener(Landroid/view/View$OnLayoutChangeListener;)V

    .line 105
    .line 106
    .line 107
    return-void

    .line 108
    :cond_1
    const-string p0, "bottomBar"

    .line 109
    .line 110
    invoke-static {p0}, Lag1;->j(Ljava/lang/String;)V

    .line 111
    .line 112
    .line 113
    throw v2

    .line 114
    :cond_2
    const-string p0, "controls"

    .line 115
    .line 116
    invoke-static {p0}, Lag1;->j(Ljava/lang/String;)V

    .line 117
    .line 118
    .line 119
    throw v2

    .line 120
    :cond_3
    const-string p0, "root"

    .line 121
    .line 122
    invoke-static {p0}, Lag1;->j(Ljava/lang/String;)V

    .line 123
    .line 124
    .line 125
    throw v2
.end method

.method private static final buildCaptionLayer$lambda$1(Lcom/dsh/mobile/MediaPlayerActivity;Landroid/widget/TextView;Landroid/view/View;IIIIIIII)V
    .locals 0

    .line 1
    sub-int/2addr p6, p4

    .line 2
    const/16 p2, 0x8

    .line 3
    .line 4
    invoke-direct {p0, p2}, Lcom/dsh/mobile/MediaPlayerActivity;->dp(I)I

    .line 5
    .line 6
    .line 7
    move-result p0

    .line 8
    add-int/2addr p6, p0

    .line 9
    invoke-virtual {p1}, Landroid/view/View;->getLayoutParams()Landroid/view/ViewGroup$LayoutParams;

    .line 10
    .line 11
    .line 12
    move-result-object p0

    .line 13
    instance-of p2, p0, Landroid/widget/FrameLayout$LayoutParams;

    .line 14
    .line 15
    if-eqz p2, :cond_0

    .line 16
    .line 17
    check-cast p0, Landroid/widget/FrameLayout$LayoutParams;

    .line 18
    .line 19
    goto :goto_0

    .line 20
    :cond_0
    const/4 p0, 0x0

    .line 21
    :goto_0
    if-eqz p0, :cond_1

    .line 22
    .line 23
    iget p2, p0, Landroid/widget/FrameLayout$LayoutParams;->bottomMargin:I

    .line 24
    .line 25
    if-ne p2, p6, :cond_2

    .line 26
    .line 27
    :cond_1
    return-void

    .line 28
    :cond_2
    iput p6, p0, Landroid/widget/FrameLayout$LayoutParams;->bottomMargin:I

    .line 29
    .line 30
    invoke-virtual {p1, p0}, Landroid/view/View;->setLayoutParams(Landroid/view/ViewGroup$LayoutParams;)V

    .line 31
    .line 32
    .line 33
    return-void
.end method

.method private final buildCenterControls()V
    .locals 11

    .line 1
    new-instance v0, Lcom/dsh/mobile/MediaPlayerActivity$PlayToggle;

    .line 2
    .line 3
    invoke-direct {v0, p0, p0}, Lcom/dsh/mobile/MediaPlayerActivity$PlayToggle;-><init>(Lcom/dsh/mobile/MediaPlayerActivity;Landroid/content/Context;)V

    .line 4
    .line 5
    .line 6
    const/16 v1, 0x8

    .line 7
    .line 8
    invoke-virtual {v0, v1}, Landroid/view/View;->setVisibility(I)V

    .line 9
    .line 10
    .line 11
    iput-object v0, p0, Lcom/dsh/mobile/MediaPlayerActivity;->playToggle:Lcom/dsh/mobile/MediaPlayerActivity$PlayToggle;

    .line 12
    .line 13
    iget-object v2, p0, Lcom/dsh/mobile/MediaPlayerActivity;->controls:Landroid/widget/FrameLayout;

    .line 14
    .line 15
    const/4 v3, 0x0

    .line 16
    const-string v4, "controls"

    .line 17
    .line 18
    if-eqz v2, :cond_5

    .line 19
    .line 20
    new-instance v5, Landroid/widget/FrameLayout$LayoutParams;

    .line 21
    .line 22
    const/16 v6, 0x48

    .line 23
    .line 24
    invoke-direct {p0, v6}, Lcom/dsh/mobile/MediaPlayerActivity;->dp(I)I

    .line 25
    .line 26
    .line 27
    move-result v7

    .line 28
    invoke-direct {p0, v6}, Lcom/dsh/mobile/MediaPlayerActivity;->dp(I)I

    .line 29
    .line 30
    .line 31
    move-result v6

    .line 32
    const/16 v8, 0x11

    .line 33
    .line 34
    invoke-direct {v5, v7, v6, v8}, Landroid/widget/FrameLayout$LayoutParams;-><init>(III)V

    .line 35
    .line 36
    .line 37
    invoke-virtual {v2, v0, v5}, Landroid/view/ViewGroup;->addView(Landroid/view/View;Landroid/view/ViewGroup$LayoutParams;)V

    .line 38
    .line 39
    .line 40
    new-instance v0, Landroid/widget/TextView;

    .line 41
    .line 42
    invoke-direct {v0, p0}, Landroid/widget/TextView;-><init>(Landroid/content/Context;)V

    .line 43
    .line 44
    .line 45
    iget-object v2, p0, Lcom/dsh/mobile/MediaPlayerActivity;->loadingLabel:Ljava/lang/String;

    .line 46
    .line 47
    invoke-virtual {v2}, Ljava/lang/String;->length()I

    .line 48
    .line 49
    .line 50
    move-result v5

    .line 51
    if-nez v5, :cond_0

    .line 52
    .line 53
    const-string v2, "\u2026"

    .line 54
    .line 55
    :cond_0
    invoke-virtual {v0, v2}, Landroid/widget/TextView;->setText(Ljava/lang/CharSequence;)V

    .line 56
    .line 57
    .line 58
    sget v2, Lcom/dsh/mobile/MediaPlayerActivity;->TEXT_PRIMARY:I

    .line 59
    .line 60
    invoke-virtual {v0, v2}, Landroid/widget/TextView;->setTextColor(I)V

    .line 61
    .line 62
    .line 63
    const/high16 v5, 0x41600000    # 14.0f

    .line 64
    .line 65
    invoke-virtual {v0, v5}, Landroid/widget/TextView;->setTextSize(F)V

    .line 66
    .line 67
    .line 68
    const/16 v6, 0xc

    .line 69
    .line 70
    invoke-direct {p0, v6}, Lcom/dsh/mobile/MediaPlayerActivity;->dp(I)I

    .line 71
    .line 72
    .line 73
    move-result v7

    .line 74
    const/4 v9, 0x6

    .line 75
    invoke-direct {p0, v9}, Lcom/dsh/mobile/MediaPlayerActivity;->dp(I)I

    .line 76
    .line 77
    .line 78
    move-result v10

    .line 79
    invoke-direct {p0, v6}, Lcom/dsh/mobile/MediaPlayerActivity;->dp(I)I

    .line 80
    .line 81
    .line 82
    move-result v6

    .line 83
    invoke-direct {p0, v9}, Lcom/dsh/mobile/MediaPlayerActivity;->dp(I)I

    .line 84
    .line 85
    .line 86
    move-result v9

    .line 87
    invoke-virtual {v0, v7, v10, v6, v9}, Landroid/widget/TextView;->setPadding(IIII)V

    .line 88
    .line 89
    .line 90
    const/high16 v6, 0x66000000

    .line 91
    .line 92
    invoke-direct {p0, v1}, Lcom/dsh/mobile/MediaPlayerActivity;->dp(I)I

    .line 93
    .line 94
    .line 95
    move-result v7

    .line 96
    invoke-direct {p0, v6, v7}, Lcom/dsh/mobile/MediaPlayerActivity;->pillBackground(II)Landroid/graphics/drawable/GradientDrawable;

    .line 97
    .line 98
    .line 99
    move-result-object v6

    .line 100
    invoke-virtual {v0, v6}, Landroid/view/View;->setBackground(Landroid/graphics/drawable/Drawable;)V

    .line 101
    .line 102
    .line 103
    iput-object v0, p0, Lcom/dsh/mobile/MediaPlayerActivity;->loadingView:Landroid/widget/TextView;

    .line 104
    .line 105
    iget-object v6, p0, Lcom/dsh/mobile/MediaPlayerActivity;->controls:Landroid/widget/FrameLayout;

    .line 106
    .line 107
    if-eqz v6, :cond_4

    .line 108
    .line 109
    new-instance v7, Landroid/widget/FrameLayout$LayoutParams;

    .line 110
    .line 111
    const/4 v9, -0x2

    .line 112
    invoke-direct {v7, v9, v9, v8}, Landroid/widget/FrameLayout$LayoutParams;-><init>(III)V

    .line 113
    .line 114
    .line 115
    invoke-virtual {v6, v0, v7}, Landroid/view/ViewGroup;->addView(Landroid/view/View;Landroid/view/ViewGroup$LayoutParams;)V

    .line 116
    .line 117
    .line 118
    new-instance v0, Landroid/widget/TextView;

    .line 119
    .line 120
    invoke-direct {v0, p0}, Landroid/widget/TextView;-><init>(Landroid/content/Context;)V

    .line 121
    .line 122
    .line 123
    invoke-virtual {v0, v2}, Landroid/widget/TextView;->setTextColor(I)V

    .line 124
    .line 125
    .line 126
    invoke-virtual {v0, v5}, Landroid/widget/TextView;->setTextSize(F)V

    .line 127
    .line 128
    .line 129
    invoke-virtual {v0, v8}, Landroid/widget/TextView;->setGravity(I)V

    .line 130
    .line 131
    .line 132
    const/16 v2, 0x140

    .line 133
    .line 134
    invoke-direct {p0, v2}, Lcom/dsh/mobile/MediaPlayerActivity;->dp(I)I

    .line 135
    .line 136
    .line 137
    move-result v2

    .line 138
    invoke-virtual {v0, v2}, Landroid/widget/TextView;->setMaxWidth(I)V

    .line 139
    .line 140
    .line 141
    iput-object v0, p0, Lcom/dsh/mobile/MediaPlayerActivity;->failureText:Landroid/widget/TextView;

    .line 142
    .line 143
    new-instance v0, Landroid/widget/TextView;

    .line 144
    .line 145
    invoke-direct {v0, p0}, Landroid/widget/TextView;-><init>(Landroid/content/Context;)V

    .line 146
    .line 147
    .line 148
    iget-object v2, p0, Lcom/dsh/mobile/MediaPlayerActivity;->retryLabel:Ljava/lang/String;

    .line 149
    .line 150
    invoke-virtual {v2}, Ljava/lang/String;->length()I

    .line 151
    .line 152
    .line 153
    move-result v6

    .line 154
    if-nez v6, :cond_1

    .line 155
    .line 156
    const-string v2, "\u21bb"

    .line 157
    .line 158
    :cond_1
    invoke-virtual {v0, v2}, Landroid/widget/TextView;->setText(Ljava/lang/CharSequence;)V

    .line 159
    .line 160
    .line 161
    iget v2, p0, Lcom/dsh/mobile/MediaPlayerActivity;->accent:I

    .line 162
    .line 163
    invoke-virtual {v0, v2}, Landroid/widget/TextView;->setTextColor(I)V

    .line 164
    .line 165
    .line 166
    invoke-virtual {v0, v5}, Landroid/widget/TextView;->setTextSize(F)V

    .line 167
    .line 168
    .line 169
    const/16 v2, 0x10

    .line 170
    .line 171
    invoke-direct {p0, v2}, Lcom/dsh/mobile/MediaPlayerActivity;->dp(I)I

    .line 172
    .line 173
    .line 174
    move-result v5

    .line 175
    invoke-direct {p0, v1}, Lcom/dsh/mobile/MediaPlayerActivity;->dp(I)I

    .line 176
    .line 177
    .line 178
    move-result v6

    .line 179
    invoke-direct {p0, v2}, Lcom/dsh/mobile/MediaPlayerActivity;->dp(I)I

    .line 180
    .line 181
    .line 182
    move-result v2

    .line 183
    invoke-direct {p0, v1}, Lcom/dsh/mobile/MediaPlayerActivity;->dp(I)I

    .line 184
    .line 185
    .line 186
    move-result v7

    .line 187
    invoke-virtual {v0, v5, v6, v2, v7}, Landroid/widget/TextView;->setPadding(IIII)V

    .line 188
    .line 189
    .line 190
    const/16 v2, 0x3e7

    .line 191
    .line 192
    invoke-direct {p0, v2}, Lcom/dsh/mobile/MediaPlayerActivity;->dp(I)I

    .line 193
    .line 194
    .line 195
    move-result v2

    .line 196
    const v5, 0x1affffff

    .line 197
    .line 198
    .line 199
    invoke-direct {p0, v5, v2}, Lcom/dsh/mobile/MediaPlayerActivity;->pillBackground(II)Landroid/graphics/drawable/GradientDrawable;

    .line 200
    .line 201
    .line 202
    move-result-object v2

    .line 203
    invoke-virtual {v0, v2}, Landroid/view/View;->setBackground(Landroid/graphics/drawable/Drawable;)V

    .line 204
    .line 205
    .line 206
    const/4 v2, 0x1

    .line 207
    invoke-virtual {v0, v2}, Landroid/view/View;->setClickable(Z)V

    .line 208
    .line 209
    .line 210
    new-instance v5, Lvp1;

    .line 211
    .line 212
    invoke-direct {v5, p0, v2}, Lvp1;-><init>(Lcom/dsh/mobile/MediaPlayerActivity;B)V

    .line 213
    .line 214
    .line 215
    invoke-virtual {v0, v5}, Landroid/view/View;->setOnClickListener(Landroid/view/View$OnClickListener;)V

    .line 216
    .line 217
    .line 218
    new-instance v5, Landroid/widget/LinearLayout;

    .line 219
    .line 220
    invoke-direct {v5, p0}, Landroid/widget/LinearLayout;-><init>(Landroid/content/Context;)V

    .line 221
    .line 222
    .line 223
    invoke-virtual {v5, v2}, Landroid/widget/LinearLayout;->setOrientation(I)V

    .line 224
    .line 225
    .line 226
    invoke-virtual {v5, v8}, Landroid/widget/LinearLayout;->setGravity(I)V

    .line 227
    .line 228
    .line 229
    invoke-virtual {v5, v1}, Landroid/view/View;->setVisibility(I)V

    .line 230
    .line 231
    .line 232
    iget-object v1, p0, Lcom/dsh/mobile/MediaPlayerActivity;->failureText:Landroid/widget/TextView;

    .line 233
    .line 234
    if-eqz v1, :cond_3

    .line 235
    .line 236
    new-instance v6, Landroid/widget/LinearLayout$LayoutParams;

    .line 237
    .line 238
    invoke-direct {v6, v9, v9}, Landroid/widget/LinearLayout$LayoutParams;-><init>(II)V

    .line 239
    .line 240
    .line 241
    invoke-virtual {v5, v1, v6}, Landroid/view/ViewGroup;->addView(Landroid/view/View;Landroid/view/ViewGroup$LayoutParams;)V

    .line 242
    .line 243
    .line 244
    new-instance v1, Landroid/widget/LinearLayout$LayoutParams;

    .line 245
    .line 246
    invoke-direct {v1, v9, v9}, Landroid/widget/LinearLayout$LayoutParams;-><init>(II)V

    .line 247
    .line 248
    .line 249
    const/16 v6, 0xe

    .line 250
    .line 251
    invoke-direct {p0, v6}, Lcom/dsh/mobile/MediaPlayerActivity;->dp(I)I

    .line 252
    .line 253
    .line 254
    move-result v6

    .line 255
    iput v6, v1, Landroid/widget/LinearLayout$LayoutParams;->topMargin:I

    .line 256
    .line 257
    iput v2, v1, Landroid/widget/LinearLayout$LayoutParams;->gravity:I

    .line 258
    .line 259
    invoke-virtual {v5, v0, v1}, Landroid/view/ViewGroup;->addView(Landroid/view/View;Landroid/view/ViewGroup$LayoutParams;)V

    .line 260
    .line 261
    .line 262
    iput-object v5, p0, Lcom/dsh/mobile/MediaPlayerActivity;->failureGroup:Landroid/widget/LinearLayout;

    .line 263
    .line 264
    iget-object p0, p0, Lcom/dsh/mobile/MediaPlayerActivity;->controls:Landroid/widget/FrameLayout;

    .line 265
    .line 266
    if-eqz p0, :cond_2

    .line 267
    .line 268
    new-instance v0, Landroid/widget/FrameLayout$LayoutParams;

    .line 269
    .line 270
    invoke-direct {v0, v9, v9, v8}, Landroid/widget/FrameLayout$LayoutParams;-><init>(III)V

    .line 271
    .line 272
    .line 273
    invoke-virtual {p0, v5, v0}, Landroid/view/ViewGroup;->addView(Landroid/view/View;Landroid/view/ViewGroup$LayoutParams;)V

    .line 274
    .line 275
    .line 276
    return-void

    .line 277
    :cond_2
    invoke-static {v4}, Lag1;->j(Ljava/lang/String;)V

    .line 278
    .line 279
    .line 280
    throw v3

    .line 281
    :cond_3
    const-string p0, "failureText"

    .line 282
    .line 283
    invoke-static {p0}, Lag1;->j(Ljava/lang/String;)V

    .line 284
    .line 285
    .line 286
    throw v3

    .line 287
    :cond_4
    invoke-static {v4}, Lag1;->j(Ljava/lang/String;)V

    .line 288
    .line 289
    .line 290
    throw v3

    .line 291
    :cond_5
    invoke-static {v4}, Lag1;->j(Ljava/lang/String;)V

    .line 292
    .line 293
    .line 294
    throw v3
.end method

.method private static final buildCenterControls$lambda$3$1(Lcom/dsh/mobile/MediaPlayerActivity;Landroid/view/View;)V
    .locals 0

    .line 1
    invoke-direct {p0}, Lcom/dsh/mobile/MediaPlayerActivity;->retryPlayback()V

    .line 2
    .line 3
    .line 4
    return-void
.end method

.method private final buildMediaNotification()Landroid/app/Notification;
    .locals 7

    .line 1
    iget-object v0, p0, Lcom/dsh/mobile/MediaPlayerActivity;->mediaSession:Landroid/media/session/MediaSession;

    .line 2
    .line 3
    const/4 v1, 0x0

    .line 4
    if-nez v0, :cond_0

    .line 5
    .line 6
    return-object v1

    .line 7
    :cond_0
    :try_start_0
    sget v2, Landroid/os/Build$VERSION;->SDK_INT:I

    .line 8
    .line 9
    const/16 v3, 0x1a

    .line 10
    .line 11
    if-lt v2, v3, :cond_1

    .line 12
    .line 13
    invoke-static {}, Lo50;->t()V

    .line 14
    .line 15
    .line 16
    invoke-static {p0}, Lk90;->c(Lcom/dsh/mobile/MediaPlayerActivity;)Landroid/app/Notification$Builder;

    .line 17
    .line 18
    .line 19
    move-result-object v2

    .line 20
    goto :goto_0

    .line 21
    :cond_1
    new-instance v2, Landroid/app/Notification$Builder;

    .line 22
    .line 23
    invoke-direct {v2, p0}, Landroid/app/Notification$Builder;-><init>(Landroid/content/Context;)V

    .line 24
    .line 25
    .line 26
    :goto_0
    new-instance v3, Landroid/content/Intent;

    .line 27
    .line 28
    const-class v4, Lcom/dsh/mobile/MediaPlaybackService;

    .line 29
    .line 30
    invoke-direct {v3, p0, v4}, Landroid/content/Intent;-><init>(Landroid/content/Context;Ljava/lang/Class;)V

    .line 31
    .line 32
    .line 33
    const-string v4, "com.dsh.mobile.media.TOGGLE_PLAYBACK"

    .line 34
    .line 35
    invoke-virtual {v3, v4}, Landroid/content/Intent;->setAction(Ljava/lang/String;)Landroid/content/Intent;

    .line 36
    .line 37
    .line 38
    move-result-object v3

    .line 39
    const/high16 v4, 0xc000000

    .line 40
    .line 41
    const/16 v5, 0x4ba

    .line 42
    .line 43
    invoke-static {p0, v5, v3, v4}, Landroid/app/PendingIntent;->getService(Landroid/content/Context;ILandroid/content/Intent;I)Landroid/app/PendingIntent;

    .line 44
    .line 45
    .line 46
    move-result-object v3

    .line 47
    new-instance v4, Landroid/app/Notification$Action$Builder;

    .line 48
    .line 49
    iget-boolean v5, p0, Lcom/dsh/mobile/MediaPlayerActivity;->playing:Z

    .line 50
    .line 51
    if-eqz v5, :cond_2

    .line 52
    .line 53
    sget v5, Lcom/dsh/mobile/R$drawable;->ic_media_pause:I

    .line 54
    .line 55
    goto :goto_1

    .line 56
    :cond_2
    sget v5, Lcom/dsh/mobile/R$drawable;->ic_media_play:I

    .line 57
    .line 58
    :goto_1
    invoke-static {p0, v5}, Landroid/graphics/drawable/Icon;->createWithResource(Landroid/content/Context;I)Landroid/graphics/drawable/Icon;

    .line 59
    .line 60
    .line 61
    move-result-object v5

    .line 62
    iget-boolean v6, p0, Lcom/dsh/mobile/MediaPlayerActivity;->playing:Z

    .line 63
    .line 64
    if-eqz v6, :cond_3

    .line 65
    .line 66
    sget v6, Lcom/dsh/mobile/R$string;->media_pause_action:I

    .line 67
    .line 68
    goto :goto_2

    .line 69
    :cond_3
    sget v6, Lcom/dsh/mobile/R$string;->media_play_action:I

    .line 70
    .line 71
    :goto_2
    invoke-virtual {p0, v6}, Landroid/content/Context;->getString(I)Ljava/lang/String;

    .line 72
    .line 73
    .line 74
    move-result-object v6

    .line 75
    invoke-direct {v4, v5, v6, v3}, Landroid/app/Notification$Action$Builder;-><init>(Landroid/graphics/drawable/Icon;Ljava/lang/CharSequence;Landroid/app/PendingIntent;)V

    .line 76
    .line 77
    .line 78
    invoke-virtual {v4}, Landroid/app/Notification$Action$Builder;->build()Landroid/app/Notification$Action;

    .line 79
    .line 80
    .line 81
    move-result-object v3

    .line 82
    invoke-virtual {v3}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 83
    .line 84
    .line 85
    sget v4, Lcom/dsh/mobile/R$drawable;->ic_stat_task:I

    .line 86
    .line 87
    invoke-virtual {v2, v4}, Landroid/app/Notification$Builder;->setSmallIcon(I)Landroid/app/Notification$Builder;

    .line 88
    .line 89
    .line 90
    move-result-object v4

    .line 91
    iget-object v5, p0, Lcom/dsh/mobile/MediaPlayerActivity;->title:Ljava/lang/String;

    .line 92
    .line 93
    invoke-virtual {v5}, Ljava/lang/String;->length()I

    .line 94
    .line 95
    .line 96
    move-result v6

    .line 97
    if-nez v6, :cond_4

    .line 98
    .line 99
    sget v5, Lcom/dsh/mobile/R$string;->app_name:I

    .line 100
    .line 101
    invoke-virtual {p0, v5}, Landroid/content/Context;->getString(I)Ljava/lang/String;

    .line 102
    .line 103
    .line 104
    move-result-object v5

    .line 105
    invoke-virtual {v5}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 106
    .line 107
    .line 108
    :cond_4
    invoke-virtual {v4, v5}, Landroid/app/Notification$Builder;->setContentTitle(Ljava/lang/CharSequence;)Landroid/app/Notification$Builder;

    .line 109
    .line 110
    .line 111
    move-result-object v4

    .line 112
    invoke-direct {p0}, Lcom/dsh/mobile/MediaPlayerActivity;->openPageIntent()Landroid/app/PendingIntent;

    .line 113
    .line 114
    .line 115
    move-result-object v5

    .line 116
    invoke-virtual {v4, v5}, Landroid/app/Notification$Builder;->setContentIntent(Landroid/app/PendingIntent;)Landroid/app/Notification$Builder;

    .line 117
    .line 118
    .line 119
    move-result-object v4

    .line 120
    new-instance v5, Landroid/app/Notification$MediaStyle;

    .line 121
    .line 122
    invoke-direct {v5}, Landroid/app/Notification$MediaStyle;-><init>()V

    .line 123
    .line 124
    .line 125
    invoke-virtual {v0}, Landroid/media/session/MediaSession;->getSessionToken()Landroid/media/session/MediaSession$Token;

    .line 126
    .line 127
    .line 128
    move-result-object v0

    .line 129
    invoke-virtual {v5, v0}, Landroid/app/Notification$MediaStyle;->setMediaSession(Landroid/media/session/MediaSession$Token;)Landroid/app/Notification$MediaStyle;

    .line 130
    .line 131
    .line 132
    move-result-object v0

    .line 133
    const/4 v5, 0x0

    .line 134
    filled-new-array {v5}, [I

    .line 135
    .line 136
    .line 137
    move-result-object v5

    .line 138
    invoke-virtual {v0, v5}, Landroid/app/Notification$MediaStyle;->setShowActionsInCompactView([I)Landroid/app/Notification$MediaStyle;

    .line 139
    .line 140
    .line 141
    move-result-object v0

    .line 142
    invoke-virtual {v4, v0}, Landroid/app/Notification$Builder;->setStyle(Landroid/app/Notification$Style;)Landroid/app/Notification$Builder;

    .line 143
    .line 144
    .line 145
    move-result-object v0

    .line 146
    invoke-virtual {v0, v3}, Landroid/app/Notification$Builder;->addAction(Landroid/app/Notification$Action;)Landroid/app/Notification$Builder;

    .line 147
    .line 148
    .line 149
    move-result-object v0

    .line 150
    iget-boolean p0, p0, Lcom/dsh/mobile/MediaPlayerActivity;->playing:Z

    .line 151
    .line 152
    invoke-virtual {v0, p0}, Landroid/app/Notification$Builder;->setOngoing(Z)Landroid/app/Notification$Builder;

    .line 153
    .line 154
    .line 155
    move-result-object p0

    .line 156
    const/4 v0, 0x1

    .line 157
    invoke-virtual {p0, v0}, Landroid/app/Notification$Builder;->setOnlyAlertOnce(Z)Landroid/app/Notification$Builder;

    .line 158
    .line 159
    .line 160
    move-result-object p0

    .line 161
    invoke-virtual {p0, v0}, Landroid/app/Notification$Builder;->setVisibility(I)Landroid/app/Notification$Builder;

    .line 162
    .line 163
    .line 164
    invoke-virtual {v2}, Landroid/app/Notification$Builder;->build()Landroid/app/Notification;

    .line 165
    .line 166
    .line 167
    move-result-object p0
    :try_end_0
    .catch Ljava/lang/Exception; {:try_start_0 .. :try_end_0} :catch_0

    .line 168
    return-object p0

    .line 169
    :catch_0
    move-exception p0

    .line 170
    const-string v0, "MediaPlayerActivity"

    .line 171
    .line 172
    const-string v2, "media notification build failed"

    .line 173
    .line 174
    invoke-static {v0, v2, p0}, Landroid/util/Log;->w(Ljava/lang/String;Ljava/lang/String;Ljava/lang/Throwable;)I

    .line 175
    .line 176
    .line 177
    return-object v1
.end method

.method private final buildSpeedLabels()Ljava/util/List;
    .locals 8
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "()",
            "Ljava/util/List<",
            "Li12;",
            ">;"
        }
    .end annotation

    .line 1
    sget-object v0, Lcom/dsh/mobile/MediaPlayerActivity;->SPEED_STEPS:Ljava/util/List;

    .line 2
    .line 3
    new-instance v1, Ljava/util/ArrayList;

    .line 4
    .line 5
    const/16 v2, 0xa

    .line 6
    .line 7
    invoke-static {v0, v2}, Lr20;->m(Ljava/lang/Iterable;I)I

    .line 8
    .line 9
    .line 10
    move-result v2

    .line 11
    invoke-direct {v1, v2}, Ljava/util/ArrayList;-><init>(I)V

    .line 12
    .line 13
    .line 14
    invoke-interface {v0}, Ljava/lang/Iterable;->iterator()Ljava/util/Iterator;

    .line 15
    .line 16
    .line 17
    move-result-object v0

    .line 18
    :goto_0
    invoke-interface {v0}, Ljava/util/Iterator;->hasNext()Z

    .line 19
    .line 20
    .line 21
    move-result v2

    .line 22
    if-eqz v2, :cond_0

    .line 23
    .line 24
    invoke-interface {v0}, Ljava/util/Iterator;->next()Ljava/lang/Object;

    .line 25
    .line 26
    .line 27
    move-result-object v2

    .line 28
    check-cast v2, Ljava/lang/Number;

    .line 29
    .line 30
    invoke-virtual {v2}, Ljava/lang/Number;->floatValue()F

    .line 31
    .line 32
    .line 33
    move-result v2

    .line 34
    new-instance v3, Landroid/widget/TextView;

    .line 35
    .line 36
    invoke-direct {v3, p0}, Landroid/widget/TextView;-><init>(Landroid/content/Context;)V

    .line 37
    .line 38
    .line 39
    invoke-direct {p0, v2}, Lcom/dsh/mobile/MediaPlayerActivity;->speedLabelOf(F)Ljava/lang/String;

    .line 40
    .line 41
    .line 42
    move-result-object v4

    .line 43
    invoke-virtual {v3, v4}, Landroid/widget/TextView;->setText(Ljava/lang/CharSequence;)V

    .line 44
    .line 45
    .line 46
    const/high16 v4, 0x41500000    # 13.0f

    .line 47
    .line 48
    invoke-virtual {v3, v4}, Landroid/widget/TextView;->setTextSize(F)V

    .line 49
    .line 50
    .line 51
    const/16 v4, 0xc

    .line 52
    .line 53
    invoke-direct {p0, v4}, Lcom/dsh/mobile/MediaPlayerActivity;->dp(I)I

    .line 54
    .line 55
    .line 56
    move-result v5

    .line 57
    const/4 v6, 0x6

    .line 58
    invoke-direct {p0, v6}, Lcom/dsh/mobile/MediaPlayerActivity;->dp(I)I

    .line 59
    .line 60
    .line 61
    move-result v7

    .line 62
    invoke-direct {p0, v4}, Lcom/dsh/mobile/MediaPlayerActivity;->dp(I)I

    .line 63
    .line 64
    .line 65
    move-result v4

    .line 66
    invoke-direct {p0, v6}, Lcom/dsh/mobile/MediaPlayerActivity;->dp(I)I

    .line 67
    .line 68
    .line 69
    move-result v6

    .line 70
    invoke-virtual {v3, v5, v7, v4, v6}, Landroid/widget/TextView;->setPadding(IIII)V

    .line 71
    .line 72
    .line 73
    const/4 v4, 0x1

    .line 74
    invoke-virtual {v3, v4}, Landroid/view/View;->setClickable(Z)V

    .line 75
    .line 76
    .line 77
    new-instance v4, Lzp1;

    .line 78
    .line 79
    invoke-direct {v4, p0, v2}, Lzp1;-><init>(Lcom/dsh/mobile/MediaPlayerActivity;F)V

    .line 80
    .line 81
    .line 82
    invoke-virtual {v3, v4}, Landroid/view/View;->setOnClickListener(Landroid/view/View$OnClickListener;)V

    .line 83
    .line 84
    .line 85
    invoke-static {v2}, Ljava/lang/Float;->valueOf(F)Ljava/lang/Float;

    .line 86
    .line 87
    .line 88
    move-result-object v2

    .line 89
    new-instance v4, Li12;

    .line 90
    .line 91
    invoke-direct {v4, v2, v3}, Li12;-><init>(Ljava/lang/Object;Ljava/lang/Object;)V

    .line 92
    .line 93
    .line 94
    invoke-virtual {v1, v4}, Ljava/util/ArrayList;->add(Ljava/lang/Object;)Z

    .line 95
    .line 96
    .line 97
    goto :goto_0

    .line 98
    :cond_0
    return-object v1
.end method

.method private static final buildSpeedLabels$lambda$0$0$0(Lcom/dsh/mobile/MediaPlayerActivity;FLandroid/view/View;)V
    .locals 0

    .line 1
    invoke-direct {p0, p1}, Lcom/dsh/mobile/MediaPlayerActivity;->selectSpeed(F)V

    .line 2
    .line 3
    .line 4
    return-void
.end method

.method private final buildTopBar()V
    .locals 10

    .line 1
    new-instance v0, Landroid/widget/TextView;

    .line 2
    .line 3
    invoke-direct {v0, p0}, Landroid/widget/TextView;-><init>(Landroid/content/Context;)V

    .line 4
    .line 5
    .line 6
    iget-object v1, p0, Lcom/dsh/mobile/MediaPlayerActivity;->title:Ljava/lang/String;

    .line 7
    .line 8
    invoke-virtual {v0, v1}, Landroid/widget/TextView;->setText(Ljava/lang/CharSequence;)V

    .line 9
    .line 10
    .line 11
    sget v1, Lcom/dsh/mobile/MediaPlayerActivity;->TEXT_PRIMARY:I

    .line 12
    .line 13
    invoke-virtual {v0, v1}, Landroid/widget/TextView;->setTextColor(I)V

    .line 14
    .line 15
    .line 16
    const/high16 v2, 0x41800000    # 16.0f

    .line 17
    .line 18
    invoke-virtual {v0, v2}, Landroid/widget/TextView;->setTextSize(F)V

    .line 19
    .line 20
    .line 21
    const/4 v2, 0x1

    .line 22
    invoke-virtual {v0, v2}, Landroid/widget/TextView;->setMaxLines(I)V

    .line 23
    .line 24
    .line 25
    sget-object v3, Landroid/text/TextUtils$TruncateAt;->END:Landroid/text/TextUtils$TruncateAt;

    .line 26
    .line 27
    invoke-virtual {v0, v3}, Landroid/widget/TextView;->setEllipsize(Landroid/text/TextUtils$TruncateAt;)V

    .line 28
    .line 29
    .line 30
    const/16 v3, 0x8

    .line 31
    .line 32
    invoke-direct {p0, v3}, Lcom/dsh/mobile/MediaPlayerActivity;->dp(I)I

    .line 33
    .line 34
    .line 35
    move-result v4

    .line 36
    const/16 v5, 0xc

    .line 37
    .line 38
    invoke-direct {p0, v5}, Lcom/dsh/mobile/MediaPlayerActivity;->dp(I)I

    .line 39
    .line 40
    .line 41
    move-result v6

    .line 42
    invoke-direct {p0, v3}, Lcom/dsh/mobile/MediaPlayerActivity;->dp(I)I

    .line 43
    .line 44
    .line 45
    move-result v7

    .line 46
    const/4 v8, 0x0

    .line 47
    invoke-virtual {v0, v8, v4, v6, v7}, Landroid/widget/TextView;->setPadding(IIII)V

    .line 48
    .line 49
    .line 50
    const/high16 v4, -0x1000000

    .line 51
    .line 52
    const/high16 v6, 0x40400000    # 3.0f

    .line 53
    .line 54
    const/4 v7, 0x0

    .line 55
    const/high16 v9, 0x3f800000    # 1.0f

    .line 56
    .line 57
    invoke-virtual {v0, v6, v7, v9, v4}, Landroid/widget/TextView;->setShadowLayer(FFFI)V

    .line 58
    .line 59
    .line 60
    new-instance v4, Landroid/widget/TextView;

    .line 61
    .line 62
    invoke-direct {v4, p0}, Landroid/widget/TextView;-><init>(Landroid/content/Context;)V

    .line 63
    .line 64
    .line 65
    iget-object v6, p0, Lcom/dsh/mobile/MediaPlayerActivity;->closeLabel:Ljava/lang/String;

    .line 66
    .line 67
    invoke-virtual {v6}, Ljava/lang/String;->length()I

    .line 68
    .line 69
    .line 70
    move-result v7

    .line 71
    if-nez v7, :cond_0

    .line 72
    .line 73
    const-string v6, "\u00d7"

    .line 74
    .line 75
    :cond_0
    invoke-virtual {v4, v6}, Landroid/widget/TextView;->setText(Ljava/lang/CharSequence;)V

    .line 76
    .line 77
    .line 78
    invoke-virtual {v4, v1}, Landroid/widget/TextView;->setTextColor(I)V

    .line 79
    .line 80
    .line 81
    const/high16 v1, 0x41700000    # 15.0f

    .line 82
    .line 83
    invoke-virtual {v4, v1}, Landroid/widget/TextView;->setTextSize(F)V

    .line 84
    .line 85
    .line 86
    invoke-direct {p0, v5}, Lcom/dsh/mobile/MediaPlayerActivity;->dp(I)I

    .line 87
    .line 88
    .line 89
    move-result v1

    .line 90
    invoke-direct {p0, v3}, Lcom/dsh/mobile/MediaPlayerActivity;->dp(I)I

    .line 91
    .line 92
    .line 93
    move-result v5

    .line 94
    invoke-direct {p0, v3}, Lcom/dsh/mobile/MediaPlayerActivity;->dp(I)I

    .line 95
    .line 96
    .line 97
    move-result v3

    .line 98
    invoke-virtual {v4, v1, v5, v8, v3}, Landroid/widget/TextView;->setPadding(IIII)V

    .line 99
    .line 100
    .line 101
    invoke-virtual {v4, v2}, Landroid/view/View;->setClickable(Z)V

    .line 102
    .line 103
    .line 104
    new-instance v1, Lvp1;

    .line 105
    .line 106
    const/4 v2, 0x2

    .line 107
    invoke-direct {v1, p0, v2}, Lvp1;-><init>(Lcom/dsh/mobile/MediaPlayerActivity;B)V

    .line 108
    .line 109
    .line 110
    invoke-virtual {v4, v1}, Landroid/view/View;->setOnClickListener(Landroid/view/View$OnClickListener;)V

    .line 111
    .line 112
    .line 113
    new-instance v1, Landroid/widget/LinearLayout;

    .line 114
    .line 115
    invoke-direct {v1, p0}, Landroid/widget/LinearLayout;-><init>(Landroid/content/Context;)V

    .line 116
    .line 117
    .line 118
    invoke-virtual {v1, v8}, Landroid/widget/LinearLayout;->setOrientation(I)V

    .line 119
    .line 120
    .line 121
    const/16 v2, 0x10

    .line 122
    .line 123
    invoke-virtual {v1, v2}, Landroid/widget/LinearLayout;->setGravity(I)V

    .line 124
    .line 125
    .line 126
    new-instance v2, Landroid/widget/LinearLayout$LayoutParams;

    .line 127
    .line 128
    const/4 v3, -0x2

    .line 129
    invoke-direct {v2, v8, v3, v9}, Landroid/widget/LinearLayout$LayoutParams;-><init>(IIF)V

    .line 130
    .line 131
    .line 132
    invoke-virtual {v1, v0, v2}, Landroid/view/ViewGroup;->addView(Landroid/view/View;Landroid/view/ViewGroup$LayoutParams;)V

    .line 133
    .line 134
    .line 135
    new-instance v0, Landroid/widget/LinearLayout$LayoutParams;

    .line 136
    .line 137
    invoke-direct {v0, v3, v3}, Landroid/widget/LinearLayout$LayoutParams;-><init>(II)V

    .line 138
    .line 139
    .line 140
    invoke-virtual {v1, v4, v0}, Landroid/view/ViewGroup;->addView(Landroid/view/View;Landroid/view/ViewGroup$LayoutParams;)V

    .line 141
    .line 142
    .line 143
    iput-object v1, p0, Lcom/dsh/mobile/MediaPlayerActivity;->topBar:Landroid/widget/LinearLayout;

    .line 144
    .line 145
    iget-object p0, p0, Lcom/dsh/mobile/MediaPlayerActivity;->controls:Landroid/widget/FrameLayout;

    .line 146
    .line 147
    if-eqz p0, :cond_1

    .line 148
    .line 149
    new-instance v0, Landroid/widget/FrameLayout$LayoutParams;

    .line 150
    .line 151
    const/4 v2, -0x1

    .line 152
    const/16 v4, 0x30

    .line 153
    .line 154
    invoke-direct {v0, v2, v3, v4}, Landroid/widget/FrameLayout$LayoutParams;-><init>(III)V

    .line 155
    .line 156
    .line 157
    invoke-virtual {p0, v1, v0}, Landroid/view/ViewGroup;->addView(Landroid/view/View;Landroid/view/ViewGroup$LayoutParams;)V

    .line 158
    .line 159
    .line 160
    return-void

    .line 161
    :cond_1
    const-string p0, "controls"

    .line 162
    .line 163
    invoke-static {p0}, Lag1;->j(Ljava/lang/String;)V

    .line 164
    .line 165
    .line 166
    const/4 p0, 0x0

    .line 167
    throw p0
.end method

.method private static final buildTopBar$lambda$1$1(Lcom/dsh/mobile/MediaPlayerActivity;Landroid/view/View;)V
    .locals 0

    .line 1
    invoke-virtual {p0}, Landroid/app/Activity;->finish()V

    .line 2
    .line 3
    .line 4
    return-void
.end method

.method private final buildViews()V
    .locals 7

    .line 1
    new-instance v0, Landroid/widget/FrameLayout;

    .line 2
    .line 3
    invoke-direct {v0, p0}, Landroid/widget/FrameLayout;-><init>(Landroid/content/Context;)V

    .line 4
    .line 5
    .line 6
    sget v1, Lcom/dsh/mobile/MediaPlayerActivity;->PAGE_BACKGROUND:I

    .line 7
    .line 8
    invoke-virtual {v0, v1}, Landroid/view/View;->setBackgroundColor(I)V

    .line 9
    .line 10
    .line 11
    new-instance v1, La91;

    .line 12
    .line 13
    const/4 v2, 0x1

    .line 14
    invoke-direct {v1, p0, v2}, La91;-><init>(Ljava/lang/Object;B)V

    .line 15
    .line 16
    .line 17
    invoke-virtual {v0, v1}, Landroid/view/View;->addOnLayoutChangeListener(Landroid/view/View$OnLayoutChangeListener;)V

    .line 18
    .line 19
    .line 20
    iput-object v0, p0, Lcom/dsh/mobile/MediaPlayerActivity;->root:Landroid/widget/FrameLayout;

    .line 21
    .line 22
    new-instance v0, Landroid/view/SurfaceView;

    .line 23
    .line 24
    invoke-direct {v0, p0}, Landroid/view/SurfaceView;-><init>(Landroid/content/Context;)V

    .line 25
    .line 26
    .line 27
    iget-boolean v1, p0, Lcom/dsh/mobile/MediaPlayerActivity;->isVideo:Z

    .line 28
    .line 29
    const/4 v3, 0x0

    .line 30
    if-eqz v1, :cond_0

    .line 31
    .line 32
    move v1, v3

    .line 33
    goto :goto_0

    .line 34
    :cond_0
    const/16 v1, 0x8

    .line 35
    .line 36
    :goto_0
    invoke-virtual {v0, v1}, Landroid/view/SurfaceView;->setVisibility(I)V

    .line 37
    .line 38
    .line 39
    invoke-virtual {v0}, Landroid/view/SurfaceView;->getHolder()Landroid/view/SurfaceHolder;

    .line 40
    .line 41
    .line 42
    move-result-object v1

    .line 43
    new-instance v4, Lcom/dsh/mobile/MediaPlayerActivity$buildViews$2$1;

    .line 44
    .line 45
    invoke-direct {v4, p0}, Lcom/dsh/mobile/MediaPlayerActivity$buildViews$2$1;-><init>(Lcom/dsh/mobile/MediaPlayerActivity;)V

    .line 46
    .line 47
    .line 48
    invoke-interface {v1, v4}, Landroid/view/SurfaceHolder;->addCallback(Landroid/view/SurfaceHolder$Callback;)V

    .line 49
    .line 50
    .line 51
    iput-object v0, p0, Lcom/dsh/mobile/MediaPlayerActivity;->surfaceView:Landroid/view/SurfaceView;

    .line 52
    .line 53
    iget-object v1, p0, Lcom/dsh/mobile/MediaPlayerActivity;->root:Landroid/widget/FrameLayout;

    .line 54
    .line 55
    const/4 v4, 0x0

    .line 56
    const-string v5, "root"

    .line 57
    .line 58
    if-eqz v1, :cond_3

    .line 59
    .line 60
    invoke-direct {p0}, Lcom/dsh/mobile/MediaPlayerActivity;->matchParent()Landroid/widget/FrameLayout$LayoutParams;

    .line 61
    .line 62
    .line 63
    move-result-object v6

    .line 64
    invoke-virtual {v1, v0, v6}, Landroid/view/ViewGroup;->addView(Landroid/view/View;Landroid/view/ViewGroup$LayoutParams;)V

    .line 65
    .line 66
    .line 67
    new-instance v0, Landroid/view/View;

    .line 68
    .line 69
    invoke-direct {v0, p0}, Landroid/view/View;-><init>(Landroid/content/Context;)V

    .line 70
    .line 71
    .line 72
    invoke-virtual {v0, v2}, Landroid/view/View;->setClickable(Z)V

    .line 73
    .line 74
    .line 75
    new-instance v1, Lvp1;

    .line 76
    .line 77
    invoke-direct {v1, p0, v3}, Lvp1;-><init>(Lcom/dsh/mobile/MediaPlayerActivity;B)V

    .line 78
    .line 79
    .line 80
    invoke-virtual {v0, v1}, Landroid/view/View;->setOnClickListener(Landroid/view/View$OnClickListener;)V

    .line 81
    .line 82
    .line 83
    iget-object v1, p0, Lcom/dsh/mobile/MediaPlayerActivity;->root:Landroid/widget/FrameLayout;

    .line 84
    .line 85
    if-eqz v1, :cond_2

    .line 86
    .line 87
    invoke-direct {p0}, Lcom/dsh/mobile/MediaPlayerActivity;->matchParent()Landroid/widget/FrameLayout$LayoutParams;

    .line 88
    .line 89
    .line 90
    move-result-object v2

    .line 91
    invoke-virtual {v1, v0, v2}, Landroid/view/ViewGroup;->addView(Landroid/view/View;Landroid/view/ViewGroup$LayoutParams;)V

    .line 92
    .line 93
    .line 94
    new-instance v0, Landroid/widget/FrameLayout;

    .line 95
    .line 96
    invoke-direct {v0, p0}, Landroid/widget/FrameLayout;-><init>(Landroid/content/Context;)V

    .line 97
    .line 98
    .line 99
    iput-object v0, p0, Lcom/dsh/mobile/MediaPlayerActivity;->controls:Landroid/widget/FrameLayout;

    .line 100
    .line 101
    iget-object v1, p0, Lcom/dsh/mobile/MediaPlayerActivity;->root:Landroid/widget/FrameLayout;

    .line 102
    .line 103
    if-eqz v1, :cond_1

    .line 104
    .line 105
    invoke-direct {p0}, Lcom/dsh/mobile/MediaPlayerActivity;->matchParent()Landroid/widget/FrameLayout$LayoutParams;

    .line 106
    .line 107
    .line 108
    move-result-object v2

    .line 109
    invoke-virtual {v1, v0, v2}, Landroid/view/ViewGroup;->addView(Landroid/view/View;Landroid/view/ViewGroup$LayoutParams;)V

    .line 110
    .line 111
    .line 112
    invoke-direct {p0}, Lcom/dsh/mobile/MediaPlayerActivity;->buildTopBar()V

    .line 113
    .line 114
    .line 115
    invoke-direct {p0}, Lcom/dsh/mobile/MediaPlayerActivity;->buildBottomBar()V

    .line 116
    .line 117
    .line 118
    invoke-direct {p0}, Lcom/dsh/mobile/MediaPlayerActivity;->buildCaptionLayer()V

    .line 119
    .line 120
    .line 121
    invoke-direct {p0}, Lcom/dsh/mobile/MediaPlayerActivity;->buildCenterControls()V

    .line 122
    .line 123
    .line 124
    invoke-direct {p0}, Lcom/dsh/mobile/MediaPlayerActivity;->layoutVideo()V

    .line 125
    .line 126
    .line 127
    return-void

    .line 128
    :cond_1
    invoke-static {v5}, Lag1;->j(Ljava/lang/String;)V

    .line 129
    .line 130
    .line 131
    throw v4

    .line 132
    :cond_2
    invoke-static {v5}, Lag1;->j(Ljava/lang/String;)V

    .line 133
    .line 134
    .line 135
    throw v4

    .line 136
    :cond_3
    invoke-static {v5}, Lag1;->j(Ljava/lang/String;)V

    .line 137
    .line 138
    .line 139
    throw v4
.end method

.method private static final buildViews$lambda$0$0(Lcom/dsh/mobile/MediaPlayerActivity;Landroid/view/View;IIIIIIII)V
    .locals 0

    .line 1
    invoke-direct {p0}, Lcom/dsh/mobile/MediaPlayerActivity;->layoutVideo()V

    .line 2
    .line 3
    .line 4
    return-void
.end method

.method private static final buildViews$lambda$2$0(Lcom/dsh/mobile/MediaPlayerActivity;Landroid/view/View;)V
    .locals 0

    .line 1
    invoke-direct {p0}, Lcom/dsh/mobile/MediaPlayerActivity;->onPageTapped()V

    .line 2
    .line 3
    .line 4
    return-void
.end method

.method private final cancelAutoHide()V
    .locals 1

    .line 1
    iget-object v0, p0, Lcom/dsh/mobile/MediaPlayerActivity;->handler:Landroid/os/Handler;

    .line 2
    .line 3
    iget-object p0, p0, Lcom/dsh/mobile/MediaPlayerActivity;->hideRunnable:Ljava/lang/Runnable;

    .line 4
    .line 5
    invoke-virtual {v0, p0}, Landroid/os/Handler;->removeCallbacks(Ljava/lang/Runnable;)V

    .line 6
    .line 7
    .line 8
    return-void
.end method

.method private final cancelMediaNotification()V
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
    const/16 v0, 0x4b9

    .line 18
    .line 19
    invoke-virtual {p0, v0}, Landroid/app/NotificationManager;->cancel(I)V
    :try_end_0
    .catch Ljava/lang/Exception; {:try_start_0 .. :try_end_0} :catch_0

    .line 20
    .line 21
    .line 22
    :catch_0
    :cond_1
    return-void
.end method

.method private final captionAt(J)Lcom/dsh/mobile/CaptionCue;
    .locals 4

    .line 1
    iget-object p0, p0, Lcom/dsh/mobile/MediaPlayerActivity;->captions:Ljava/util/List;

    .line 2
    .line 3
    invoke-interface {p0}, Ljava/util/List;->iterator()Ljava/util/Iterator;

    .line 4
    .line 5
    .line 6
    move-result-object p0

    .line 7
    :cond_0
    invoke-interface {p0}, Ljava/util/Iterator;->hasNext()Z

    .line 8
    .line 9
    .line 10
    move-result v0

    .line 11
    const/4 v1, 0x0

    .line 12
    if-eqz v0, :cond_2

    .line 13
    .line 14
    invoke-interface {p0}, Ljava/util/Iterator;->next()Ljava/lang/Object;

    .line 15
    .line 16
    .line 17
    move-result-object v0

    .line 18
    check-cast v0, Lcom/dsh/mobile/CaptionCue;

    .line 19
    .line 20
    invoke-virtual {v0}, Lcom/dsh/mobile/CaptionCue;->getStartMs()J

    .line 21
    .line 22
    .line 23
    move-result-wide v2

    .line 24
    cmp-long v2, p1, v2

    .line 25
    .line 26
    if-gez v2, :cond_1

    .line 27
    .line 28
    return-object v1

    .line 29
    :cond_1
    invoke-virtual {v0}, Lcom/dsh/mobile/CaptionCue;->getEndMs()J

    .line 30
    .line 31
    .line 32
    move-result-wide v1

    .line 33
    cmp-long v1, p1, v1

    .line 34
    .line 35
    if-gez v1, :cond_0

    .line 36
    .line 37
    return-object v0

    .line 38
    :cond_2
    return-object v1
.end method

.method private final createPlayer()V
    .locals 7

    .line 1
    const-string v0, "media_bad_path"

    .line 2
    .line 3
    const-string v1, "MediaPlayerActivity"

    .line 4
    .line 5
    invoke-direct {p0}, Lcom/dsh/mobile/MediaPlayerActivity;->releasePlayer()V

    .line 6
    .line 7
    .line 8
    new-instance v2, Landroid/media/MediaPlayer;

    .line 9
    .line 10
    invoke-direct {v2}, Landroid/media/MediaPlayer;-><init>()V

    .line 11
    .line 12
    .line 13
    iput-object v2, p0, Lcom/dsh/mobile/MediaPlayerActivity;->player:Landroid/media/MediaPlayer;

    .line 14
    .line 15
    invoke-direct {p0}, Lcom/dsh/mobile/MediaPlayerActivity;->audioAttributes()Landroid/media/AudioAttributes;

    .line 16
    .line 17
    .line 18
    move-result-object v3

    .line 19
    invoke-virtual {v2, v3}, Landroid/media/MediaPlayer;->setAudioAttributes(Landroid/media/AudioAttributes;)V

    .line 20
    .line 21
    .line 22
    new-instance v3, Lcq1;

    .line 23
    .line 24
    invoke-direct {v3, p0}, Lcq1;-><init>(Lcom/dsh/mobile/MediaPlayerActivity;)V

    .line 25
    .line 26
    .line 27
    invoke-virtual {v2, v3}, Landroid/media/MediaPlayer;->setOnPreparedListener(Landroid/media/MediaPlayer$OnPreparedListener;)V

    .line 28
    .line 29
    .line 30
    new-instance v3, Lx80;

    .line 31
    .line 32
    const/4 v4, 0x1

    .line 33
    invoke-direct {v3, p0, v4}, Lx80;-><init>(Ljava/lang/Object;B)V

    .line 34
    .line 35
    .line 36
    invoke-virtual {v2, v3}, Landroid/media/MediaPlayer;->setOnCompletionListener(Landroid/media/MediaPlayer$OnCompletionListener;)V

    .line 37
    .line 38
    .line 39
    new-instance v3, Ly80;

    .line 40
    .line 41
    invoke-direct {v3, p0, v4}, Ly80;-><init>(Ljava/lang/Object;B)V

    .line 42
    .line 43
    .line 44
    invoke-virtual {v2, v3}, Landroid/media/MediaPlayer;->setOnErrorListener(Landroid/media/MediaPlayer$OnErrorListener;)V

    .line 45
    .line 46
    .line 47
    new-instance v3, Lup1;

    .line 48
    .line 49
    invoke-direct {v3, p0}, Lup1;-><init>(Lcom/dsh/mobile/MediaPlayerActivity;)V

    .line 50
    .line 51
    .line 52
    invoke-virtual {v2, v3}, Landroid/media/MediaPlayer;->setOnVideoSizeChangedListener(Landroid/media/MediaPlayer$OnVideoSizeChangedListener;)V

    .line 53
    .line 54
    .line 55
    :try_start_0
    iget-wide v3, p0, Lcom/dsh/mobile/MediaPlayerActivity;->streamTotal:J

    .line 56
    .line 57
    const-wide/16 v5, 0x0

    .line 58
    .line 59
    cmp-long v3, v3, v5

    .line 60
    .line 61
    if-lez v3, :cond_1

    .line 62
    .line 63
    new-instance v3, Lcom/dsh/mobile/MediaPlayerActivity$GrowingSource;

    .line 64
    .line 65
    iget-object v4, p0, Lcom/dsh/mobile/MediaPlayerActivity;->path:Ljava/lang/String;

    .line 66
    .line 67
    iget-wide v5, p0, Lcom/dsh/mobile/MediaPlayerActivity;->streamTotal:J

    .line 68
    .line 69
    invoke-direct {v3, p0, v4, v5, v6}, Lcom/dsh/mobile/MediaPlayerActivity$GrowingSource;-><init>(Lcom/dsh/mobile/MediaPlayerActivity;Ljava/lang/String;J)V

    .line 70
    .line 71
    .line 72
    iget-object v4, p0, Lcom/dsh/mobile/MediaPlayerActivity;->readySnapshot:Ljava/util/List;

    .line 73
    .line 74
    invoke-interface {v4}, Ljava/util/Collection;->isEmpty()Z

    .line 75
    .line 76
    .line 77
    move-result v4

    .line 78
    if-nez v4, :cond_0

    .line 79
    .line 80
    iget-object v4, p0, Lcom/dsh/mobile/MediaPlayerActivity;->readySnapshot:Ljava/util/List;

    .line 81
    .line 82
    invoke-virtual {v3, v4}, Lcom/dsh/mobile/MediaPlayerActivity$GrowingSource;->restore(Ljava/util/List;)V

    .line 83
    .line 84
    .line 85
    :cond_0
    iput-object v3, p0, Lcom/dsh/mobile/MediaPlayerActivity;->source:Lcom/dsh/mobile/MediaPlayerActivity$GrowingSource;

    .line 86
    .line 87
    invoke-virtual {v2, v3}, Landroid/media/MediaPlayer;->setDataSource(Landroid/media/MediaDataSource;)V

    .line 88
    .line 89
    .line 90
    goto :goto_0

    .line 91
    :cond_1
    iget-object v3, p0, Lcom/dsh/mobile/MediaPlayerActivity;->path:Ljava/lang/String;

    .line 92
    .line 93
    invoke-virtual {v2, v3}, Landroid/media/MediaPlayer;->setDataSource(Ljava/lang/String;)V

    .line 94
    .line 95
    .line 96
    :goto_0
    iget-boolean v3, p0, Lcom/dsh/mobile/MediaPlayerActivity;->isVideo:Z

    .line 97
    .line 98
    if-eqz v3, :cond_3

    .line 99
    .line 100
    iget-boolean v3, p0, Lcom/dsh/mobile/MediaPlayerActivity;->surfaceReady:Z

    .line 101
    .line 102
    if-eqz v3, :cond_3

    .line 103
    .line 104
    iget-object v3, p0, Lcom/dsh/mobile/MediaPlayerActivity;->surfaceView:Landroid/view/SurfaceView;

    .line 105
    .line 106
    if-eqz v3, :cond_2

    .line 107
    .line 108
    invoke-virtual {v3}, Landroid/view/SurfaceView;->getHolder()Landroid/view/SurfaceHolder;

    .line 109
    .line 110
    .line 111
    move-result-object v3

    .line 112
    invoke-virtual {v2, v3}, Landroid/media/MediaPlayer;->setDisplay(Landroid/view/SurfaceHolder;)V

    .line 113
    .line 114
    .line 115
    goto :goto_1

    .line 116
    :cond_2
    const-string v2, "surfaceView"

    .line 117
    .line 118
    invoke-static {v2}, Lag1;->j(Ljava/lang/String;)V

    .line 119
    .line 120
    .line 121
    const/4 v2, 0x0

    .line 122
    throw v2

    .line 123
    :cond_3
    :goto_1
    invoke-virtual {v2}, Landroid/media/MediaPlayer;->prepareAsync()V
    :try_end_0
    .catch Ljava/io/IOException; {:try_start_0 .. :try_end_0} :catch_2
    .catch Ljava/lang/IllegalArgumentException; {:try_start_0 .. :try_end_0} :catch_1
    .catch Ljava/lang/Exception; {:try_start_0 .. :try_end_0} :catch_0

    .line 124
    .line 125
    .line 126
    return-void

    .line 127
    :catch_0
    move-exception v0

    .line 128
    const-string v2, "media prepare could not start"

    .line 129
    .line 130
    invoke-static {v1, v2, v0}, Landroid/util/Log;->w(Ljava/lang/String;Ljava/lang/String;Ljava/lang/Throwable;)I

    .line 131
    .line 132
    .line 133
    const-string v0, "media_open_failed"

    .line 134
    .line 135
    invoke-direct {p0, v0}, Lcom/dsh/mobile/MediaPlayerActivity;->handlePlaybackFailure(Ljava/lang/String;)V

    .line 136
    .line 137
    .line 138
    goto :goto_2

    .line 139
    :catch_1
    move-exception v2

    .line 140
    const-string v3, "media source rejected"

    .line 141
    .line 142
    invoke-static {v1, v3, v2}, Landroid/util/Log;->w(Ljava/lang/String;Ljava/lang/String;Ljava/lang/Throwable;)I

    .line 143
    .line 144
    .line 145
    invoke-direct {p0, v0}, Lcom/dsh/mobile/MediaPlayerActivity;->handlePlaybackFailure(Ljava/lang/String;)V

    .line 146
    .line 147
    .line 148
    goto :goto_2

    .line 149
    :catch_2
    move-exception v2

    .line 150
    const-string v3, "media source unreadable"

    .line 151
    .line 152
    invoke-static {v1, v3, v2}, Landroid/util/Log;->w(Ljava/lang/String;Ljava/lang/String;Ljava/lang/Throwable;)I

    .line 153
    .line 154
    .line 155
    invoke-direct {p0, v0}, Lcom/dsh/mobile/MediaPlayerActivity;->handlePlaybackFailure(Ljava/lang/String;)V

    .line 156
    .line 157
    .line 158
    :goto_2
    return-void
.end method

.method private static final createPlayer$lambda$0(Lcom/dsh/mobile/MediaPlayerActivity;Landroid/media/MediaPlayer;)V
    .locals 0

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    invoke-direct {p0, p1}, Lcom/dsh/mobile/MediaPlayerActivity;->onPrepared(Landroid/media/MediaPlayer;)V

    .line 5
    .line 6
    .line 7
    return-void
.end method

.method private static final createPlayer$lambda$1(Lcom/dsh/mobile/MediaPlayerActivity;Landroid/media/MediaPlayer;)V
    .locals 0

    .line 1
    invoke-direct {p0}, Lcom/dsh/mobile/MediaPlayerActivity;->onCompletion()V

    .line 2
    .line 3
    .line 4
    return-void
.end method

.method private static final createPlayer$lambda$2(Lcom/dsh/mobile/MediaPlayerActivity;Landroid/media/MediaPlayer;II)Z
    .locals 0

    .line 1
    invoke-direct {p0, p3}, Lcom/dsh/mobile/MediaPlayerActivity;->handlePlayerError(I)Z

    .line 2
    .line 3
    .line 4
    move-result p0

    .line 5
    return p0
.end method

.method private static final createPlayer$lambda$3(Lcom/dsh/mobile/MediaPlayerActivity;Landroid/media/MediaPlayer;II)V
    .locals 0

    .line 1
    iput p2, p0, Lcom/dsh/mobile/MediaPlayerActivity;->videoWidth:I

    .line 2
    .line 3
    iput p3, p0, Lcom/dsh/mobile/MediaPlayerActivity;->videoHeight:I

    .line 4
    .line 5
    invoke-direct {p0}, Lcom/dsh/mobile/MediaPlayerActivity;->layoutVideo()V

    .line 6
    .line 7
    .line 8
    return-void
.end method

.method private final currentFraction()F
    .locals 2

    .line 1
    iget v0, p0, Lcom/dsh/mobile/MediaPlayerActivity;->durationMs:I

    .line 2
    .line 3
    const/4 v1, 0x0

    .line 4
    if-gtz v0, :cond_0

    .line 5
    .line 6
    return v1

    .line 7
    :cond_0
    invoke-direct {p0}, Lcom/dsh/mobile/MediaPlayerActivity;->currentPositionOrStart()I

    .line 8
    .line 9
    .line 10
    move-result v0

    .line 11
    int-to-float v0, v0

    .line 12
    iget p0, p0, Lcom/dsh/mobile/MediaPlayerActivity;->durationMs:I

    .line 13
    .line 14
    int-to-float p0, p0

    .line 15
    div-float/2addr v0, p0

    .line 16
    const/high16 p0, 0x3f800000    # 1.0f

    .line 17
    .line 18
    invoke-static {v0, v1, p0}, Lhw3;->b(FFF)F

    .line 19
    .line 20
    .line 21
    move-result p0

    .line 22
    return p0
.end method

.method private final currentPositionOrStart()I
    .locals 2

    .line 1
    iget-object v0, p0, Lcom/dsh/mobile/MediaPlayerActivity;->player:Landroid/media/MediaPlayer;

    .line 2
    .line 3
    if-eqz v0, :cond_0

    .line 4
    .line 5
    iget-boolean v1, p0, Lcom/dsh/mobile/MediaPlayerActivity;->prepared:Z

    .line 6
    .line 7
    if-eqz v1, :cond_0

    .line 8
    .line 9
    :try_start_0
    invoke-virtual {v0}, Landroid/media/MediaPlayer;->getCurrentPosition()I

    .line 10
    .line 11
    .line 12
    move-result p0
    :try_end_0
    .catch Ljava/lang/Exception; {:try_start_0 .. :try_end_0} :catch_0

    .line 13
    return p0

    .line 14
    :catch_0
    iget p0, p0, Lcom/dsh/mobile/MediaPlayerActivity;->startAtMs:I

    .line 15
    .line 16
    return p0

    .line 17
    :cond_0
    iget p0, p0, Lcom/dsh/mobile/MediaPlayerActivity;->startAtMs:I

    .line 18
    .line 19
    return p0
.end method

.method public static synthetic d(Lcom/dsh/mobile/MediaPlayerActivity;Landroid/view/View;)V
    .locals 0

    .line 1
    invoke-static {p0, p1}, Lcom/dsh/mobile/MediaPlayerActivity;->buildTopBar$lambda$1$1(Lcom/dsh/mobile/MediaPlayerActivity;Landroid/view/View;)V

    .line 2
    .line 3
    .line 4
    return-void
.end method

.method private final dp(I)I
    .locals 0

    .line 1
    int-to-float p1, p1

    .line 2
    invoke-virtual {p0}, Landroid/content/Context;->getResources()Landroid/content/res/Resources;

    .line 3
    .line 4
    .line 5
    move-result-object p0

    .line 6
    invoke-virtual {p0}, Landroid/content/res/Resources;->getDisplayMetrics()Landroid/util/DisplayMetrics;

    .line 7
    .line 8
    .line 9
    move-result-object p0

    .line 10
    iget p0, p0, Landroid/util/DisplayMetrics;->density:F

    .line 11
    .line 12
    mul-float/2addr p1, p0

    .line 13
    invoke-static {p1}, Lhj3;->b(F)I

    .line 14
    .line 15
    .line 16
    move-result p0

    .line 17
    return p0
.end method

.method public static synthetic e(Ljava/lang/String;Lcom/dsh/mobile/MediaPlayerActivity;JJ)V
    .locals 0

    .line 1
    invoke-static/range {p0 .. p5}, Lcom/dsh/mobile/MediaPlayerActivity;->onRangeSupplied$lambda$0(Ljava/lang/String;Lcom/dsh/mobile/MediaPlayerActivity;JJ)V

    .line 2
    .line 3
    .line 4
    return-void
.end method

.method private final endScrub(F)V
    .locals 4

    .line 1
    const/4 v0, 0x0

    .line 2
    iput-boolean v0, p0, Lcom/dsh/mobile/MediaPlayerActivity;->scrubbing:Z

    .line 3
    .line 4
    iget-object v0, p0, Lcom/dsh/mobile/MediaPlayerActivity;->hintView:Landroid/widget/TextView;

    .line 5
    .line 6
    const/4 v1, 0x0

    .line 7
    const-string v2, "hintView"

    .line 8
    .line 9
    if-eqz v0, :cond_1

    .line 10
    .line 11
    const/16 v3, 0x8

    .line 12
    .line 13
    invoke-virtual {v0, v3}, Landroid/view/View;->setVisibility(I)V

    .line 14
    .line 15
    .line 16
    iget-object v0, p0, Lcom/dsh/mobile/MediaPlayerActivity;->hintView:Landroid/widget/TextView;

    .line 17
    .line 18
    if-eqz v0, :cond_0

    .line 19
    .line 20
    const/4 v1, 0x0

    .line 21
    invoke-virtual {v0, v1}, Landroid/view/View;->setTranslationX(F)V

    .line 22
    .line 23
    .line 24
    invoke-direct {p0, p1}, Lcom/dsh/mobile/MediaPlayerActivity;->seekToFraction(F)V

    .line 25
    .line 26
    .line 27
    invoke-direct {p0}, Lcom/dsh/mobile/MediaPlayerActivity;->startTicker()V

    .line 28
    .line 29
    .line 30
    invoke-direct {p0}, Lcom/dsh/mobile/MediaPlayerActivity;->scheduleHide()V

    .line 31
    .line 32
    .line 33
    return-void

    .line 34
    :cond_0
    invoke-static {v2}, Lag1;->j(Ljava/lang/String;)V

    .line 35
    .line 36
    .line 37
    throw v1

    .line 38
    :cond_1
    invoke-static {v2}, Lag1;->j(Ljava/lang/String;)V

    .line 39
    .line 40
    .line 41
    throw v1
.end method

.method private final ensureMediaChannel()V
    .locals 1

    .line 1
    sget-object v0, Lcom/dsh/mobile/MediaPlaybackNotification;->INSTANCE:Lcom/dsh/mobile/MediaPlaybackNotification;

    .line 2
    .line 3
    invoke-virtual {v0, p0}, Lcom/dsh/mobile/MediaPlaybackNotification;->ensureChannel(Landroid/content/Context;)V

    .line 4
    .line 5
    .line 6
    return-void
.end method

.method private final ensureMediaSession()V
    .locals 2

    .line 1
    iget-boolean v0, p0, Lcom/dsh/mobile/MediaPlayerActivity;->backgroundAudio:Z

    .line 2
    .line 3
    if-eqz v0, :cond_0

    .line 4
    .line 5
    iget-object v0, p0, Lcom/dsh/mobile/MediaPlayerActivity;->mediaSession:Landroid/media/session/MediaSession;

    .line 6
    .line 7
    if-eqz v0, :cond_1

    .line 8
    .line 9
    :cond_0
    return-void

    .line 10
    :cond_1
    :try_start_0
    invoke-direct {p0}, Lcom/dsh/mobile/MediaPlayerActivity;->ensureMediaChannel()V

    .line 11
    .line 12
    .line 13
    new-instance v0, Landroid/media/session/MediaSession;

    .line 14
    .line 15
    const-string v1, "DSHMediaPlayer"

    .line 16
    .line 17
    invoke-direct {v0, p0, v1}, Landroid/media/session/MediaSession;-><init>(Landroid/content/Context;Ljava/lang/String;)V

    .line 18
    .line 19
    .line 20
    new-instance v1, Lcom/dsh/mobile/MediaPlayerActivity$ensureMediaSession$1;

    .line 21
    .line 22
    invoke-direct {v1, p0}, Lcom/dsh/mobile/MediaPlayerActivity$ensureMediaSession$1;-><init>(Lcom/dsh/mobile/MediaPlayerActivity;)V

    .line 23
    .line 24
    .line 25
    invoke-virtual {v0, v1}, Landroid/media/session/MediaSession;->setCallback(Landroid/media/session/MediaSession$Callback;)V

    .line 26
    .line 27
    .line 28
    const/4 v1, 0x3

    .line 29
    invoke-virtual {v0, v1}, Landroid/media/session/MediaSession;->setFlags(I)V

    .line 30
    .line 31
    .line 32
    const/4 v1, 0x1

    .line 33
    invoke-virtual {v0, v1}, Landroid/media/session/MediaSession;->setActive(Z)V

    .line 34
    .line 35
    .line 36
    iput-object v0, p0, Lcom/dsh/mobile/MediaPlayerActivity;->mediaSession:Landroid/media/session/MediaSession;

    .line 37
    .line 38
    invoke-direct {p0}, Lcom/dsh/mobile/MediaPlayerActivity;->updateMediaSession()V
    :try_end_0
    .catch Ljava/lang/Exception; {:try_start_0 .. :try_end_0} :catch_0

    .line 39
    .line 40
    .line 41
    return-void

    .line 42
    :catch_0
    move-exception p0

    .line 43
    const-string v0, "MediaPlayerActivity"

    .line 44
    .line 45
    const-string v1, "media session unavailable"

    .line 46
    .line 47
    invoke-static {v0, v1, p0}, Landroid/util/Log;->w(Ljava/lang/String;Ljava/lang/String;Ljava/lang/Throwable;)I

    .line 48
    .line 49
    .line 50
    return-void
.end method

.method private final ensurePlaybackService()V
    .locals 8

    .line 1
    iget-boolean v0, p0, Lcom/dsh/mobile/MediaPlayerActivity;->backgroundAudio:Z

    .line 2
    .line 3
    if-eqz v0, :cond_0

    .line 4
    .line 5
    iget-boolean v0, p0, Lcom/dsh/mobile/MediaPlayerActivity;->isVideo:Z

    .line 6
    .line 7
    if-nez v0, :cond_0

    .line 8
    .line 9
    iget-boolean v0, p0, Lcom/dsh/mobile/MediaPlayerActivity;->playbackServiceActive:Z

    .line 10
    .line 11
    if-nez v0, :cond_0

    .line 12
    .line 13
    invoke-direct {p0}, Lcom/dsh/mobile/MediaPlayerActivity;->buildMediaNotification()Landroid/app/Notification;

    .line 14
    .line 15
    .line 16
    move-result-object v3

    .line 17
    if-eqz v3, :cond_0

    .line 18
    .line 19
    sget-object v1, Lcom/dsh/mobile/MediaPlaybackService;->Companion:Lcom/dsh/mobile/MediaPlaybackService$Companion;

    .line 20
    .line 21
    const/16 v6, 0xc

    .line 22
    .line 23
    const/4 v7, 0x0

    .line 24
    const/4 v4, 0x0

    .line 25
    const/4 v5, 0x0

    .line 26
    move-object v2, p0

    .line 27
    invoke-static/range {v1 .. v7}, Lcom/dsh/mobile/MediaPlaybackService$Companion;->start$default(Lcom/dsh/mobile/MediaPlaybackService$Companion;Landroid/content/Context;Landroid/app/Notification;Ljava/lang/String;IILjava/lang/Object;)Z

    .line 28
    .line 29
    .line 30
    move-result p0

    .line 31
    iput-boolean p0, v2, Lcom/dsh/mobile/MediaPlayerActivity;->playbackServiceActive:Z

    .line 32
    .line 33
    if-nez p0, :cond_0

    .line 34
    .line 35
    const-string p0, "MediaPlayerActivity"

    .line 36
    .line 37
    const-string v0, "media foreground service unavailable; playing without it"

    .line 38
    .line 39
    invoke-static {p0, v0}, Landroid/util/Log;->w(Ljava/lang/String;Ljava/lang/String;)I

    .line 40
    .line 41
    .line 42
    :cond_0
    return-void
.end method

.method public static synthetic f(Lcom/dsh/mobile/MediaPlayerActivity;Landroid/media/MediaPlayer;)V
    .locals 0

    .line 1
    invoke-static {p0, p1}, Lcom/dsh/mobile/MediaPlayerActivity;->createPlayer$lambda$0(Lcom/dsh/mobile/MediaPlayerActivity;Landroid/media/MediaPlayer;)V

    .line 2
    .line 3
    .line 4
    return-void
.end method

.method private final failBeforeOpen(Ljava/lang/String;)V
    .locals 1

    .line 1
    const/4 v0, 0x1

    .line 2
    iput-boolean v0, p0, Lcom/dsh/mobile/MediaPlayerActivity;->failed:Z

    .line 3
    .line 4
    const/4 v0, 0x0

    .line 5
    iput-boolean v0, p0, Lcom/dsh/mobile/MediaPlayerActivity;->playing:Z

    .line 6
    .line 7
    invoke-direct {p0}, Lcom/dsh/mobile/MediaPlayerActivity;->stopTicker()V

    .line 8
    .line 9
    .line 10
    invoke-direct {p0}, Lcom/dsh/mobile/MediaPlayerActivity;->cancelAutoHide()V

    .line 11
    .line 12
    .line 13
    invoke-direct {p0, v0}, Lcom/dsh/mobile/MediaPlayerActivity;->keepScreenOn(Z)V

    .line 14
    .line 15
    .line 16
    invoke-direct {p0}, Lcom/dsh/mobile/MediaPlayerActivity;->abandonAudioFocus()V

    .line 17
    .line 18
    .line 19
    iget-object v0, p0, Lcom/dsh/mobile/MediaPlayerActivity;->sink:Lcom/dsh/mobile/MediaPlayerActivity$PageEvents;

    .line 20
    .line 21
    if-eqz v0, :cond_0

    .line 22
    .line 23
    invoke-interface {v0, p1}, Lcom/dsh/mobile/MediaPlayerActivity$PageEvents;->onOpenFailed(Ljava/lang/String;)V

    .line 24
    .line 25
    .line 26
    :cond_0
    invoke-virtual {p0}, Landroid/app/Activity;->finish()V

    .line 27
    .line 28
    .line 29
    return-void
.end method

.method private static final focusListener$lambda$0(Lcom/dsh/mobile/MediaPlayerActivity;I)V
    .locals 1

    .line 1
    const/4 v0, -0x3

    .line 2
    if-eq p1, v0, :cond_0

    .line 3
    .line 4
    const/4 v0, -0x2

    .line 5
    if-eq p1, v0, :cond_0

    .line 6
    .line 7
    const/4 v0, -0x1

    .line 8
    if-eq p1, v0, :cond_0

    .line 9
    .line 10
    return-void

    .line 11
    :cond_0
    const/4 p1, 0x0

    .line 12
    iput-boolean p1, p0, Lcom/dsh/mobile/MediaPlayerActivity;->focusHeld:Z

    .line 13
    .line 14
    new-instance p1, Lxp1;

    .line 15
    .line 16
    const/4 v0, 0x2

    .line 17
    invoke-direct {p1, p0, v0}, Lxp1;-><init>(Lcom/dsh/mobile/MediaPlayerActivity;B)V

    .line 18
    .line 19
    .line 20
    invoke-virtual {p0, p1}, Landroid/app/Activity;->runOnUiThread(Ljava/lang/Runnable;)V

    .line 21
    .line 22
    .line 23
    return-void
.end method

.method private static final focusListener$lambda$0$0(Lcom/dsh/mobile/MediaPlayerActivity;)V
    .locals 0

    .line 1
    invoke-direct {p0}, Lcom/dsh/mobile/MediaPlayerActivity;->pausePlayback()V

    .line 2
    .line 3
    .line 4
    return-void
.end method

.method private final formatTime(J)Ljava/lang/String;
    .locals 8

    .line 1
    const-wide/16 v0, 0x0

    .line 2
    .line 3
    cmp-long p0, p1, v0

    .line 4
    .line 5
    if-gez p0, :cond_0

    .line 6
    .line 7
    const-string p0, "--:--"

    .line 8
    .line 9
    return-object p0

    .line 10
    :cond_0
    const-wide/16 v2, 0x3e8

    .line 11
    .line 12
    div-long/2addr p1, v2

    .line 13
    const-wide/16 v2, 0xe10

    .line 14
    .line 15
    div-long v4, p1, v2

    .line 16
    .line 17
    rem-long v2, p1, v2

    .line 18
    .line 19
    const-wide/16 v6, 0x3c

    .line 20
    .line 21
    div-long/2addr v2, v6

    .line 22
    rem-long/2addr p1, v6

    .line 23
    cmp-long p0, v4, v0

    .line 24
    .line 25
    if-lez p0, :cond_1

    .line 26
    .line 27
    sget-object p0, Ljava/util/Locale;->US:Ljava/util/Locale;

    .line 28
    .line 29
    invoke-static {v4, v5}, Ljava/lang/Long;->valueOf(J)Ljava/lang/Long;

    .line 30
    .line 31
    .line 32
    move-result-object v0

    .line 33
    invoke-static {v2, v3}, Ljava/lang/Long;->valueOf(J)Ljava/lang/Long;

    .line 34
    .line 35
    .line 36
    move-result-object v1

    .line 37
    invoke-static {p1, p2}, Ljava/lang/Long;->valueOf(J)Ljava/lang/Long;

    .line 38
    .line 39
    .line 40
    move-result-object p1

    .line 41
    filled-new-array {v0, v1, p1}, [Ljava/lang/Object;

    .line 42
    .line 43
    .line 44
    move-result-object p1

    .line 45
    const/4 p2, 0x3

    .line 46
    invoke-static {p1, p2}, Ljava/util/Arrays;->copyOf([Ljava/lang/Object;I)[Ljava/lang/Object;

    .line 47
    .line 48
    .line 49
    move-result-object p1

    .line 50
    const-string p2, "%d:%02d:%02d"

    .line 51
    .line 52
    invoke-static {p0, p2, p1}, Ljava/lang/String;->format(Ljava/util/Locale;Ljava/lang/String;[Ljava/lang/Object;)Ljava/lang/String;

    .line 53
    .line 54
    .line 55
    move-result-object p0

    .line 56
    return-object p0

    .line 57
    :cond_1
    sget-object p0, Ljava/util/Locale;->US:Ljava/util/Locale;

    .line 58
    .line 59
    invoke-static {v2, v3}, Ljava/lang/Long;->valueOf(J)Ljava/lang/Long;

    .line 60
    .line 61
    .line 62
    move-result-object v0

    .line 63
    invoke-static {p1, p2}, Ljava/lang/Long;->valueOf(J)Ljava/lang/Long;

    .line 64
    .line 65
    .line 66
    move-result-object p1

    .line 67
    filled-new-array {v0, p1}, [Ljava/lang/Object;

    .line 68
    .line 69
    .line 70
    move-result-object p1

    .line 71
    const/4 p2, 0x2

    .line 72
    invoke-static {p1, p2}, Ljava/util/Arrays;->copyOf([Ljava/lang/Object;I)[Ljava/lang/Object;

    .line 73
    .line 74
    .line 75
    move-result-object p1

    .line 76
    const-string p2, "%02d:%02d"

    .line 77
    .line 78
    invoke-static {p0, p2, p1}, Ljava/lang/String;->format(Ljava/util/Locale;Ljava/lang/String;[Ljava/lang/Object;)Ljava/lang/String;

    .line 79
    .line 80
    .line 81
    move-result-object p0

    .line 82
    return-object p0
.end method

.method public static synthetic g(Lcom/dsh/mobile/MediaPlayerActivity;)V
    .locals 0

    .line 1
    invoke-static {p0}, Lcom/dsh/mobile/MediaPlayerActivity;->hideRunnable$lambda$0(Lcom/dsh/mobile/MediaPlayerActivity;)V

    .line 2
    .line 3
    .line 4
    return-void
.end method

.method public static synthetic h(Lcom/dsh/mobile/MediaPlayerActivity;Landroid/media/MediaPlayer;II)V
    .locals 0

    .line 1
    invoke-static {p0, p1, p2, p3}, Lcom/dsh/mobile/MediaPlayerActivity;->createPlayer$lambda$3(Lcom/dsh/mobile/MediaPlayerActivity;Landroid/media/MediaPlayer;II)V

    .line 2
    .line 3
    .line 4
    return-void
.end method

.method private final handlePlaybackFailure(Ljava/lang/String;)V
    .locals 6

    .line 1
    iget-boolean v0, p0, Lcom/dsh/mobile/MediaPlayerActivity;->failed:Z

    .line 2
    .line 3
    if-eqz v0, :cond_0

    .line 4
    .line 5
    return-void

    .line 6
    :cond_0
    iget-boolean v0, p0, Lcom/dsh/mobile/MediaPlayerActivity;->opened:Z

    .line 7
    .line 8
    if-nez v0, :cond_1

    .line 9
    .line 10
    invoke-direct {p0, p1}, Lcom/dsh/mobile/MediaPlayerActivity;->failBeforeOpen(Ljava/lang/String;)V

    .line 11
    .line 12
    .line 13
    return-void

    .line 14
    :cond_1
    invoke-direct {p0}, Lcom/dsh/mobile/MediaPlayerActivity;->currentPositionOrStart()I

    .line 15
    .line 16
    .line 17
    move-result v0

    .line 18
    iput v0, p0, Lcom/dsh/mobile/MediaPlayerActivity;->startAtMs:I

    .line 19
    .line 20
    invoke-direct {p0, v0}, Lcom/dsh/mobile/MediaPlayerActivity;->storeResumePosition(I)V

    .line 21
    .line 22
    .line 23
    invoke-direct {p0}, Lcom/dsh/mobile/MediaPlayerActivity;->updateProgress()V

    .line 24
    .line 25
    .line 26
    const/4 v0, 0x0

    .line 27
    iput-boolean v0, p0, Lcom/dsh/mobile/MediaPlayerActivity;->playing:Z

    .line 28
    .line 29
    const/4 v1, 0x1

    .line 30
    iput-boolean v1, p0, Lcom/dsh/mobile/MediaPlayerActivity;->failed:Z

    .line 31
    .line 32
    invoke-direct {p0}, Lcom/dsh/mobile/MediaPlayerActivity;->stopCaptionTicker()V

    .line 33
    .line 34
    .line 35
    const-wide/16 v2, 0x0

    .line 36
    .line 37
    const/4 v4, 0x0

    .line 38
    invoke-static {p0, v2, v3, v1, v4}, Lcom/dsh/mobile/MediaPlayerActivity;->updateCaption$default(Lcom/dsh/mobile/MediaPlayerActivity;JILjava/lang/Object;)V

    .line 39
    .line 40
    .line 41
    invoke-direct {p0}, Lcom/dsh/mobile/MediaPlayerActivity;->abandonAudioFocus()V

    .line 42
    .line 43
    .line 44
    invoke-direct {p0, v0}, Lcom/dsh/mobile/MediaPlayerActivity;->keepScreenOn(Z)V

    .line 45
    .line 46
    .line 47
    invoke-direct {p0}, Lcom/dsh/mobile/MediaPlayerActivity;->stopTicker()V

    .line 48
    .line 49
    .line 50
    invoke-direct {p0}, Lcom/dsh/mobile/MediaPlayerActivity;->cancelAutoHide()V

    .line 51
    .line 52
    .line 53
    invoke-direct {p0}, Lcom/dsh/mobile/MediaPlayerActivity;->stopPlaybackService()V

    .line 54
    .line 55
    .line 56
    iget-object v1, p0, Lcom/dsh/mobile/MediaPlayerActivity;->loadingView:Landroid/widget/TextView;

    .line 57
    .line 58
    if-eqz v1, :cond_8

    .line 59
    .line 60
    const/16 v2, 0x8

    .line 61
    .line 62
    invoke-virtual {v1, v2}, Landroid/view/View;->setVisibility(I)V

    .line 63
    .line 64
    .line 65
    iget-object v1, p0, Lcom/dsh/mobile/MediaPlayerActivity;->playToggle:Lcom/dsh/mobile/MediaPlayerActivity$PlayToggle;

    .line 66
    .line 67
    if-eqz v1, :cond_7

    .line 68
    .line 69
    invoke-virtual {v1, v2}, Landroid/view/View;->setVisibility(I)V

    .line 70
    .line 71
    .line 72
    iget-object v1, p0, Lcom/dsh/mobile/MediaPlayerActivity;->failureText:Landroid/widget/TextView;

    .line 73
    .line 74
    const-string v3, "failureText"

    .line 75
    .line 76
    if-eqz v1, :cond_6

    .line 77
    .line 78
    const-string v5, "media_unsupported"

    .line 79
    .line 80
    invoke-static {p1, v5}, Lag1;->b(Ljava/lang/Object;Ljava/lang/Object;)Z

    .line 81
    .line 82
    .line 83
    move-result p1

    .line 84
    if-eqz p1, :cond_2

    .line 85
    .line 86
    iget-object p1, p0, Lcom/dsh/mobile/MediaPlayerActivity;->unsupportedLabel:Ljava/lang/String;

    .line 87
    .line 88
    goto :goto_0

    .line 89
    :cond_2
    iget-object p1, p0, Lcom/dsh/mobile/MediaPlayerActivity;->failedLabel:Ljava/lang/String;

    .line 90
    .line 91
    :goto_0
    invoke-virtual {v1, p1}, Landroid/widget/TextView;->setText(Ljava/lang/CharSequence;)V

    .line 92
    .line 93
    .line 94
    iget-object p1, p0, Lcom/dsh/mobile/MediaPlayerActivity;->failureText:Landroid/widget/TextView;

    .line 95
    .line 96
    if-eqz p1, :cond_5

    .line 97
    .line 98
    if-eqz p1, :cond_5

    .line 99
    .line 100
    invoke-virtual {p1}, Landroid/widget/TextView;->getText()Ljava/lang/CharSequence;

    .line 101
    .line 102
    .line 103
    move-result-object v1

    .line 104
    invoke-virtual {v1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 105
    .line 106
    .line 107
    invoke-interface {v1}, Ljava/lang/CharSequence;->length()I

    .line 108
    .line 109
    .line 110
    move-result v1

    .line 111
    if-eqz v1, :cond_3

    .line 112
    .line 113
    move v2, v0

    .line 114
    :cond_3
    invoke-virtual {p1, v2}, Landroid/view/View;->setVisibility(I)V

    .line 115
    .line 116
    .line 117
    iget-object p1, p0, Lcom/dsh/mobile/MediaPlayerActivity;->failureGroup:Landroid/widget/LinearLayout;

    .line 118
    .line 119
    if-eqz p1, :cond_4

    .line 120
    .line 121
    invoke-virtual {p1, v0}, Landroid/view/View;->setVisibility(I)V

    .line 122
    .line 123
    .line 124
    invoke-direct {p0, v0}, Lcom/dsh/mobile/MediaPlayerActivity;->showControls(Z)V

    .line 125
    .line 126
    .line 127
    invoke-direct {p0}, Lcom/dsh/mobile/MediaPlayerActivity;->releasePlayer()V

    .line 128
    .line 129
    .line 130
    invoke-direct {p0}, Lcom/dsh/mobile/MediaPlayerActivity;->updateMediaSession()V

    .line 131
    .line 132
    .line 133
    return-void

    .line 134
    :cond_4
    const-string p0, "failureGroup"

    .line 135
    .line 136
    invoke-static {p0}, Lag1;->j(Ljava/lang/String;)V

    .line 137
    .line 138
    .line 139
    throw v4

    .line 140
    :cond_5
    invoke-static {v3}, Lag1;->j(Ljava/lang/String;)V

    .line 141
    .line 142
    .line 143
    throw v4

    .line 144
    :cond_6
    invoke-static {v3}, Lag1;->j(Ljava/lang/String;)V

    .line 145
    .line 146
    .line 147
    throw v4

    .line 148
    :cond_7
    const-string p0, "playToggle"

    .line 149
    .line 150
    invoke-static {p0}, Lag1;->j(Ljava/lang/String;)V

    .line 151
    .line 152
    .line 153
    throw v4

    .line 154
    :cond_8
    const-string p0, "loadingView"

    .line 155
    .line 156
    invoke-static {p0}, Lag1;->j(Ljava/lang/String;)V

    .line 157
    .line 158
    .line 159
    throw v4
.end method

.method private final handlePlayerError(I)Z
    .locals 1

    .line 1
    const/16 v0, -0x3f2

    .line 2
    .line 3
    if-eq p1, v0, :cond_1

    .line 4
    .line 5
    const/16 v0, -0x3ef

    .line 6
    .line 7
    if-eq p1, v0, :cond_1

    .line 8
    .line 9
    const/16 v0, -0x3ec

    .line 10
    .line 11
    if-eq p1, v0, :cond_0

    .line 12
    .line 13
    const-string p1, "media_open_failed"

    .line 14
    .line 15
    goto :goto_0

    .line 16
    :cond_0
    const-string p1, "media_bad_path"

    .line 17
    .line 18
    goto :goto_0

    .line 19
    :cond_1
    const-string p1, "media_unsupported"

    .line 20
    .line 21
    :goto_0
    invoke-direct {p0, p1}, Lcom/dsh/mobile/MediaPlayerActivity;->handlePlaybackFailure(Ljava/lang/String;)V

    .line 22
    .line 23
    .line 24
    const/4 p0, 0x1

    .line 25
    return p0
.end method

.method private final hideControls()V
    .locals 3

    .line 1
    iget-boolean v0, p0, Lcom/dsh/mobile/MediaPlayerActivity;->controlsVisible:Z

    .line 2
    .line 3
    if-eqz v0, :cond_1

    .line 4
    .line 5
    iget-boolean v0, p0, Lcom/dsh/mobile/MediaPlayerActivity;->prepared:Z

    .line 6
    .line 7
    if-eqz v0, :cond_1

    .line 8
    .line 9
    iget-boolean v0, p0, Lcom/dsh/mobile/MediaPlayerActivity;->failed:Z

    .line 10
    .line 11
    if-nez v0, :cond_1

    .line 12
    .line 13
    iget-boolean v0, p0, Lcom/dsh/mobile/MediaPlayerActivity;->scrubbing:Z

    .line 14
    .line 15
    if-nez v0, :cond_1

    .line 16
    .line 17
    const/4 v0, 0x0

    .line 18
    iput-boolean v0, p0, Lcom/dsh/mobile/MediaPlayerActivity;->controlsVisible:Z

    .line 19
    .line 20
    invoke-direct {p0}, Lcom/dsh/mobile/MediaPlayerActivity;->stopTicker()V

    .line 21
    .line 22
    .line 23
    invoke-direct {p0}, Lcom/dsh/mobile/MediaPlayerActivity;->cancelAutoHide()V

    .line 24
    .line 25
    .line 26
    iget-object v0, p0, Lcom/dsh/mobile/MediaPlayerActivity;->controls:Landroid/widget/FrameLayout;

    .line 27
    .line 28
    if-eqz v0, :cond_0

    .line 29
    .line 30
    invoke-virtual {v0}, Landroid/view/View;->animate()Landroid/view/ViewPropertyAnimator;

    .line 31
    .line 32
    .line 33
    move-result-object v0

    .line 34
    const/4 v1, 0x0

    .line 35
    invoke-virtual {v0, v1}, Landroid/view/ViewPropertyAnimator;->alpha(F)Landroid/view/ViewPropertyAnimator;

    .line 36
    .line 37
    .line 38
    move-result-object v0

    .line 39
    const-wide/16 v1, 0xb4

    .line 40
    .line 41
    invoke-virtual {v0, v1, v2}, Landroid/view/ViewPropertyAnimator;->setDuration(J)Landroid/view/ViewPropertyAnimator;

    .line 42
    .line 43
    .line 44
    move-result-object v0

    .line 45
    new-instance v1, Lxp1;

    .line 46
    .line 47
    const/4 v2, 0x1

    .line 48
    invoke-direct {v1, p0, v2}, Lxp1;-><init>(Lcom/dsh/mobile/MediaPlayerActivity;B)V

    .line 49
    .line 50
    .line 51
    invoke-virtual {v0, v1}, Landroid/view/ViewPropertyAnimator;->withEndAction(Ljava/lang/Runnable;)Landroid/view/ViewPropertyAnimator;

    .line 52
    .line 53
    .line 54
    return-void

    .line 55
    :cond_0
    const-string p0, "controls"

    .line 56
    .line 57
    invoke-static {p0}, Lag1;->j(Ljava/lang/String;)V

    .line 58
    .line 59
    .line 60
    const/4 p0, 0x0

    .line 61
    throw p0

    .line 62
    :cond_1
    return-void
.end method

.method private static final hideControls$lambda$0(Lcom/dsh/mobile/MediaPlayerActivity;)V
    .locals 1

    .line 1
    iget-boolean v0, p0, Lcom/dsh/mobile/MediaPlayerActivity;->controlsVisible:Z

    .line 2
    .line 3
    if-nez v0, :cond_1

    .line 4
    .line 5
    iget-object p0, p0, Lcom/dsh/mobile/MediaPlayerActivity;->controls:Landroid/widget/FrameLayout;

    .line 6
    .line 7
    if-eqz p0, :cond_0

    .line 8
    .line 9
    const/16 v0, 0x8

    .line 10
    .line 11
    invoke-virtual {p0, v0}, Landroid/view/View;->setVisibility(I)V

    .line 12
    .line 13
    .line 14
    return-void

    .line 15
    :cond_0
    const-string p0, "controls"

    .line 16
    .line 17
    invoke-static {p0}, Lag1;->j(Ljava/lang/String;)V

    .line 18
    .line 19
    .line 20
    const/4 p0, 0x0

    .line 21
    throw p0

    .line 22
    :cond_1
    return-void
.end method

.method private static final hideRunnable$lambda$0(Lcom/dsh/mobile/MediaPlayerActivity;)V
    .locals 1

    .line 1
    iget-boolean v0, p0, Lcom/dsh/mobile/MediaPlayerActivity;->playing:Z

    .line 2
    .line 3
    if-eqz v0, :cond_0

    .line 4
    .line 5
    iget-boolean v0, p0, Lcom/dsh/mobile/MediaPlayerActivity;->scrubbing:Z

    .line 6
    .line 7
    if-nez v0, :cond_0

    .line 8
    .line 9
    invoke-direct {p0}, Lcom/dsh/mobile/MediaPlayerActivity;->hideControls()V

    .line 10
    .line 11
    .line 12
    :cond_0
    return-void
.end method

.method public static synthetic i(Lcom/dsh/mobile/MediaPlayerActivity;Landroid/media/MediaPlayer;II)Z
    .locals 0

    .line 1
    invoke-static {p0, p1, p2, p3}, Lcom/dsh/mobile/MediaPlayerActivity;->createPlayer$lambda$2(Lcom/dsh/mobile/MediaPlayerActivity;Landroid/media/MediaPlayer;II)Z

    .line 2
    .line 3
    .line 4
    move-result p0

    .line 5
    return p0
.end method

.method public static synthetic j(Lcom/dsh/mobile/MediaPlayerActivity;F)Ln13;
    .locals 0

    .line 1
    invoke-static {p0, p1}, Lcom/dsh/mobile/MediaPlayerActivity;->buildBottomBar$lambda$0$1(Lcom/dsh/mobile/MediaPlayerActivity;F)Ln13;

    .line 2
    .line 3
    .line 4
    move-result-object p0

    .line 5
    return-object p0
.end method

.method public static synthetic k(Lcom/dsh/mobile/MediaPlayerActivity;Landroid/widget/TextView;Landroid/view/View;IIIIIIII)V
    .locals 0

    .line 1
    invoke-static/range {p0 .. p10}, Lcom/dsh/mobile/MediaPlayerActivity;->buildCaptionLayer$lambda$1(Lcom/dsh/mobile/MediaPlayerActivity;Landroid/widget/TextView;Landroid/view/View;IIIIIIII)V

    .line 2
    .line 3
    .line 4
    return-void
.end method

.method private final keepScreenOn(Z)V
    .locals 1

    .line 1
    const/16 v0, 0x80

    .line 2
    .line 3
    if-eqz p1, :cond_0

    .line 4
    .line 5
    invoke-virtual {p0}, Landroid/app/Activity;->getWindow()Landroid/view/Window;

    .line 6
    .line 7
    .line 8
    move-result-object p0

    .line 9
    invoke-virtual {p0, v0}, Landroid/view/Window;->addFlags(I)V

    .line 10
    .line 11
    .line 12
    return-void

    .line 13
    :cond_0
    invoke-virtual {p0}, Landroid/app/Activity;->getWindow()Landroid/view/Window;

    .line 14
    .line 15
    .line 16
    move-result-object p0

    .line 17
    invoke-virtual {p0, v0}, Landroid/view/Window;->clearFlags(I)V

    .line 18
    .line 19
    .line 20
    return-void
.end method

.method private final keyOf(Ljava/lang/String;)Ljava/lang/String;
    .locals 2

    .line 1
    invoke-interface {p1}, Ljava/lang/CharSequence;->length()I

    .line 2
    .line 3
    .line 4
    move-result p0

    .line 5
    if-nez p0, :cond_0

    .line 6
    .line 7
    const-string p0, ""

    .line 8
    .line 9
    return-object p0

    .line 10
    :cond_0
    new-instance p0, Ljava/io/File;

    .line 11
    .line 12
    invoke-direct {p0, p1}, Ljava/io/File;-><init>(Ljava/lang/String;)V

    .line 13
    .line 14
    .line 15
    invoke-virtual {p0}, Ljava/io/File;->length()J

    .line 16
    .line 17
    .line 18
    move-result-wide v0

    .line 19
    new-instance p0, Ljava/lang/StringBuilder;

    .line 20
    .line 21
    invoke-direct {p0}, Ljava/lang/StringBuilder;-><init>()V

    .line 22
    .line 23
    .line 24
    invoke-virtual {p0, p1}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 25
    .line 26
    .line 27
    const-string p1, "|"

    .line 28
    .line 29
    invoke-virtual {p0, p1}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 30
    .line 31
    .line 32
    invoke-virtual {p0, v0, v1}, Ljava/lang/StringBuilder;->append(J)Ljava/lang/StringBuilder;

    .line 33
    .line 34
    .line 35
    invoke-virtual {p0}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    .line 36
    .line 37
    .line 38
    move-result-object p0

    .line 39
    return-object p0
.end method

.method public static synthetic l(Lcom/dsh/mobile/MediaPlayerActivity;)Ln13;
    .locals 0

    .line 1
    invoke-static {p0}, Lcom/dsh/mobile/MediaPlayerActivity;->buildBottomBar$lambda$0$0(Lcom/dsh/mobile/MediaPlayerActivity;)Ln13;

    .line 2
    .line 3
    .line 4
    move-result-object p0

    .line 5
    return-object p0
.end method

.method private final layoutVideo()V
    .locals 7

    .line 1
    iget-boolean v0, p0, Lcom/dsh/mobile/MediaPlayerActivity;->isVideo:Z

    .line 2
    .line 3
    if-eqz v0, :cond_7

    .line 4
    .line 5
    iget-object v0, p0, Lcom/dsh/mobile/MediaPlayerActivity;->surfaceView:Landroid/view/SurfaceView;

    .line 6
    .line 7
    const-string v1, "surfaceView"

    .line 8
    .line 9
    const/4 v2, 0x0

    .line 10
    if-eqz v0, :cond_a

    .line 11
    .line 12
    invoke-virtual {v0}, Landroid/view/View;->getLayoutParams()Landroid/view/ViewGroup$LayoutParams;

    .line 13
    .line 14
    .line 15
    move-result-object v0

    .line 16
    instance-of v3, v0, Landroid/widget/FrameLayout$LayoutParams;

    .line 17
    .line 18
    if-eqz v3, :cond_0

    .line 19
    .line 20
    check-cast v0, Landroid/widget/FrameLayout$LayoutParams;

    .line 21
    .line 22
    goto :goto_0

    .line 23
    :cond_0
    move-object v0, v2

    .line 24
    :goto_0
    if-eqz v0, :cond_7

    .line 25
    .line 26
    iget v3, p0, Lcom/dsh/mobile/MediaPlayerActivity;->videoWidth:I

    .line 27
    .line 28
    if-lez v3, :cond_5

    .line 29
    .line 30
    iget v3, p0, Lcom/dsh/mobile/MediaPlayerActivity;->videoHeight:I

    .line 31
    .line 32
    if-lez v3, :cond_5

    .line 33
    .line 34
    iget-object v3, p0, Lcom/dsh/mobile/MediaPlayerActivity;->root:Landroid/widget/FrameLayout;

    .line 35
    .line 36
    const-string v4, "root"

    .line 37
    .line 38
    if-eqz v3, :cond_4

    .line 39
    .line 40
    invoke-virtual {v3}, Landroid/view/View;->getWidth()I

    .line 41
    .line 42
    .line 43
    move-result v3

    .line 44
    if-lez v3, :cond_5

    .line 45
    .line 46
    iget-object v3, p0, Lcom/dsh/mobile/MediaPlayerActivity;->root:Landroid/widget/FrameLayout;

    .line 47
    .line 48
    if-eqz v3, :cond_4

    .line 49
    .line 50
    invoke-virtual {v3}, Landroid/view/View;->getHeight()I

    .line 51
    .line 52
    .line 53
    move-result v3

    .line 54
    if-lez v3, :cond_5

    .line 55
    .line 56
    iget-object v3, p0, Lcom/dsh/mobile/MediaPlayerActivity;->root:Landroid/widget/FrameLayout;

    .line 57
    .line 58
    if-eqz v3, :cond_3

    .line 59
    .line 60
    invoke-virtual {v3}, Landroid/view/View;->getWidth()I

    .line 61
    .line 62
    .line 63
    move-result v3

    .line 64
    int-to-float v3, v3

    .line 65
    iget v5, p0, Lcom/dsh/mobile/MediaPlayerActivity;->videoWidth:I

    .line 66
    .line 67
    int-to-float v5, v5

    .line 68
    div-float/2addr v3, v5

    .line 69
    iget-object v5, p0, Lcom/dsh/mobile/MediaPlayerActivity;->root:Landroid/widget/FrameLayout;

    .line 70
    .line 71
    if-eqz v5, :cond_2

    .line 72
    .line 73
    invoke-virtual {v5}, Landroid/view/View;->getHeight()I

    .line 74
    .line 75
    .line 76
    move-result v4

    .line 77
    int-to-float v4, v4

    .line 78
    iget v5, p0, Lcom/dsh/mobile/MediaPlayerActivity;->videoHeight:I

    .line 79
    .line 80
    int-to-float v5, v5

    .line 81
    div-float/2addr v4, v5

    .line 82
    invoke-static {v3, v4}, Ljava/lang/Math;->min(FF)F

    .line 83
    .line 84
    .line 85
    move-result v3

    .line 86
    iget v4, p0, Lcom/dsh/mobile/MediaPlayerActivity;->videoWidth:I

    .line 87
    .line 88
    int-to-float v4, v4

    .line 89
    mul-float/2addr v4, v3

    .line 90
    invoke-static {v4}, Lhj3;->b(F)I

    .line 91
    .line 92
    .line 93
    move-result v4

    .line 94
    const/4 v5, 0x1

    .line 95
    if-ge v4, v5, :cond_1

    .line 96
    .line 97
    move v4, v5

    .line 98
    :cond_1
    iget v6, p0, Lcom/dsh/mobile/MediaPlayerActivity;->videoHeight:I

    .line 99
    .line 100
    int-to-float v6, v6

    .line 101
    mul-float/2addr v6, v3

    .line 102
    invoke-static {v6}, Lhj3;->b(F)I

    .line 103
    .line 104
    .line 105
    move-result v3

    .line 106
    if-lt v3, v5, :cond_6

    .line 107
    .line 108
    move v5, v3

    .line 109
    goto :goto_1

    .line 110
    :cond_2
    invoke-static {v4}, Lag1;->j(Ljava/lang/String;)V

    .line 111
    .line 112
    .line 113
    throw v2

    .line 114
    :cond_3
    invoke-static {v4}, Lag1;->j(Ljava/lang/String;)V

    .line 115
    .line 116
    .line 117
    throw v2

    .line 118
    :cond_4
    invoke-static {v4}, Lag1;->j(Ljava/lang/String;)V

    .line 119
    .line 120
    .line 121
    throw v2

    .line 122
    :cond_5
    const/4 v4, -0x1

    .line 123
    move v5, v4

    .line 124
    :cond_6
    :goto_1
    iget v3, v0, Landroid/widget/FrameLayout$LayoutParams;->width:I

    .line 125
    .line 126
    const/16 v6, 0x11

    .line 127
    .line 128
    if-ne v3, v4, :cond_8

    .line 129
    .line 130
    iget v3, v0, Landroid/widget/FrameLayout$LayoutParams;->height:I

    .line 131
    .line 132
    if-ne v3, v5, :cond_8

    .line 133
    .line 134
    iget v3, v0, Landroid/widget/FrameLayout$LayoutParams;->gravity:I

    .line 135
    .line 136
    if-ne v3, v6, :cond_8

    .line 137
    .line 138
    :cond_7
    return-void

    .line 139
    :cond_8
    iput v4, v0, Landroid/widget/FrameLayout$LayoutParams;->width:I

    .line 140
    .line 141
    iput v5, v0, Landroid/widget/FrameLayout$LayoutParams;->height:I

    .line 142
    .line 143
    iput v6, v0, Landroid/widget/FrameLayout$LayoutParams;->gravity:I

    .line 144
    .line 145
    iget-object p0, p0, Lcom/dsh/mobile/MediaPlayerActivity;->surfaceView:Landroid/view/SurfaceView;

    .line 146
    .line 147
    if-eqz p0, :cond_9

    .line 148
    .line 149
    invoke-virtual {p0, v0}, Landroid/view/View;->setLayoutParams(Landroid/view/ViewGroup$LayoutParams;)V

    .line 150
    .line 151
    .line 152
    return-void

    .line 153
    :cond_9
    invoke-static {v1}, Lag1;->j(Ljava/lang/String;)V

    .line 154
    .line 155
    .line 156
    throw v2

    .line 157
    :cond_a
    invoke-static {v1}, Lag1;->j(Ljava/lang/String;)V

    .line 158
    .line 159
    .line 160
    throw v2
.end method

.method public static synthetic m(Lcom/dsh/mobile/MediaPlayerActivity;Landroid/view/View;IIIIIIII)V
    .locals 0

    .line 1
    invoke-static/range {p0 .. p9}, Lcom/dsh/mobile/MediaPlayerActivity;->buildViews$lambda$0$0(Lcom/dsh/mobile/MediaPlayerActivity;Landroid/view/View;IIIIIIII)V

    .line 2
    .line 3
    .line 4
    return-void
.end method

.method private final matchParent()Landroid/widget/FrameLayout$LayoutParams;
    .locals 1

    .line 1
    new-instance p0, Landroid/widget/FrameLayout$LayoutParams;

    .line 2
    .line 3
    const/4 v0, -0x1

    .line 4
    invoke-direct {p0, v0, v0}, Landroid/widget/FrameLayout$LayoutParams;-><init>(II)V

    .line 5
    .line 6
    .line 7
    return-object p0
.end method

.method private final maybeOpen()V
    .locals 2

    .line 1
    iget-boolean v0, p0, Lcom/dsh/mobile/MediaPlayerActivity;->failed:Z

    .line 2
    .line 3
    if-nez v0, :cond_3

    .line 4
    .line 5
    iget-boolean v0, p0, Lcom/dsh/mobile/MediaPlayerActivity;->prepared:Z

    .line 6
    .line 7
    if-eqz v0, :cond_3

    .line 8
    .line 9
    iget-boolean v0, p0, Lcom/dsh/mobile/MediaPlayerActivity;->isVideo:Z

    .line 10
    .line 11
    if-eqz v0, :cond_0

    .line 12
    .line 13
    iget-boolean v0, p0, Lcom/dsh/mobile/MediaPlayerActivity;->surfaceReady:Z

    .line 14
    .line 15
    if-eqz v0, :cond_3

    .line 16
    .line 17
    :cond_0
    iget-boolean v0, p0, Lcom/dsh/mobile/MediaPlayerActivity;->opened:Z

    .line 18
    .line 19
    if-nez v0, :cond_2

    .line 20
    .line 21
    iget-object v0, p0, Lcom/dsh/mobile/MediaPlayerActivity;->sink:Lcom/dsh/mobile/MediaPlayerActivity$PageEvents;

    .line 22
    .line 23
    if-eqz v0, :cond_1

    .line 24
    .line 25
    sget-object v1, Lcom/dsh/mobile/MediaPlayerActivity;->events:Lcom/dsh/mobile/MediaPlayerActivity$PageEvents;

    .line 26
    .line 27
    if-ne v1, v0, :cond_1

    .line 28
    .line 29
    const/4 v1, 0x1

    .line 30
    iput-boolean v1, p0, Lcom/dsh/mobile/MediaPlayerActivity;->opened:Z

    .line 31
    .line 32
    invoke-interface {v0}, Lcom/dsh/mobile/MediaPlayerActivity$PageEvents;->onOpened()V

    .line 33
    .line 34
    .line 35
    goto :goto_0

    .line 36
    :cond_1
    invoke-virtual {p0}, Landroid/app/Activity;->finish()V

    .line 37
    .line 38
    .line 39
    return-void

    .line 40
    :cond_2
    :goto_0
    iget-boolean v0, p0, Lcom/dsh/mobile/MediaPlayerActivity;->autoStart:Z

    .line 41
    .line 42
    if-eqz v0, :cond_3

    .line 43
    .line 44
    iget-boolean v0, p0, Lcom/dsh/mobile/MediaPlayerActivity;->visible:Z

    .line 45
    .line 46
    if-eqz v0, :cond_3

    .line 47
    .line 48
    const/4 v0, 0x0

    .line 49
    iput-boolean v0, p0, Lcom/dsh/mobile/MediaPlayerActivity;->autoStart:Z

    .line 50
    .line 51
    invoke-direct {p0}, Lcom/dsh/mobile/MediaPlayerActivity;->startPlayback()V

    .line 52
    .line 53
    .line 54
    :cond_3
    return-void
.end method

.method public static synthetic n(Lcom/dsh/mobile/MediaPlayerActivity;Landroid/view/View;Lhb3;)Lhb3;
    .locals 0

    .line 1
    invoke-static {p0, p1, p2}, Lcom/dsh/mobile/MediaPlayerActivity;->applyInsets$lambda$0(Lcom/dsh/mobile/MediaPlayerActivity;Landroid/view/View;Lhb3;)Lhb3;

    .line 2
    .line 3
    .line 4
    move-result-object p0

    .line 5
    return-object p0
.end method

.method public static synthetic o(Lcom/dsh/mobile/MediaPlayerActivity;FLandroid/view/View;)V
    .locals 0

    .line 1
    invoke-static {p0, p1, p2}, Lcom/dsh/mobile/MediaPlayerActivity;->buildSpeedLabels$lambda$0$0$0(Lcom/dsh/mobile/MediaPlayerActivity;FLandroid/view/View;)V

    .line 2
    .line 3
    .line 4
    return-void
.end method

.method private final onCompletion()V
    .locals 3

    .line 1
    iget-boolean v0, p0, Lcom/dsh/mobile/MediaPlayerActivity;->failed:Z

    .line 2
    .line 3
    if-eqz v0, :cond_0

    .line 4
    .line 5
    return-void

    .line 6
    :cond_0
    const/4 v0, 0x0

    .line 7
    iput-boolean v0, p0, Lcom/dsh/mobile/MediaPlayerActivity;->playing:Z

    .line 8
    .line 9
    const/4 v1, 0x1

    .line 10
    iput-boolean v1, p0, Lcom/dsh/mobile/MediaPlayerActivity;->completed:Z

    .line 11
    .line 12
    invoke-direct {p0}, Lcom/dsh/mobile/MediaPlayerActivity;->stopCaptionTicker()V

    .line 13
    .line 14
    .line 15
    sget-object v1, Lcom/dsh/mobile/MediaPlayerActivity;->resumePositions:Ljava/util/LinkedHashMap;

    .line 16
    .line 17
    iget-object v2, p0, Lcom/dsh/mobile/MediaPlayerActivity;->resumeKey:Ljava/lang/String;

    .line 18
    .line 19
    invoke-virtual {v1, v2}, Ljava/util/AbstractMap;->remove(Ljava/lang/Object;)Ljava/lang/Object;

    .line 20
    .line 21
    .line 22
    invoke-direct {p0}, Lcom/dsh/mobile/MediaPlayerActivity;->abandonAudioFocus()V

    .line 23
    .line 24
    .line 25
    invoke-direct {p0, v0}, Lcom/dsh/mobile/MediaPlayerActivity;->keepScreenOn(Z)V

    .line 26
    .line 27
    .line 28
    invoke-direct {p0}, Lcom/dsh/mobile/MediaPlayerActivity;->stopTicker()V

    .line 29
    .line 30
    .line 31
    invoke-direct {p0}, Lcom/dsh/mobile/MediaPlayerActivity;->cancelAutoHide()V

    .line 32
    .line 33
    .line 34
    invoke-direct {p0}, Lcom/dsh/mobile/MediaPlayerActivity;->stopPlaybackService()V

    .line 35
    .line 36
    .line 37
    invoke-direct {p0}, Lcom/dsh/mobile/MediaPlayerActivity;->updatePlayUi()V

    .line 38
    .line 39
    .line 40
    invoke-direct {p0, v0}, Lcom/dsh/mobile/MediaPlayerActivity;->showControls(Z)V

    .line 41
    .line 42
    .line 43
    invoke-direct {p0}, Lcom/dsh/mobile/MediaPlayerActivity;->updateProgress()V

    .line 44
    .line 45
    .line 46
    invoke-direct {p0}, Lcom/dsh/mobile/MediaPlayerActivity;->updateMediaSession()V

    .line 47
    .line 48
    .line 49
    return-void
.end method

.method private final onPageTapped()V
    .locals 3

    .line 1
    iget-boolean v0, p0, Lcom/dsh/mobile/MediaPlayerActivity;->prepared:Z

    .line 2
    .line 3
    const/4 v1, 0x0

    .line 4
    if-eqz v0, :cond_1

    .line 5
    .line 6
    iget-boolean v0, p0, Lcom/dsh/mobile/MediaPlayerActivity;->failed:Z

    .line 7
    .line 8
    if-nez v0, :cond_1

    .line 9
    .line 10
    iget-boolean v0, p0, Lcom/dsh/mobile/MediaPlayerActivity;->controlsVisible:Z

    .line 11
    .line 12
    if-eqz v0, :cond_0

    .line 13
    .line 14
    iget-boolean v0, p0, Lcom/dsh/mobile/MediaPlayerActivity;->playing:Z

    .line 15
    .line 16
    if-eqz v0, :cond_0

    .line 17
    .line 18
    invoke-direct {p0}, Lcom/dsh/mobile/MediaPlayerActivity;->hideControls()V

    .line 19
    .line 20
    .line 21
    return-void

    .line 22
    :cond_0
    const/4 v0, 0x1

    .line 23
    const/4 v2, 0x0

    .line 24
    invoke-static {p0, v1, v0, v2}, Lcom/dsh/mobile/MediaPlayerActivity;->showControls$default(Lcom/dsh/mobile/MediaPlayerActivity;ZILjava/lang/Object;)V

    .line 25
    .line 26
    .line 27
    return-void

    .line 28
    :cond_1
    invoke-direct {p0, v1}, Lcom/dsh/mobile/MediaPlayerActivity;->showControls(Z)V

    .line 29
    .line 30
    .line 31
    return-void
.end method

.method private final onPrepared(Landroid/media/MediaPlayer;)V
    .locals 5

    .line 1
    iget-boolean v0, p0, Lcom/dsh/mobile/MediaPlayerActivity;->failed:Z

    .line 2
    .line 3
    if-eqz v0, :cond_0

    .line 4
    .line 5
    return-void

    .line 6
    :cond_0
    const/4 v0, 0x1

    .line 7
    iput-boolean v0, p0, Lcom/dsh/mobile/MediaPlayerActivity;->prepared:Z

    .line 8
    .line 9
    const/4 v1, 0x0

    .line 10
    :try_start_0
    invoke-virtual {p1}, Landroid/media/MediaPlayer;->getDuration()I

    .line 11
    .line 12
    .line 13
    move-result v2
    :try_end_0
    .catch Ljava/lang/Exception; {:try_start_0 .. :try_end_0} :catch_0

    .line 14
    if-gez v2, :cond_1

    .line 15
    .line 16
    :catch_0
    move v2, v1

    .line 17
    :cond_1
    iput v2, p0, Lcom/dsh/mobile/MediaPlayerActivity;->durationMs:I

    .line 18
    .line 19
    iget-boolean v2, p0, Lcom/dsh/mobile/MediaPlayerActivity;->isVideo:Z

    .line 20
    .line 21
    const-string v3, "MediaPlayerActivity"

    .line 22
    .line 23
    if-eqz v2, :cond_2

    .line 24
    .line 25
    :try_start_1
    invoke-virtual {p1, v0}, Landroid/media/MediaPlayer;->setVideoScalingMode(I)V
    :try_end_1
    .catch Ljava/lang/Exception; {:try_start_1 .. :try_end_1} :catch_1

    .line 26
    .line 27
    .line 28
    goto :goto_0

    .line 29
    :catch_1
    move-exception v2

    .line 30
    const-string v4, "scaling mode rejected"

    .line 31
    .line 32
    invoke-static {v3, v4, v2}, Landroid/util/Log;->w(Ljava/lang/String;Ljava/lang/String;Ljava/lang/Throwable;)I

    .line 33
    .line 34
    .line 35
    :goto_0
    invoke-direct {p0}, Lcom/dsh/mobile/MediaPlayerActivity;->attachDisplayIfReady()V

    .line 36
    .line 37
    .line 38
    :cond_2
    iget-boolean v2, p0, Lcom/dsh/mobile/MediaPlayerActivity;->explicitStart:Z

    .line 39
    .line 40
    iget v4, p0, Lcom/dsh/mobile/MediaPlayerActivity;->durationMs:I

    .line 41
    .line 42
    if-eqz v2, :cond_3

    .line 43
    .line 44
    if-lez v4, :cond_5

    .line 45
    .line 46
    iget v2, p0, Lcom/dsh/mobile/MediaPlayerActivity;->startAtMs:I

    .line 47
    .line 48
    if-ge v2, v4, :cond_4

    .line 49
    .line 50
    goto :goto_1

    .line 51
    :cond_3
    if-lez v4, :cond_5

    .line 52
    .line 53
    iget v2, p0, Lcom/dsh/mobile/MediaPlayerActivity;->startAtMs:I

    .line 54
    .line 55
    add-int/lit16 v4, v4, -0x1f4

    .line 56
    .line 57
    if-lt v2, v4, :cond_5

    .line 58
    .line 59
    :cond_4
    move v0, v1

    .line 60
    :cond_5
    :goto_1
    iget v2, p0, Lcom/dsh/mobile/MediaPlayerActivity;->startAtMs:I

    .line 61
    .line 62
    if-lez v2, :cond_6

    .line 63
    .line 64
    if-eqz v0, :cond_6

    .line 65
    .line 66
    :try_start_2
    invoke-virtual {p1, v2}, Landroid/media/MediaPlayer;->seekTo(I)V
    :try_end_2
    .catch Ljava/lang/Exception; {:try_start_2 .. :try_end_2} :catch_2

    .line 67
    .line 68
    .line 69
    goto :goto_2

    .line 70
    :catch_2
    move-exception p1

    .line 71
    const-string v0, "start position seek failed"

    .line 72
    .line 73
    invoke-static {v3, v0, p1}, Landroid/util/Log;->w(Ljava/lang/String;Ljava/lang/String;Ljava/lang/Throwable;)I

    .line 74
    .line 75
    .line 76
    :cond_6
    :goto_2
    iput-boolean v1, p0, Lcom/dsh/mobile/MediaPlayerActivity;->explicitStart:Z

    .line 77
    .line 78
    iget-object p1, p0, Lcom/dsh/mobile/MediaPlayerActivity;->loadingView:Landroid/widget/TextView;

    .line 79
    .line 80
    const/4 v0, 0x0

    .line 81
    if-eqz p1, :cond_8

    .line 82
    .line 83
    const/16 v2, 0x8

    .line 84
    .line 85
    invoke-virtual {p1, v2}, Landroid/view/View;->setVisibility(I)V

    .line 86
    .line 87
    .line 88
    iget-object p1, p0, Lcom/dsh/mobile/MediaPlayerActivity;->playToggle:Lcom/dsh/mobile/MediaPlayerActivity$PlayToggle;

    .line 89
    .line 90
    if-eqz p1, :cond_7

    .line 91
    .line 92
    invoke-virtual {p1, v1}, Landroid/view/View;->setVisibility(I)V

    .line 93
    .line 94
    .line 95
    invoke-direct {p0}, Lcom/dsh/mobile/MediaPlayerActivity;->updateDurationUi()V

    .line 96
    .line 97
    .line 98
    invoke-direct {p0}, Lcom/dsh/mobile/MediaPlayerActivity;->updateProgress()V

    .line 99
    .line 100
    .line 101
    invoke-direct {p0}, Lcom/dsh/mobile/MediaPlayerActivity;->ensureMediaSession()V

    .line 102
    .line 103
    .line 104
    invoke-direct {p0}, Lcom/dsh/mobile/MediaPlayerActivity;->maybeOpen()V

    .line 105
    .line 106
    .line 107
    return-void

    .line 108
    :cond_7
    const-string p0, "playToggle"

    .line 109
    .line 110
    invoke-static {p0}, Lag1;->j(Ljava/lang/String;)V

    .line 111
    .line 112
    .line 113
    throw v0

    .line 114
    :cond_8
    const-string p0, "loadingView"

    .line 115
    .line 116
    invoke-static {p0}, Lag1;->j(Ljava/lang/String;)V

    .line 117
    .line 118
    .line 119
    throw v0
.end method

.method private final onRangeSupplied(Ljava/lang/String;JJ)V
    .locals 7

    .line 1
    new-instance v0, Laq1;

    .line 2
    .line 3
    move-object v2, p0

    .line 4
    move-object v1, p1

    .line 5
    move-wide v3, p2

    .line 6
    move-wide v5, p4

    .line 7
    invoke-direct/range {v0 .. v6}, Laq1;-><init>(Ljava/lang/String;Lcom/dsh/mobile/MediaPlayerActivity;JJ)V

    .line 8
    .line 9
    .line 10
    invoke-virtual {v2, v0}, Landroid/app/Activity;->runOnUiThread(Ljava/lang/Runnable;)V

    .line 11
    .line 12
    .line 13
    return-void
.end method

.method private static final onRangeSupplied$lambda$0(Ljava/lang/String;Lcom/dsh/mobile/MediaPlayerActivity;JJ)V
    .locals 1

    .line 1
    iget-object v0, p1, Lcom/dsh/mobile/MediaPlayerActivity;->uri:Ljava/lang/String;

    .line 2
    .line 3
    invoke-static {p0, v0}, Lag1;->b(Ljava/lang/Object;Ljava/lang/Object;)Z

    .line 4
    .line 5
    .line 6
    move-result p0

    .line 7
    if-eqz p0, :cond_0

    .line 8
    .line 9
    iget-object p0, p1, Lcom/dsh/mobile/MediaPlayerActivity;->source:Lcom/dsh/mobile/MediaPlayerActivity$GrowingSource;

    .line 10
    .line 11
    if-eqz p0, :cond_0

    .line 12
    .line 13
    invoke-virtual {p0, p2, p3, p4, p5}, Lcom/dsh/mobile/MediaPlayerActivity$GrowingSource;->supply(JJ)V

    .line 14
    .line 15
    .line 16
    :cond_0
    return-void
.end method

.method private final onSourceFailed(Ljava/lang/String;Ljava/lang/String;)V
    .locals 2

    .line 1
    new-instance v0, Lh;

    .line 2
    .line 3
    const/16 v1, 0x1c

    .line 4
    .line 5
    invoke-direct {v0, p1, p0, p2, v1}, Lh;-><init>(Ljava/lang/Object;Ljava/lang/Object;Ljava/lang/Object;B)V

    .line 6
    .line 7
    .line 8
    invoke-virtual {p0, v0}, Landroid/app/Activity;->runOnUiThread(Ljava/lang/Runnable;)V

    .line 9
    .line 10
    .line 11
    return-void
.end method

.method private static final onSourceFailed$lambda$0(Ljava/lang/String;Lcom/dsh/mobile/MediaPlayerActivity;Ljava/lang/String;)V
    .locals 1

    .line 1
    iget-object v0, p1, Lcom/dsh/mobile/MediaPlayerActivity;->uri:Ljava/lang/String;

    .line 2
    .line 3
    invoke-static {p0, v0}, Lag1;->b(Ljava/lang/Object;Ljava/lang/Object;)Z

    .line 4
    .line 5
    .line 6
    move-result p0

    .line 7
    if-nez p0, :cond_0

    .line 8
    .line 9
    return-void

    .line 10
    :cond_0
    iget-object p0, p1, Lcom/dsh/mobile/MediaPlayerActivity;->source:Lcom/dsh/mobile/MediaPlayerActivity$GrowingSource;

    .line 11
    .line 12
    if-eqz p0, :cond_1

    .line 13
    .line 14
    invoke-virtual {p0}, Lcom/dsh/mobile/MediaPlayerActivity$GrowingSource;->abort()V

    .line 15
    .line 16
    .line 17
    :cond_1
    const-string p0, "media_unsupported"

    .line 18
    .line 19
    invoke-static {p2, p0}, Lag1;->b(Ljava/lang/Object;Ljava/lang/Object;)Z

    .line 20
    .line 21
    .line 22
    move-result p2

    .line 23
    if-nez p2, :cond_2

    .line 24
    .line 25
    const-string p0, "media_open_failed"

    .line 26
    .line 27
    :cond_2
    invoke-direct {p1, p0}, Lcom/dsh/mobile/MediaPlayerActivity;->handlePlaybackFailure(Ljava/lang/String;)V

    .line 28
    .line 29
    .line 30
    return-void
.end method

.method private final openPageIntent()Landroid/app/PendingIntent;
    .locals 3

    .line 1
    :try_start_0
    new-instance v0, Landroid/content/Intent;

    .line 2
    .line 3
    const-class v1, Lcom/dsh/mobile/MediaPlayerActivity;

    .line 4
    .line 5
    invoke-direct {v0, p0, v1}, Landroid/content/Intent;-><init>(Landroid/content/Context;Ljava/lang/Class;)V

    .line 6
    .line 7
    .line 8
    const-string v1, "path"

    .line 9
    .line 10
    iget-object v2, p0, Lcom/dsh/mobile/MediaPlayerActivity;->path:Ljava/lang/String;

    .line 11
    .line 12
    invoke-virtual {v0, v1, v2}, Landroid/content/Intent;->putExtra(Ljava/lang/String;Ljava/lang/String;)Landroid/content/Intent;

    .line 13
    .line 14
    .line 15
    move-result-object v0

    .line 16
    const-string v1, "uri"

    .line 17
    .line 18
    iget-object v2, p0, Lcom/dsh/mobile/MediaPlayerActivity;->uri:Ljava/lang/String;

    .line 19
    .line 20
    invoke-virtual {v0, v1, v2}, Landroid/content/Intent;->putExtra(Ljava/lang/String;Ljava/lang/String;)Landroid/content/Intent;

    .line 21
    .line 22
    .line 23
    move-result-object v0

    .line 24
    const-string v1, "video"

    .line 25
    .line 26
    iget-boolean v2, p0, Lcom/dsh/mobile/MediaPlayerActivity;->isVideo:Z

    .line 27
    .line 28
    invoke-virtual {v0, v1, v2}, Landroid/content/Intent;->putExtra(Ljava/lang/String;Z)Landroid/content/Intent;

    .line 29
    .line 30
    .line 31
    move-result-object v0

    .line 32
    const-string v1, "title"

    .line 33
    .line 34
    iget-object v2, p0, Lcom/dsh/mobile/MediaPlayerActivity;->title:Ljava/lang/String;

    .line 35
    .line 36
    invoke-virtual {v0, v1, v2}, Landroid/content/Intent;->putExtra(Ljava/lang/String;Ljava/lang/String;)Landroid/content/Intent;

    .line 37
    .line 38
    .line 39
    move-result-object v0

    .line 40
    const-string v1, "backgroundAudio"

    .line 41
    .line 42
    iget-boolean v2, p0, Lcom/dsh/mobile/MediaPlayerActivity;->backgroundAudio:Z

    .line 43
    .line 44
    invoke-virtual {v0, v1, v2}, Landroid/content/Intent;->putExtra(Ljava/lang/String;Z)Landroid/content/Intent;

    .line 45
    .line 46
    .line 47
    move-result-object v0

    .line 48
    const-string v1, "captions"

    .line 49
    .line 50
    iget-object v2, p0, Lcom/dsh/mobile/MediaPlayerActivity;->captionsPayload:Ljava/lang/String;

    .line 51
    .line 52
    invoke-virtual {v0, v1, v2}, Landroid/content/Intent;->putExtra(Ljava/lang/String;Ljava/lang/String;)Landroid/content/Intent;

    .line 53
    .line 54
    .line 55
    move-result-object v0

    .line 56
    const/high16 v1, 0x20000000

    .line 57
    .line 58
    invoke-virtual {v0, v1}, Landroid/content/Intent;->addFlags(I)Landroid/content/Intent;

    .line 59
    .line 60
    .line 61
    move-result-object v0

    .line 62
    invoke-virtual {v0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 63
    .line 64
    .line 65
    const/high16 v1, 0xc000000

    .line 66
    .line 67
    const/16 v2, 0x4b9

    .line 68
    .line 69
    invoke-static {p0, v2, v0, v1}, Landroid/app/PendingIntent;->getActivity(Landroid/content/Context;ILandroid/content/Intent;I)Landroid/app/PendingIntent;

    .line 70
    .line 71
    .line 72
    move-result-object p0
    :try_end_0
    .catch Ljava/lang/Exception; {:try_start_0 .. :try_end_0} :catch_0

    .line 73
    return-object p0

    .line 74
    :catch_0
    const/4 p0, 0x0

    .line 75
    return-object p0
.end method

.method public static synthetic p(Lcom/dsh/mobile/MediaPlayerActivity;Landroid/media/MediaPlayer;)V
    .locals 0

    .line 1
    invoke-static {p0, p1}, Lcom/dsh/mobile/MediaPlayerActivity;->createPlayer$lambda$1(Lcom/dsh/mobile/MediaPlayerActivity;Landroid/media/MediaPlayer;)V

    .line 2
    .line 3
    .line 4
    return-void
.end method

.method private final parseAccent(Ljava/lang/String;)I
    .locals 0

    .line 1
    if-eqz p1, :cond_0

    .line 2
    .line 3
    invoke-static {p1}, Lrq2;->x(Ljava/lang/CharSequence;)Z

    .line 4
    .line 5
    .line 6
    move-result p0

    .line 7
    if-nez p0, :cond_0

    .line 8
    .line 9
    :try_start_0
    invoke-static {p1}, Landroid/graphics/Color;->parseColor(Ljava/lang/String;)I

    .line 10
    .line 11
    .line 12
    move-result p0
    :try_end_0
    .catch Ljava/lang/IllegalArgumentException; {:try_start_0 .. :try_end_0} :catch_0

    .line 13
    return p0

    .line 14
    :catch_0
    sget p0, Lcom/dsh/mobile/MediaPlayerActivity;->TEXT_PRIMARY:I

    .line 15
    .line 16
    return p0

    .line 17
    :cond_0
    sget p0, Lcom/dsh/mobile/MediaPlayerActivity;->TEXT_PRIMARY:I

    .line 18
    .line 19
    return p0
.end method

.method private final parseCaptions(Ljava/lang/String;)Ljava/util/List;
    .locals 14
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "(",
            "Ljava/lang/String;",
            ")",
            "Ljava/util/List<",
            "Lcom/dsh/mobile/CaptionCue;",
            ">;"
        }
    .end annotation

    .line 1
    invoke-virtual {p1}, Ljava/lang/String;->length()I

    .line 2
    .line 3
    .line 4
    move-result p0

    .line 5
    sget-object v1, Lvk0;->W:Lvk0;

    .line 6
    .line 7
    if-nez p0, :cond_0

    .line 8
    .line 9
    return-object v1

    .line 10
    :cond_0
    :try_start_0
    new-instance p0, Lorg/json/JSONArray;

    .line 11
    .line 12
    invoke-direct {p0, p1}, Lorg/json/JSONArray;-><init>(Ljava/lang/String;)V
    :try_end_0
    .catch Ljava/lang/Exception; {:try_start_0 .. :try_end_0} :catch_4

    .line 13
    .line 14
    .line 15
    new-instance p1, Ljava/util/ArrayList;

    .line 16
    .line 17
    invoke-virtual {p0}, Lorg/json/JSONArray;->length()I

    .line 18
    .line 19
    .line 20
    move-result v0

    .line 21
    invoke-direct {p1, v0}, Ljava/util/ArrayList;-><init>(I)V

    .line 22
    .line 23
    .line 24
    invoke-virtual {p0}, Lorg/json/JSONArray;->length()I

    .line 25
    .line 26
    .line 27
    move-result v0

    .line 28
    const/4 v1, 0x0

    .line 29
    move v2, v1

    .line 30
    :goto_0
    if-ge v2, v0, :cond_2

    .line 31
    .line 32
    :try_start_1
    invoke-virtual {p0, v2}, Lorg/json/JSONArray;->getJSONArray(I)Lorg/json/JSONArray;

    .line 33
    .line 34
    .line 35
    move-result-object v3
    :try_end_1
    .catch Ljava/lang/Exception; {:try_start_1 .. :try_end_1} :catch_0

    .line 36
    goto :goto_1

    .line 37
    :catch_0
    const/4 v3, 0x0

    .line 38
    :goto_1
    if-eqz v3, :cond_1

    .line 39
    .line 40
    const-wide/high16 v4, 0x7ff8000000000000L    # Double.NaN

    .line 41
    .line 42
    :try_start_2
    invoke-virtual {v3, v1}, Lorg/json/JSONArray;->getDouble(I)D

    .line 43
    .line 44
    .line 45
    move-result-wide v6
    :try_end_2
    .catch Ljava/lang/Exception; {:try_start_2 .. :try_end_2} :catch_1

    .line 46
    goto :goto_2

    .line 47
    :catch_1
    move-wide v6, v4

    .line 48
    :goto_2
    const/4 v8, 0x1

    .line 49
    :try_start_3
    invoke-virtual {v3, v8}, Lorg/json/JSONArray;->getDouble(I)D

    .line 50
    .line 51
    .line 52
    move-result-wide v4
    :try_end_3
    .catch Ljava/lang/Exception; {:try_start_3 .. :try_end_3} :catch_2

    .line 53
    :catch_2
    const/4 v8, 0x2

    .line 54
    :try_start_4
    invoke-virtual {v3, v8}, Lorg/json/JSONArray;->getString(I)Ljava/lang/String;

    .line 55
    .line 56
    .line 57
    move-result-object v3
    :try_end_4
    .catch Ljava/lang/Exception; {:try_start_4 .. :try_end_4} :catch_3

    .line 58
    :goto_3
    move-object v13, v3

    .line 59
    goto :goto_4

    .line 60
    :catch_3
    const-string v3, ""

    .line 61
    .line 62
    goto :goto_3

    .line 63
    :goto_4
    invoke-static {v6, v7}, Ljava/lang/Math;->abs(D)D

    .line 64
    .line 65
    .line 66
    move-result-wide v8

    .line 67
    const-wide v10, 0x7fefffffffffffffL    # Double.MAX_VALUE

    .line 68
    .line 69
    .line 70
    .line 71
    .line 72
    cmpg-double v3, v8, v10

    .line 73
    .line 74
    if-gtz v3, :cond_1

    .line 75
    .line 76
    invoke-static {v4, v5}, Ljava/lang/Math;->abs(D)D

    .line 77
    .line 78
    .line 79
    move-result-wide v8

    .line 80
    cmpg-double v3, v8, v10

    .line 81
    .line 82
    if-gtz v3, :cond_1

    .line 83
    .line 84
    cmpg-double v3, v4, v6

    .line 85
    .line 86
    if-lez v3, :cond_1

    .line 87
    .line 88
    invoke-virtual {v13}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 89
    .line 90
    .line 91
    invoke-virtual {v13}, Ljava/lang/String;->length()I

    .line 92
    .line 93
    .line 94
    move-result v3

    .line 95
    if-eqz v3, :cond_1

    .line 96
    .line 97
    new-instance v8, Lcom/dsh/mobile/CaptionCue;

    .line 98
    .line 99
    double-to-long v9, v6

    .line 100
    double-to-long v11, v4

    .line 101
    invoke-direct/range {v8 .. v13}, Lcom/dsh/mobile/CaptionCue;-><init>(JJLjava/lang/String;)V

    .line 102
    .line 103
    .line 104
    invoke-virtual {p1, v8}, Ljava/util/ArrayList;->add(Ljava/lang/Object;)Z

    .line 105
    .line 106
    .line 107
    :cond_1
    add-int/lit8 v2, v2, 0x1

    .line 108
    .line 109
    goto :goto_0

    .line 110
    :cond_2
    new-instance p0, Lcom/dsh/mobile/MediaPlayerActivity$parseCaptions$$inlined$sortedBy$1;

    .line 111
    .line 112
    invoke-direct {p0}, Lcom/dsh/mobile/MediaPlayerActivity$parseCaptions$$inlined$sortedBy$1;-><init>()V

    .line 113
    .line 114
    .line 115
    invoke-static {p1, p0}, Lp20;->Q(Ljava/util/Collection;Ljava/util/Comparator;)Ljava/util/List;

    .line 116
    .line 117
    .line 118
    move-result-object p0

    .line 119
    return-object p0

    .line 120
    :catch_4
    move-exception v0

    .line 121
    move-object p0, v0

    .line 122
    const-string p1, "MediaPlayerActivity"

    .line 123
    .line 124
    const-string v0, "caption payload unreadable"

    .line 125
    .line 126
    invoke-static {p1, v0, p0}, Landroid/util/Log;->w(Ljava/lang/String;Ljava/lang/String;Ljava/lang/Throwable;)I

    .line 127
    .line 128
    .line 129
    return-object v1
.end method

.method private final pausePlayback()V
    .locals 4

    .line 1
    const/4 v0, 0x0

    .line 2
    iput-boolean v0, p0, Lcom/dsh/mobile/MediaPlayerActivity;->autoStart:Z

    .line 3
    .line 4
    iget-object v1, p0, Lcom/dsh/mobile/MediaPlayerActivity;->player:Landroid/media/MediaPlayer;

    .line 5
    .line 6
    if-eqz v1, :cond_1

    .line 7
    .line 8
    iget-boolean v2, p0, Lcom/dsh/mobile/MediaPlayerActivity;->prepared:Z

    .line 9
    .line 10
    if-eqz v2, :cond_1

    .line 11
    .line 12
    iget-boolean v2, p0, Lcom/dsh/mobile/MediaPlayerActivity;->failed:Z

    .line 13
    .line 14
    if-nez v2, :cond_1

    .line 15
    .line 16
    :try_start_0
    invoke-virtual {v1}, Landroid/media/MediaPlayer;->isPlaying()Z

    .line 17
    .line 18
    .line 19
    move-result v2

    .line 20
    if-eqz v2, :cond_0

    .line 21
    .line 22
    invoke-virtual {v1}, Landroid/media/MediaPlayer;->pause()V
    :try_end_0
    .catch Ljava/lang/Exception; {:try_start_0 .. :try_end_0} :catch_0

    .line 23
    .line 24
    .line 25
    goto :goto_0

    .line 26
    :catch_0
    move-exception v1

    .line 27
    const-string v2, "MediaPlayerActivity"

    .line 28
    .line 29
    const-string v3, "pause failed"

    .line 30
    .line 31
    invoke-static {v2, v3, v1}, Landroid/util/Log;->w(Ljava/lang/String;Ljava/lang/String;Ljava/lang/Throwable;)I

    .line 32
    .line 33
    .line 34
    :cond_0
    :goto_0
    iput-boolean v0, p0, Lcom/dsh/mobile/MediaPlayerActivity;->playing:Z

    .line 35
    .line 36
    invoke-direct {p0}, Lcom/dsh/mobile/MediaPlayerActivity;->recordResumePosition()V

    .line 37
    .line 38
    .line 39
    invoke-direct {p0}, Lcom/dsh/mobile/MediaPlayerActivity;->stopCaptionTicker()V

    .line 40
    .line 41
    .line 42
    invoke-direct {p0}, Lcom/dsh/mobile/MediaPlayerActivity;->abandonAudioFocus()V

    .line 43
    .line 44
    .line 45
    invoke-direct {p0, v0}, Lcom/dsh/mobile/MediaPlayerActivity;->keepScreenOn(Z)V

    .line 46
    .line 47
    .line 48
    invoke-direct {p0}, Lcom/dsh/mobile/MediaPlayerActivity;->stopTicker()V

    .line 49
    .line 50
    .line 51
    invoke-direct {p0}, Lcom/dsh/mobile/MediaPlayerActivity;->cancelAutoHide()V

    .line 52
    .line 53
    .line 54
    invoke-direct {p0}, Lcom/dsh/mobile/MediaPlayerActivity;->stopPlaybackService()V

    .line 55
    .line 56
    .line 57
    invoke-direct {p0}, Lcom/dsh/mobile/MediaPlayerActivity;->updatePlayUi()V

    .line 58
    .line 59
    .line 60
    invoke-direct {p0}, Lcom/dsh/mobile/MediaPlayerActivity;->updateProgress()V

    .line 61
    .line 62
    .line 63
    invoke-direct {p0}, Lcom/dsh/mobile/MediaPlayerActivity;->updateMediaSession()V

    .line 64
    .line 65
    .line 66
    invoke-direct {p0, v0}, Lcom/dsh/mobile/MediaPlayerActivity;->showControls(Z)V

    .line 67
    .line 68
    .line 69
    :cond_1
    return-void
.end method

.method private final pillBackground(II)Landroid/graphics/drawable/GradientDrawable;
    .locals 1

    .line 1
    new-instance p0, Landroid/graphics/drawable/GradientDrawable;

    .line 2
    .line 3
    invoke-direct {p0}, Landroid/graphics/drawable/GradientDrawable;-><init>()V

    .line 4
    .line 5
    .line 6
    const/4 v0, 0x0

    .line 7
    invoke-virtual {p0, v0}, Landroid/graphics/drawable/GradientDrawable;->setShape(I)V

    .line 8
    .line 9
    .line 10
    int-to-float p2, p2

    .line 11
    invoke-virtual {p0, p2}, Landroid/graphics/drawable/GradientDrawable;->setCornerRadius(F)V

    .line 12
    .line 13
    .line 14
    invoke-virtual {p0, p1}, Landroid/graphics/drawable/GradientDrawable;->setColor(I)V

    .line 15
    .line 16
    .line 17
    return-object p0
.end method

.method private final postMediaNotification()V
    .locals 2

    .line 1
    invoke-direct {p0}, Lcom/dsh/mobile/MediaPlayerActivity;->buildMediaNotification()Landroid/app/Notification;

    .line 2
    .line 3
    .line 4
    move-result-object v0

    .line 5
    if-eqz v0, :cond_1

    .line 6
    .line 7
    const-string v1, "notification"

    .line 8
    .line 9
    invoke-virtual {p0, v1}, Landroid/content/Context;->getSystemService(Ljava/lang/String;)Ljava/lang/Object;

    .line 10
    .line 11
    .line 12
    move-result-object p0

    .line 13
    instance-of v1, p0, Landroid/app/NotificationManager;

    .line 14
    .line 15
    if-eqz v1, :cond_0

    .line 16
    .line 17
    check-cast p0, Landroid/app/NotificationManager;

    .line 18
    .line 19
    goto :goto_0

    .line 20
    :cond_0
    const/4 p0, 0x0

    .line 21
    :goto_0
    if-nez p0, :cond_2

    .line 22
    .line 23
    :cond_1
    return-void

    .line 24
    :cond_2
    const/16 v1, 0x4b9

    .line 25
    .line 26
    :try_start_0
    invoke-virtual {p0, v1, v0}, Landroid/app/NotificationManager;->notify(ILandroid/app/Notification;)V
    :try_end_0
    .catch Ljava/lang/Exception; {:try_start_0 .. :try_end_0} :catch_0

    .line 27
    .line 28
    .line 29
    return-void

    .line 30
    :catch_0
    move-exception p0

    .line 31
    const-string v0, "MediaPlayerActivity"

    .line 32
    .line 33
    const-string v1, "media notification failed"

    .line 34
    .line 35
    invoke-static {v0, v1, p0}, Landroid/util/Log;->w(Ljava/lang/String;Ljava/lang/String;Ljava/lang/Throwable;)I

    .line 36
    .line 37
    .line 38
    return-void
.end method

.method public static synthetic q(Lcom/dsh/mobile/MediaPlayerActivity;Landroid/view/View;)V
    .locals 0

    .line 1
    invoke-static {p0, p1}, Lcom/dsh/mobile/MediaPlayerActivity;->buildCenterControls$lambda$3$1(Lcom/dsh/mobile/MediaPlayerActivity;Landroid/view/View;)V

    .line 2
    .line 3
    .line 4
    return-void
.end method

.method public static synthetic r(Ljava/lang/String;Lcom/dsh/mobile/MediaPlayerActivity;Ljava/lang/String;)V
    .locals 0

    .line 1
    invoke-static {p0, p1, p2}, Lcom/dsh/mobile/MediaPlayerActivity;->onSourceFailed$lambda$0(Ljava/lang/String;Lcom/dsh/mobile/MediaPlayerActivity;Ljava/lang/String;)V

    .line 2
    .line 3
    .line 4
    return-void
.end method

.method private final recordResumePosition()V
    .locals 1

    .line 1
    iget-boolean v0, p0, Lcom/dsh/mobile/MediaPlayerActivity;->prepared:Z

    .line 2
    .line 3
    if-eqz v0, :cond_0

    .line 4
    .line 5
    iget v0, p0, Lcom/dsh/mobile/MediaPlayerActivity;->durationMs:I

    .line 6
    .line 7
    if-lez v0, :cond_0

    .line 8
    .line 9
    iget-object v0, p0, Lcom/dsh/mobile/MediaPlayerActivity;->resumeKey:Ljava/lang/String;

    .line 10
    .line 11
    invoke-interface {v0}, Ljava/lang/CharSequence;->length()I

    .line 12
    .line 13
    .line 14
    move-result v0

    .line 15
    if-eqz v0, :cond_0

    .line 16
    .line 17
    iget-object v0, p0, Lcom/dsh/mobile/MediaPlayerActivity;->player:Landroid/media/MediaPlayer;

    .line 18
    .line 19
    if-eqz v0, :cond_0

    .line 20
    .line 21
    :try_start_0
    invoke-virtual {v0}, Landroid/media/MediaPlayer;->getCurrentPosition()I

    .line 22
    .line 23
    .line 24
    move-result v0
    :try_end_0
    .catch Ljava/lang/Exception; {:try_start_0 .. :try_end_0} :catch_0

    .line 25
    invoke-direct {p0, v0}, Lcom/dsh/mobile/MediaPlayerActivity;->storeResumePosition(I)V

    .line 26
    .line 27
    .line 28
    :catch_0
    :cond_0
    return-void
.end method

.method private final registerNoisyReceiver()V
    .locals 4

    .line 1
    iget-object v0, p0, Lcom/dsh/mobile/MediaPlayerActivity;->noisyReceiver:Landroid/content/BroadcastReceiver;

    .line 2
    .line 3
    if-eqz v0, :cond_0

    .line 4
    .line 5
    return-void

    .line 6
    :cond_0
    new-instance v0, Lcom/dsh/mobile/MediaPlayerActivity$registerNoisyReceiver$receiver$1;

    .line 7
    .line 8
    invoke-direct {v0, p0}, Lcom/dsh/mobile/MediaPlayerActivity$registerNoisyReceiver$receiver$1;-><init>(Lcom/dsh/mobile/MediaPlayerActivity;)V

    .line 9
    .line 10
    .line 11
    :try_start_0
    new-instance v1, Landroid/content/IntentFilter;

    .line 12
    .line 13
    const-string v2, "android.media.AUDIO_BECOMING_NOISY"

    .line 14
    .line 15
    invoke-direct {v1, v2}, Landroid/content/IntentFilter;-><init>(Ljava/lang/String;)V

    .line 16
    .line 17
    .line 18
    sget v2, Landroid/os/Build$VERSION;->SDK_INT:I

    .line 19
    .line 20
    const/16 v3, 0x21

    .line 21
    .line 22
    if-lt v2, v3, :cond_1

    .line 23
    .line 24
    invoke-static {p0, v0, v1}, Lk90;->v(Lcom/dsh/mobile/MediaPlayerActivity;Lcom/dsh/mobile/MediaPlayerActivity$registerNoisyReceiver$receiver$1;Landroid/content/IntentFilter;)V

    .line 25
    .line 26
    .line 27
    goto :goto_0

    .line 28
    :cond_1
    invoke-virtual {p0, v0, v1}, Landroid/content/Context;->registerReceiver(Landroid/content/BroadcastReceiver;Landroid/content/IntentFilter;)Landroid/content/Intent;

    .line 29
    .line 30
    .line 31
    :goto_0
    iput-object v0, p0, Lcom/dsh/mobile/MediaPlayerActivity;->noisyReceiver:Landroid/content/BroadcastReceiver;
    :try_end_0
    .catch Ljava/lang/Exception; {:try_start_0 .. :try_end_0} :catch_0

    .line 32
    .line 33
    return-void

    .line 34
    :catch_0
    move-exception p0

    .line 35
    const-string v0, "MediaPlayerActivity"

    .line 36
    .line 37
    const-string v1, "noisy receiver failed"

    .line 38
    .line 39
    invoke-static {v0, v1, p0}, Landroid/util/Log;->w(Ljava/lang/String;Ljava/lang/String;Ljava/lang/Throwable;)I

    .line 40
    .line 41
    .line 42
    return-void
.end method

.method private final releaseMediaSession()V
    .locals 3

    .line 1
    iget-object v0, p0, Lcom/dsh/mobile/MediaPlayerActivity;->mediaSession:Landroid/media/session/MediaSession;

    .line 2
    .line 3
    if-nez v0, :cond_0

    .line 4
    .line 5
    return-void

    .line 6
    :cond_0
    const/4 v1, 0x0

    .line 7
    iput-object v1, p0, Lcom/dsh/mobile/MediaPlayerActivity;->mediaSession:Landroid/media/session/MediaSession;

    .line 8
    .line 9
    const/4 v1, 0x0

    .line 10
    :try_start_0
    invoke-virtual {v0, v1}, Landroid/media/session/MediaSession;->setActive(Z)V

    .line 11
    .line 12
    .line 13
    invoke-virtual {v0}, Landroid/media/session/MediaSession;->release()V
    :try_end_0
    .catch Ljava/lang/Exception; {:try_start_0 .. :try_end_0} :catch_0

    .line 14
    .line 15
    .line 16
    goto :goto_0

    .line 17
    :catch_0
    move-exception v0

    .line 18
    const-string v1, "MediaPlayerActivity"

    .line 19
    .line 20
    const-string v2, "media session release failed"

    .line 21
    .line 22
    invoke-static {v1, v2, v0}, Landroid/util/Log;->w(Ljava/lang/String;Ljava/lang/String;Ljava/lang/Throwable;)I

    .line 23
    .line 24
    .line 25
    :goto_0
    invoke-direct {p0}, Lcom/dsh/mobile/MediaPlayerActivity;->cancelMediaNotification()V

    .line 26
    .line 27
    .line 28
    return-void
.end method

.method private final releasePlayer()V
    .locals 4

    .line 1
    const-string v0, "MediaPlayerActivity"

    .line 2
    .line 3
    iget-object v1, p0, Lcom/dsh/mobile/MediaPlayerActivity;->source:Lcom/dsh/mobile/MediaPlayerActivity$GrowingSource;

    .line 4
    .line 5
    if-eqz v1, :cond_0

    .line 6
    .line 7
    invoke-virtual {v1}, Lcom/dsh/mobile/MediaPlayerActivity$GrowingSource;->snapshot()Ljava/util/List;

    .line 8
    .line 9
    .line 10
    move-result-object v2

    .line 11
    iput-object v2, p0, Lcom/dsh/mobile/MediaPlayerActivity;->readySnapshot:Ljava/util/List;

    .line 12
    .line 13
    invoke-virtual {v1}, Lcom/dsh/mobile/MediaPlayerActivity$GrowingSource;->shutdown()V

    .line 14
    .line 15
    .line 16
    :cond_0
    const/4 v1, 0x0

    .line 17
    iput-object v1, p0, Lcom/dsh/mobile/MediaPlayerActivity;->source:Lcom/dsh/mobile/MediaPlayerActivity$GrowingSource;

    .line 18
    .line 19
    iget-object v2, p0, Lcom/dsh/mobile/MediaPlayerActivity;->player:Landroid/media/MediaPlayer;

    .line 20
    .line 21
    if-eqz v2, :cond_1

    .line 22
    .line 23
    iput-object v1, p0, Lcom/dsh/mobile/MediaPlayerActivity;->player:Landroid/media/MediaPlayer;

    .line 24
    .line 25
    const/4 v3, 0x0

    .line 26
    iput-boolean v3, p0, Lcom/dsh/mobile/MediaPlayerActivity;->prepared:Z

    .line 27
    .line 28
    iput-boolean v3, p0, Lcom/dsh/mobile/MediaPlayerActivity;->playing:Z

    .line 29
    .line 30
    :try_start_0
    invoke-virtual {v2, v1}, Landroid/media/MediaPlayer;->setOnPreparedListener(Landroid/media/MediaPlayer$OnPreparedListener;)V

    .line 31
    .line 32
    .line 33
    invoke-virtual {v2, v1}, Landroid/media/MediaPlayer;->setOnCompletionListener(Landroid/media/MediaPlayer$OnCompletionListener;)V

    .line 34
    .line 35
    .line 36
    invoke-virtual {v2, v1}, Landroid/media/MediaPlayer;->setOnErrorListener(Landroid/media/MediaPlayer$OnErrorListener;)V

    .line 37
    .line 38
    .line 39
    invoke-virtual {v2, v1}, Landroid/media/MediaPlayer;->setOnVideoSizeChangedListener(Landroid/media/MediaPlayer$OnVideoSizeChangedListener;)V
    :try_end_0
    .catch Ljava/lang/Exception; {:try_start_0 .. :try_end_0} :catch_1

    .line 40
    .line 41
    .line 42
    :try_start_1
    invoke-virtual {v2}, Landroid/media/MediaPlayer;->reset()V
    :try_end_1
    .catch Ljava/lang/Exception; {:try_start_1 .. :try_end_1} :catch_0

    .line 43
    .line 44
    .line 45
    goto :goto_0

    .line 46
    :catch_0
    move-exception p0

    .line 47
    :try_start_2
    const-string v1, "reset failed"

    .line 48
    .line 49
    invoke-static {v0, v1, p0}, Landroid/util/Log;->w(Ljava/lang/String;Ljava/lang/String;Ljava/lang/Throwable;)I

    .line 50
    .line 51
    .line 52
    :goto_0
    invoke-virtual {v2}, Landroid/media/MediaPlayer;->release()V
    :try_end_2
    .catch Ljava/lang/Exception; {:try_start_2 .. :try_end_2} :catch_1

    .line 53
    .line 54
    .line 55
    goto :goto_1

    .line 56
    :catch_1
    move-exception p0

    .line 57
    const-string v1, "release failed"

    .line 58
    .line 59
    invoke-static {v0, v1, p0}, Landroid/util/Log;->w(Ljava/lang/String;Ljava/lang/String;Ljava/lang/Throwable;)I

    .line 60
    .line 61
    .line 62
    :cond_1
    :goto_1
    return-void
.end method

.method private final requestAudioFocus()Z
    .locals 5

    .line 1
    iget-boolean v0, p0, Lcom/dsh/mobile/MediaPlayerActivity;->focusHeld:Z

    .line 2
    .line 3
    const/4 v1, 0x1

    .line 4
    if-nez v0, :cond_1

    .line 5
    .line 6
    const-string v0, "audio"

    .line 7
    .line 8
    invoke-virtual {p0, v0}, Landroid/content/Context;->getSystemService(Ljava/lang/String;)Ljava/lang/Object;

    .line 9
    .line 10
    .line 11
    move-result-object v0

    .line 12
    instance-of v2, v0, Landroid/media/AudioManager;

    .line 13
    .line 14
    if-eqz v2, :cond_0

    .line 15
    .line 16
    check-cast v0, Landroid/media/AudioManager;

    .line 17
    .line 18
    goto :goto_0

    .line 19
    :cond_0
    const/4 v0, 0x0

    .line 20
    :goto_0
    if-nez v0, :cond_2

    .line 21
    .line 22
    :cond_1
    return v1

    .line 23
    :cond_2
    sget v2, Landroid/os/Build$VERSION;->SDK_INT:I

    .line 24
    .line 25
    const/16 v3, 0x1a

    .line 26
    .line 27
    const/4 v4, 0x0

    .line 28
    if-lt v2, v3, :cond_3

    .line 29
    .line 30
    new-instance v2, Landroid/media/AudioFocusRequest$Builder;

    .line 31
    .line 32
    invoke-direct {v2, v1}, Landroid/media/AudioFocusRequest$Builder;-><init>(I)V

    .line 33
    .line 34
    .line 35
    invoke-direct {p0}, Lcom/dsh/mobile/MediaPlayerActivity;->audioAttributes()Landroid/media/AudioAttributes;

    .line 36
    .line 37
    .line 38
    move-result-object v3

    .line 39
    invoke-virtual {v2, v3}, Landroid/media/AudioFocusRequest$Builder;->setAudioAttributes(Landroid/media/AudioAttributes;)Landroid/media/AudioFocusRequest$Builder;

    .line 40
    .line 41
    .line 42
    move-result-object v2

    .line 43
    invoke-virtual {v2, v1}, Landroid/media/AudioFocusRequest$Builder;->setWillPauseWhenDucked(Z)Landroid/media/AudioFocusRequest$Builder;

    .line 44
    .line 45
    .line 46
    move-result-object v2

    .line 47
    iget-object v3, p0, Lcom/dsh/mobile/MediaPlayerActivity;->focusListener:Landroid/media/AudioManager$OnAudioFocusChangeListener;

    .line 48
    .line 49
    invoke-virtual {v2, v3}, Landroid/media/AudioFocusRequest$Builder;->setOnAudioFocusChangeListener(Landroid/media/AudioManager$OnAudioFocusChangeListener;)Landroid/media/AudioFocusRequest$Builder;

    .line 50
    .line 51
    .line 52
    move-result-object v2

    .line 53
    invoke-virtual {v2}, Landroid/media/AudioFocusRequest$Builder;->build()Landroid/media/AudioFocusRequest;

    .line 54
    .line 55
    .line 56
    move-result-object v2

    .line 57
    iput-object v2, p0, Lcom/dsh/mobile/MediaPlayerActivity;->focusRequest:Landroid/media/AudioFocusRequest;

    .line 58
    .line 59
    invoke-virtual {v0, v2}, Landroid/media/AudioManager;->requestAudioFocus(Landroid/media/AudioFocusRequest;)I

    .line 60
    .line 61
    .line 62
    move-result v0

    .line 63
    if-ne v0, v1, :cond_4

    .line 64
    .line 65
    goto :goto_1

    .line 66
    :cond_3
    iget-object v2, p0, Lcom/dsh/mobile/MediaPlayerActivity;->focusListener:Landroid/media/AudioManager$OnAudioFocusChangeListener;

    .line 67
    .line 68
    const/4 v3, 0x3

    .line 69
    invoke-virtual {v0, v2, v3, v1}, Landroid/media/AudioManager;->requestAudioFocus(Landroid/media/AudioManager$OnAudioFocusChangeListener;II)I

    .line 70
    .line 71
    .line 72
    move-result v0

    .line 73
    if-eq v0, v1, :cond_5

    .line 74
    .line 75
    :cond_4
    move v1, v4

    .line 76
    :cond_5
    :goto_1
    iput-boolean v1, p0, Lcom/dsh/mobile/MediaPlayerActivity;->focusHeld:Z

    .line 77
    .line 78
    return v1
.end method

.method private final requestRange(JJ)V
    .locals 6

    .line 1
    iget-object v0, p0, Lcom/dsh/mobile/MediaPlayerActivity;->sink:Lcom/dsh/mobile/MediaPlayerActivity$PageEvents;

    .line 2
    .line 3
    if-eqz v0, :cond_0

    .line 4
    .line 5
    iget-object v1, p0, Lcom/dsh/mobile/MediaPlayerActivity;->uri:Ljava/lang/String;

    .line 6
    .line 7
    iget-wide v2, p0, Lcom/dsh/mobile/MediaPlayerActivity;->streamTotal:J

    .line 8
    .line 9
    invoke-static {p3, p4, v2, v3}, Ljava/lang/Math;->min(JJ)J

    .line 10
    .line 11
    .line 12
    move-result-wide v4

    .line 13
    move-wide v2, p1

    .line 14
    invoke-interface/range {v0 .. v5}, Lcom/dsh/mobile/MediaPlayerActivity$PageEvents;->onNeed(Ljava/lang/String;JJ)V

    .line 15
    .line 16
    .line 17
    return-void

    .line 18
    :cond_0
    move-wide v2, p1

    .line 19
    const-string p0, "\u64ad\u653e\u9875\u5df2\u7ecf\u4e0d\u5728\uff0c\u53d6\u4e0d\u5230\u7b2c "

    .line 20
    .line 21
    const-string p1, " \u5b57\u8282"

    .line 22
    .line 23
    invoke-static {p0, v2, v3, p1}, Lc70;->j(Ljava/lang/String;JLjava/lang/String;)Ljava/lang/String;

    .line 24
    .line 25
    .line 26
    move-result-object p0

    .line 27
    invoke-static {p0}, Lkk;->r(Ljava/lang/String;)V

    .line 28
    .line 29
    .line 30
    return-void
.end method

.method private final retryPlayback()V
    .locals 4

    .line 1
    iget-boolean v0, p0, Lcom/dsh/mobile/MediaPlayerActivity;->failed:Z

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
    iput-boolean v0, p0, Lcom/dsh/mobile/MediaPlayerActivity;->failed:Z

    .line 8
    .line 9
    iput-boolean v0, p0, Lcom/dsh/mobile/MediaPlayerActivity;->completed:Z

    .line 10
    .line 11
    const/4 v1, 0x1

    .line 12
    iput-boolean v1, p0, Lcom/dsh/mobile/MediaPlayerActivity;->autoStart:Z

    .line 13
    .line 14
    iget-object v1, p0, Lcom/dsh/mobile/MediaPlayerActivity;->failureGroup:Landroid/widget/LinearLayout;

    .line 15
    .line 16
    const/4 v2, 0x0

    .line 17
    if-eqz v1, :cond_3

    .line 18
    .line 19
    const/16 v3, 0x8

    .line 20
    .line 21
    invoke-virtual {v1, v3}, Landroid/view/View;->setVisibility(I)V

    .line 22
    .line 23
    .line 24
    iget-object v1, p0, Lcom/dsh/mobile/MediaPlayerActivity;->playToggle:Lcom/dsh/mobile/MediaPlayerActivity$PlayToggle;

    .line 25
    .line 26
    if-eqz v1, :cond_2

    .line 27
    .line 28
    invoke-virtual {v1, v3}, Landroid/view/View;->setVisibility(I)V

    .line 29
    .line 30
    .line 31
    iget-object v1, p0, Lcom/dsh/mobile/MediaPlayerActivity;->loadingView:Landroid/widget/TextView;

    .line 32
    .line 33
    if-eqz v1, :cond_1

    .line 34
    .line 35
    invoke-virtual {v1, v0}, Landroid/view/View;->setVisibility(I)V

    .line 36
    .line 37
    .line 38
    iput v0, p0, Lcom/dsh/mobile/MediaPlayerActivity;->videoWidth:I

    .line 39
    .line 40
    iput v0, p0, Lcom/dsh/mobile/MediaPlayerActivity;->videoHeight:I

    .line 41
    .line 42
    invoke-direct {p0}, Lcom/dsh/mobile/MediaPlayerActivity;->layoutVideo()V

    .line 43
    .line 44
    .line 45
    invoke-direct {p0}, Lcom/dsh/mobile/MediaPlayerActivity;->createPlayer()V

    .line 46
    .line 47
    .line 48
    invoke-direct {p0, v0}, Lcom/dsh/mobile/MediaPlayerActivity;->showControls(Z)V

    .line 49
    .line 50
    .line 51
    return-void

    .line 52
    :cond_1
    const-string p0, "loadingView"

    .line 53
    .line 54
    invoke-static {p0}, Lag1;->j(Ljava/lang/String;)V

    .line 55
    .line 56
    .line 57
    throw v2

    .line 58
    :cond_2
    const-string p0, "playToggle"

    .line 59
    .line 60
    invoke-static {p0}, Lag1;->j(Ljava/lang/String;)V

    .line 61
    .line 62
    .line 63
    throw v2

    .line 64
    :cond_3
    const-string p0, "failureGroup"

    .line 65
    .line 66
    invoke-static {p0}, Lag1;->j(Ljava/lang/String;)V

    .line 67
    .line 68
    .line 69
    throw v2
.end method

.method public static synthetic s(Lcom/dsh/mobile/MediaPlayerActivity;)V
    .locals 0

    .line 1
    invoke-static {p0}, Lcom/dsh/mobile/MediaPlayerActivity;->hideControls$lambda$0(Lcom/dsh/mobile/MediaPlayerActivity;)V

    .line 2
    .line 3
    .line 4
    return-void
.end method

.method private final scheduleHide()V
    .locals 3

    .line 1
    invoke-direct {p0}, Lcom/dsh/mobile/MediaPlayerActivity;->cancelAutoHide()V

    .line 2
    .line 3
    .line 4
    iget-boolean v0, p0, Lcom/dsh/mobile/MediaPlayerActivity;->playing:Z

    .line 5
    .line 6
    if-eqz v0, :cond_0

    .line 7
    .line 8
    iget-boolean v0, p0, Lcom/dsh/mobile/MediaPlayerActivity;->controlsVisible:Z

    .line 9
    .line 10
    if-eqz v0, :cond_0

    .line 11
    .line 12
    iget-boolean v0, p0, Lcom/dsh/mobile/MediaPlayerActivity;->scrubbing:Z

    .line 13
    .line 14
    if-nez v0, :cond_0

    .line 15
    .line 16
    iget-object v0, p0, Lcom/dsh/mobile/MediaPlayerActivity;->handler:Landroid/os/Handler;

    .line 17
    .line 18
    iget-object p0, p0, Lcom/dsh/mobile/MediaPlayerActivity;->hideRunnable:Ljava/lang/Runnable;

    .line 19
    .line 20
    const-wide/16 v1, 0xbb8

    .line 21
    .line 22
    invoke-virtual {v0, p0, v1, v2}, Landroid/os/Handler;->postDelayed(Ljava/lang/Runnable;J)Z

    .line 23
    .line 24
    .line 25
    :cond_0
    return-void
.end method

.method private final seekToFraction(F)V
    .locals 3

    .line 1
    iget-object v0, p0, Lcom/dsh/mobile/MediaPlayerActivity;->player:Landroid/media/MediaPlayer;

    .line 2
    .line 3
    if-eqz v0, :cond_0

    .line 4
    .line 5
    iget v1, p0, Lcom/dsh/mobile/MediaPlayerActivity;->durationMs:I

    .line 6
    .line 7
    if-gtz v1, :cond_1

    .line 8
    .line 9
    :cond_0
    return-void

    .line 10
    :cond_1
    int-to-float v1, v1

    .line 11
    mul-float/2addr v1, p1

    .line 12
    float-to-int v1, v1

    .line 13
    :try_start_0
    invoke-virtual {v0, v1}, Landroid/media/MediaPlayer;->seekTo(I)V
    :try_end_0
    .catch Ljava/lang/Exception; {:try_start_0 .. :try_end_0} :catch_0

    .line 14
    .line 15
    .line 16
    const/4 v0, 0x0

    .line 17
    iput-boolean v0, p0, Lcom/dsh/mobile/MediaPlayerActivity;->completed:Z

    .line 18
    .line 19
    iget-object v0, p0, Lcom/dsh/mobile/MediaPlayerActivity;->timeline:Lcom/dsh/mobile/MediaPlayerActivity$TimelineBar;

    .line 20
    .line 21
    const/4 v2, 0x0

    .line 22
    if-eqz v0, :cond_3

    .line 23
    .line 24
    invoke-virtual {v0, p1}, Lcom/dsh/mobile/MediaPlayerActivity$TimelineBar;->setFraction(F)V

    .line 25
    .line 26
    .line 27
    iget-object p1, p0, Lcom/dsh/mobile/MediaPlayerActivity;->timeNow:Landroid/widget/TextView;

    .line 28
    .line 29
    if-eqz p1, :cond_2

    .line 30
    .line 31
    int-to-long v0, v1

    .line 32
    invoke-direct {p0, v0, v1}, Lcom/dsh/mobile/MediaPlayerActivity;->formatTime(J)Ljava/lang/String;

    .line 33
    .line 34
    .line 35
    move-result-object v2

    .line 36
    invoke-virtual {p1, v2}, Landroid/widget/TextView;->setText(Ljava/lang/CharSequence;)V

    .line 37
    .line 38
    .line 39
    invoke-direct {p0, v0, v1}, Lcom/dsh/mobile/MediaPlayerActivity;->updateCaption(J)V

    .line 40
    .line 41
    .line 42
    return-void

    .line 43
    :cond_2
    const-string p0, "timeNow"

    .line 44
    .line 45
    invoke-static {p0}, Lag1;->j(Ljava/lang/String;)V

    .line 46
    .line 47
    .line 48
    throw v2

    .line 49
    :cond_3
    const-string p0, "timeline"

    .line 50
    .line 51
    invoke-static {p0}, Lag1;->j(Ljava/lang/String;)V

    .line 52
    .line 53
    .line 54
    throw v2

    .line 55
    :catch_0
    move-exception p0

    .line 56
    const-string p1, "MediaPlayerActivity"

    .line 57
    .line 58
    const-string v0, "seek failed"

    .line 59
    .line 60
    invoke-static {p1, v0, p0}, Landroid/util/Log;->w(Ljava/lang/String;Ljava/lang/String;Ljava/lang/Throwable;)I

    .line 61
    .line 62
    .line 63
    return-void
.end method

.method private final seekToMs(I)V
    .locals 3

    .line 1
    iget-object v0, p0, Lcom/dsh/mobile/MediaPlayerActivity;->player:Landroid/media/MediaPlayer;

    .line 2
    .line 3
    if-eqz v0, :cond_0

    .line 4
    .line 5
    iget-boolean v1, p0, Lcom/dsh/mobile/MediaPlayerActivity;->prepared:Z

    .line 6
    .line 7
    if-eqz v1, :cond_0

    .line 8
    .line 9
    iget-boolean v1, p0, Lcom/dsh/mobile/MediaPlayerActivity;->failed:Z

    .line 10
    .line 11
    if-nez v1, :cond_0

    .line 12
    .line 13
    iget v1, p0, Lcom/dsh/mobile/MediaPlayerActivity;->durationMs:I

    .line 14
    .line 15
    if-lez v1, :cond_0

    .line 16
    .line 17
    const/4 v2, 0x0

    .line 18
    invoke-static {p1, v2, v1}, Lhw3;->c(III)I

    .line 19
    .line 20
    .line 21
    move-result p1

    .line 22
    :try_start_0
    invoke-virtual {v0, p1}, Landroid/media/MediaPlayer;->seekTo(I)V
    :try_end_0
    .catch Ljava/lang/Exception; {:try_start_0 .. :try_end_0} :catch_0

    .line 23
    .line 24
    .line 25
    iput-boolean v2, p0, Lcom/dsh/mobile/MediaPlayerActivity;->completed:Z

    .line 26
    .line 27
    iput p1, p0, Lcom/dsh/mobile/MediaPlayerActivity;->startAtMs:I

    .line 28
    .line 29
    invoke-direct {p0}, Lcom/dsh/mobile/MediaPlayerActivity;->updateProgress()V

    .line 30
    .line 31
    .line 32
    int-to-long v0, p1

    .line 33
    invoke-direct {p0, v0, v1}, Lcom/dsh/mobile/MediaPlayerActivity;->updateCaption(J)V

    .line 34
    .line 35
    .line 36
    invoke-direct {p0}, Lcom/dsh/mobile/MediaPlayerActivity;->updateMediaSession()V

    .line 37
    .line 38
    .line 39
    return-void

    .line 40
    :catch_0
    move-exception p0

    .line 41
    const-string p1, "MediaPlayerActivity"

    .line 42
    .line 43
    const-string v0, "session seek failed"

    .line 44
    .line 45
    invoke-static {p1, v0, p0}, Landroid/util/Log;->w(Ljava/lang/String;Ljava/lang/String;Ljava/lang/Throwable;)I

    .line 46
    .line 47
    .line 48
    :cond_0
    return-void
.end method

.method private final selectSpeed(F)V
    .locals 1

    .line 1
    iput p1, p0, Lcom/dsh/mobile/MediaPlayerActivity;->speed:F

    .line 2
    .line 3
    sput p1, Lcom/dsh/mobile/MediaPlayerActivity;->lastSpeed:F

    .line 4
    .line 5
    invoke-direct {p0}, Lcom/dsh/mobile/MediaPlayerActivity;->applySpeedSelection()V

    .line 6
    .line 7
    .line 8
    iget-object p1, p0, Lcom/dsh/mobile/MediaPlayerActivity;->player:Landroid/media/MediaPlayer;

    .line 9
    .line 10
    iget-boolean v0, p0, Lcom/dsh/mobile/MediaPlayerActivity;->playing:Z

    .line 11
    .line 12
    if-eqz v0, :cond_0

    .line 13
    .line 14
    iget-boolean v0, p0, Lcom/dsh/mobile/MediaPlayerActivity;->prepared:Z

    .line 15
    .line 16
    if-eqz v0, :cond_0

    .line 17
    .line 18
    if-eqz p1, :cond_0

    .line 19
    .line 20
    invoke-direct {p0, p1}, Lcom/dsh/mobile/MediaPlayerActivity;->applySpeed(Landroid/media/MediaPlayer;)V

    .line 21
    .line 22
    .line 23
    :cond_0
    invoke-direct {p0}, Lcom/dsh/mobile/MediaPlayerActivity;->scheduleHide()V

    .line 24
    .line 25
    .line 26
    return-void
.end method

.method private final showControls(Z)V
    .locals 4

    .line 1
    iget-boolean v0, p0, Lcom/dsh/mobile/MediaPlayerActivity;->controlsVisible:Z

    .line 2
    .line 3
    if-nez v0, :cond_3

    .line 4
    .line 5
    const/4 v0, 0x1

    .line 6
    iput-boolean v0, p0, Lcom/dsh/mobile/MediaPlayerActivity;->controlsVisible:Z

    .line 7
    .line 8
    iget-object v0, p0, Lcom/dsh/mobile/MediaPlayerActivity;->controls:Landroid/widget/FrameLayout;

    .line 9
    .line 10
    const/4 v1, 0x0

    .line 11
    const-string v2, "controls"

    .line 12
    .line 13
    if-eqz v0, :cond_2

    .line 14
    .line 15
    invoke-virtual {v0}, Landroid/view/View;->animate()Landroid/view/ViewPropertyAnimator;

    .line 16
    .line 17
    .line 18
    move-result-object v0

    .line 19
    invoke-virtual {v0}, Landroid/view/ViewPropertyAnimator;->cancel()V

    .line 20
    .line 21
    .line 22
    iget-object v0, p0, Lcom/dsh/mobile/MediaPlayerActivity;->controls:Landroid/widget/FrameLayout;

    .line 23
    .line 24
    if-eqz v0, :cond_1

    .line 25
    .line 26
    const/high16 v3, 0x3f800000    # 1.0f

    .line 27
    .line 28
    invoke-virtual {v0, v3}, Landroid/view/View;->setAlpha(F)V

    .line 29
    .line 30
    .line 31
    iget-object v0, p0, Lcom/dsh/mobile/MediaPlayerActivity;->controls:Landroid/widget/FrameLayout;

    .line 32
    .line 33
    if-eqz v0, :cond_0

    .line 34
    .line 35
    const/4 v1, 0x0

    .line 36
    invoke-virtual {v0, v1}, Landroid/view/View;->setVisibility(I)V

    .line 37
    .line 38
    .line 39
    goto :goto_0

    .line 40
    :cond_0
    invoke-static {v2}, Lag1;->j(Ljava/lang/String;)V

    .line 41
    .line 42
    .line 43
    throw v1

    .line 44
    :cond_1
    invoke-static {v2}, Lag1;->j(Ljava/lang/String;)V

    .line 45
    .line 46
    .line 47
    throw v1

    .line 48
    :cond_2
    invoke-static {v2}, Lag1;->j(Ljava/lang/String;)V

    .line 49
    .line 50
    .line 51
    throw v1

    .line 52
    :cond_3
    :goto_0
    invoke-direct {p0}, Lcom/dsh/mobile/MediaPlayerActivity;->startTicker()V

    .line 53
    .line 54
    .line 55
    if-eqz p1, :cond_4

    .line 56
    .line 57
    invoke-direct {p0}, Lcom/dsh/mobile/MediaPlayerActivity;->scheduleHide()V

    .line 58
    .line 59
    .line 60
    return-void

    .line 61
    :cond_4
    invoke-direct {p0}, Lcom/dsh/mobile/MediaPlayerActivity;->cancelAutoHide()V

    .line 62
    .line 63
    .line 64
    return-void
.end method

.method public static synthetic showControls$default(Lcom/dsh/mobile/MediaPlayerActivity;ZILjava/lang/Object;)V
    .locals 0

    .line 1
    const/4 p3, 0x1

    .line 2
    and-int/2addr p2, p3

    .line 3
    if-eqz p2, :cond_0

    .line 4
    .line 5
    move p1, p3

    .line 6
    :cond_0
    invoke-direct {p0, p1}, Lcom/dsh/mobile/MediaPlayerActivity;->showControls(Z)V

    .line 7
    .line 8
    .line 9
    return-void
.end method

.method private final speedLabelOf(F)Ljava/lang/String;
    .locals 2

    .line 1
    float-to-int p0, p1

    .line 2
    int-to-float v0, p0

    .line 3
    cmpg-float v0, p1, v0

    .line 4
    .line 5
    const-string v1, "\u00d7"

    .line 6
    .line 7
    if-nez v0, :cond_0

    .line 8
    .line 9
    new-instance p1, Ljava/lang/StringBuilder;

    .line 10
    .line 11
    invoke-direct {p1}, Ljava/lang/StringBuilder;-><init>()V

    .line 12
    .line 13
    .line 14
    invoke-virtual {p1, p0}, Ljava/lang/StringBuilder;->append(I)Ljava/lang/StringBuilder;

    .line 15
    .line 16
    .line 17
    invoke-virtual {p1, v1}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 18
    .line 19
    .line 20
    invoke-virtual {p1}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    .line 21
    .line 22
    .line 23
    move-result-object p0

    .line 24
    return-object p0

    .line 25
    :cond_0
    new-instance p0, Ljava/lang/StringBuilder;

    .line 26
    .line 27
    invoke-direct {p0}, Ljava/lang/StringBuilder;-><init>()V

    .line 28
    .line 29
    .line 30
    invoke-virtual {p0, p1}, Ljava/lang/StringBuilder;->append(F)Ljava/lang/StringBuilder;

    .line 31
    .line 32
    .line 33
    invoke-virtual {p0, v1}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 34
    .line 35
    .line 36
    invoke-virtual {p0}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    .line 37
    .line 38
    .line 39
    move-result-object p0

    .line 40
    return-object p0
.end method

.method private final startCaptionTicker()V
    .locals 4

    .line 1
    iget-object v0, p0, Lcom/dsh/mobile/MediaPlayerActivity;->handler:Landroid/os/Handler;

    .line 2
    .line 3
    iget-object v1, p0, Lcom/dsh/mobile/MediaPlayerActivity;->captionTicker:Lcom/dsh/mobile/MediaPlayerActivity$captionTicker$1;

    .line 4
    .line 5
    invoke-virtual {v0, v1}, Landroid/os/Handler;->removeCallbacks(Ljava/lang/Runnable;)V

    .line 6
    .line 7
    .line 8
    iget-object v0, p0, Lcom/dsh/mobile/MediaPlayerActivity;->captionView:Landroid/widget/TextView;

    .line 9
    .line 10
    if-nez v0, :cond_0

    .line 11
    .line 12
    return-void

    .line 13
    :cond_0
    const/4 v0, 0x1

    .line 14
    const/4 v1, 0x0

    .line 15
    const-wide/16 v2, 0x0

    .line 16
    .line 17
    invoke-static {p0, v2, v3, v0, v1}, Lcom/dsh/mobile/MediaPlayerActivity;->updateCaption$default(Lcom/dsh/mobile/MediaPlayerActivity;JILjava/lang/Object;)V

    .line 18
    .line 19
    .line 20
    iget-object v0, p0, Lcom/dsh/mobile/MediaPlayerActivity;->handler:Landroid/os/Handler;

    .line 21
    .line 22
    iget-object p0, p0, Lcom/dsh/mobile/MediaPlayerActivity;->captionTicker:Lcom/dsh/mobile/MediaPlayerActivity$captionTicker$1;

    .line 23
    .line 24
    const-wide/16 v1, 0xfa

    .line 25
    .line 26
    invoke-virtual {v0, p0, v1, v2}, Landroid/os/Handler;->postDelayed(Ljava/lang/Runnable;J)Z

    .line 27
    .line 28
    .line 29
    return-void
.end method

.method private final startPlayback()V
    .locals 3

    .line 1
    iget-object v0, p0, Lcom/dsh/mobile/MediaPlayerActivity;->player:Landroid/media/MediaPlayer;

    .line 2
    .line 3
    if-eqz v0, :cond_2

    .line 4
    .line 5
    iget-boolean v1, p0, Lcom/dsh/mobile/MediaPlayerActivity;->prepared:Z

    .line 6
    .line 7
    if-eqz v1, :cond_2

    .line 8
    .line 9
    iget-boolean v1, p0, Lcom/dsh/mobile/MediaPlayerActivity;->failed:Z

    .line 10
    .line 11
    if-nez v1, :cond_2

    .line 12
    .line 13
    invoke-direct {p0}, Lcom/dsh/mobile/MediaPlayerActivity;->requestAudioFocus()Z

    .line 14
    .line 15
    .line 16
    move-result v1

    .line 17
    const/4 v2, 0x0

    .line 18
    if-nez v1, :cond_0

    .line 19
    .line 20
    iput-boolean v2, p0, Lcom/dsh/mobile/MediaPlayerActivity;->playing:Z

    .line 21
    .line 22
    invoke-direct {p0}, Lcom/dsh/mobile/MediaPlayerActivity;->updatePlayUi()V

    .line 23
    .line 24
    .line 25
    invoke-direct {p0, v2}, Lcom/dsh/mobile/MediaPlayerActivity;->showControls(Z)V

    .line 26
    .line 27
    .line 28
    return-void

    .line 29
    :cond_0
    :try_start_0
    iget-boolean v1, p0, Lcom/dsh/mobile/MediaPlayerActivity;->completed:Z

    .line 30
    .line 31
    if-eqz v1, :cond_1

    .line 32
    .line 33
    invoke-virtual {v0, v2}, Landroid/media/MediaPlayer;->seekTo(I)V

    .line 34
    .line 35
    .line 36
    iput-boolean v2, p0, Lcom/dsh/mobile/MediaPlayerActivity;->completed:Z

    .line 37
    .line 38
    :cond_1
    invoke-virtual {v0}, Landroid/media/MediaPlayer;->start()V

    .line 39
    .line 40
    .line 41
    invoke-direct {p0, v0}, Lcom/dsh/mobile/MediaPlayerActivity;->applySpeed(Landroid/media/MediaPlayer;)V
    :try_end_0
    .catch Ljava/lang/Exception; {:try_start_0 .. :try_end_0} :catch_0

    .line 42
    .line 43
    .line 44
    const/4 v0, 0x1

    .line 45
    iput-boolean v0, p0, Lcom/dsh/mobile/MediaPlayerActivity;->playing:Z

    .line 46
    .line 47
    invoke-direct {p0, v0}, Lcom/dsh/mobile/MediaPlayerActivity;->keepScreenOn(Z)V

    .line 48
    .line 49
    .line 50
    invoke-direct {p0}, Lcom/dsh/mobile/MediaPlayerActivity;->startCaptionTicker()V

    .line 51
    .line 52
    .line 53
    invoke-direct {p0}, Lcom/dsh/mobile/MediaPlayerActivity;->updatePlayUi()V

    .line 54
    .line 55
    .line 56
    invoke-direct {p0}, Lcom/dsh/mobile/MediaPlayerActivity;->ensurePlaybackService()V

    .line 57
    .line 58
    .line 59
    invoke-direct {p0}, Lcom/dsh/mobile/MediaPlayerActivity;->updateMediaSession()V

    .line 60
    .line 61
    .line 62
    invoke-direct {p0, v2}, Lcom/dsh/mobile/MediaPlayerActivity;->showControls(Z)V

    .line 63
    .line 64
    .line 65
    invoke-direct {p0}, Lcom/dsh/mobile/MediaPlayerActivity;->scheduleHide()V

    .line 66
    .line 67
    .line 68
    return-void

    .line 69
    :catch_0
    move-exception v0

    .line 70
    const-string v1, "MediaPlayerActivity"

    .line 71
    .line 72
    const-string v2, "start failed"

    .line 73
    .line 74
    invoke-static {v1, v2, v0}, Landroid/util/Log;->w(Ljava/lang/String;Ljava/lang/String;Ljava/lang/Throwable;)I

    .line 75
    .line 76
    .line 77
    const-string v0, "media_open_failed"

    .line 78
    .line 79
    invoke-direct {p0, v0}, Lcom/dsh/mobile/MediaPlayerActivity;->handlePlaybackFailure(Ljava/lang/String;)V

    .line 80
    .line 81
    .line 82
    :cond_2
    return-void
.end method

.method private final startTicker()V
    .locals 3

    .line 1
    iget-object v0, p0, Lcom/dsh/mobile/MediaPlayerActivity;->handler:Landroid/os/Handler;

    .line 2
    .line 3
    iget-object v1, p0, Lcom/dsh/mobile/MediaPlayerActivity;->ticker:Lcom/dsh/mobile/MediaPlayerActivity$ticker$1;

    .line 4
    .line 5
    invoke-virtual {v0, v1}, Landroid/os/Handler;->removeCallbacks(Ljava/lang/Runnable;)V

    .line 6
    .line 7
    .line 8
    iget-boolean v0, p0, Lcom/dsh/mobile/MediaPlayerActivity;->playing:Z

    .line 9
    .line 10
    if-eqz v0, :cond_0

    .line 11
    .line 12
    iget-boolean v0, p0, Lcom/dsh/mobile/MediaPlayerActivity;->controlsVisible:Z

    .line 13
    .line 14
    if-eqz v0, :cond_0

    .line 15
    .line 16
    iget-boolean v0, p0, Lcom/dsh/mobile/MediaPlayerActivity;->scrubbing:Z

    .line 17
    .line 18
    if-nez v0, :cond_0

    .line 19
    .line 20
    invoke-direct {p0}, Lcom/dsh/mobile/MediaPlayerActivity;->updateProgress()V

    .line 21
    .line 22
    .line 23
    iget-object v0, p0, Lcom/dsh/mobile/MediaPlayerActivity;->handler:Landroid/os/Handler;

    .line 24
    .line 25
    iget-object p0, p0, Lcom/dsh/mobile/MediaPlayerActivity;->ticker:Lcom/dsh/mobile/MediaPlayerActivity$ticker$1;

    .line 26
    .line 27
    const-wide/16 v1, 0xfa

    .line 28
    .line 29
    invoke-virtual {v0, p0, v1, v2}, Landroid/os/Handler;->postDelayed(Ljava/lang/Runnable;J)Z

    .line 30
    .line 31
    .line 32
    :cond_0
    return-void
.end method

.method private final stopCaptionTicker()V
    .locals 1

    .line 1
    iget-object v0, p0, Lcom/dsh/mobile/MediaPlayerActivity;->handler:Landroid/os/Handler;

    .line 2
    .line 3
    iget-object p0, p0, Lcom/dsh/mobile/MediaPlayerActivity;->captionTicker:Lcom/dsh/mobile/MediaPlayerActivity$captionTicker$1;

    .line 4
    .line 5
    invoke-virtual {v0, p0}, Landroid/os/Handler;->removeCallbacks(Ljava/lang/Runnable;)V

    .line 6
    .line 7
    .line 8
    return-void
.end method

.method private final stopPlaybackService()V
    .locals 3

    .line 1
    iget-boolean v0, p0, Lcom/dsh/mobile/MediaPlayerActivity;->playbackServiceActive:Z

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
    iput-boolean v0, p0, Lcom/dsh/mobile/MediaPlayerActivity;->playbackServiceActive:Z

    .line 8
    .line 9
    sget-object v0, Lcom/dsh/mobile/MediaPlaybackService;->Companion:Lcom/dsh/mobile/MediaPlaybackService$Companion;

    .line 10
    .line 11
    const/4 v1, 0x2

    .line 12
    const/4 v2, 0x0

    .line 13
    invoke-static {v0, p0, v2, v1, v2}, Lcom/dsh/mobile/MediaPlaybackService$Companion;->stop$default(Lcom/dsh/mobile/MediaPlaybackService$Companion;Landroid/content/Context;Ljava/lang/String;ILjava/lang/Object;)V

    .line 14
    .line 15
    .line 16
    return-void
.end method

.method private final stopTicker()V
    .locals 1

    .line 1
    iget-object v0, p0, Lcom/dsh/mobile/MediaPlayerActivity;->handler:Landroid/os/Handler;

    .line 2
    .line 3
    iget-object p0, p0, Lcom/dsh/mobile/MediaPlayerActivity;->ticker:Lcom/dsh/mobile/MediaPlayerActivity$ticker$1;

    .line 4
    .line 5
    invoke-virtual {v0, p0}, Landroid/os/Handler;->removeCallbacks(Ljava/lang/Runnable;)V

    .line 6
    .line 7
    .line 8
    return-void
.end method

.method private final storeResumePosition(I)V
    .locals 2

    .line 1
    iget v0, p0, Lcom/dsh/mobile/MediaPlayerActivity;->durationMs:I

    .line 2
    .line 3
    if-lez v0, :cond_0

    .line 4
    .line 5
    iget-object v0, p0, Lcom/dsh/mobile/MediaPlayerActivity;->resumeKey:Ljava/lang/String;

    .line 6
    .line 7
    invoke-interface {v0}, Ljava/lang/CharSequence;->length()I

    .line 8
    .line 9
    .line 10
    move-result v0

    .line 11
    if-eqz v0, :cond_0

    .line 12
    .line 13
    const/16 v0, 0xbb8

    .line 14
    .line 15
    if-lt p1, v0, :cond_0

    .line 16
    .line 17
    iget v0, p0, Lcom/dsh/mobile/MediaPlayerActivity;->durationMs:I

    .line 18
    .line 19
    sub-int/2addr v0, p1

    .line 20
    const/16 v1, 0x2710

    .line 21
    .line 22
    if-lt v0, v1, :cond_0

    .line 23
    .line 24
    sget-object v0, Lcom/dsh/mobile/MediaPlayerActivity;->resumePositions:Ljava/util/LinkedHashMap;

    .line 25
    .line 26
    iget-object p0, p0, Lcom/dsh/mobile/MediaPlayerActivity;->resumeKey:Ljava/lang/String;

    .line 27
    .line 28
    invoke-static {p1}, Ljava/lang/Integer;->valueOf(I)Ljava/lang/Integer;

    .line 29
    .line 30
    .line 31
    move-result-object p1

    .line 32
    invoke-interface {v0, p0, p1}, Ljava/util/Map;->put(Ljava/lang/Object;Ljava/lang/Object;)Ljava/lang/Object;

    .line 33
    .line 34
    .line 35
    :goto_0
    sget-object p0, Lcom/dsh/mobile/MediaPlayerActivity;->resumePositions:Ljava/util/LinkedHashMap;

    .line 36
    .line 37
    invoke-virtual {p0}, Ljava/util/AbstractMap;->size()I

    .line 38
    .line 39
    .line 40
    move-result p1

    .line 41
    const/16 v0, 0x8

    .line 42
    .line 43
    if-le p1, v0, :cond_0

    .line 44
    .line 45
    invoke-virtual {p0}, Ljava/util/LinkedHashMap;->keySet()Ljava/util/Set;

    .line 46
    .line 47
    .line 48
    move-result-object p1

    .line 49
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 50
    .line 51
    .line 52
    invoke-static {p1}, Lp20;->z(Ljava/lang/Iterable;)Ljava/lang/Object;

    .line 53
    .line 54
    .line 55
    move-result-object p1

    .line 56
    check-cast p1, Ljava/lang/String;

    .line 57
    .line 58
    if-eqz p1, :cond_0

    .line 59
    .line 60
    invoke-virtual {p0, p1}, Ljava/util/AbstractMap;->remove(Ljava/lang/Object;)Ljava/lang/Object;

    .line 61
    .line 62
    .line 63
    goto :goto_0

    .line 64
    :cond_0
    return-void
.end method

.method public static synthetic t(Lcom/dsh/mobile/MediaPlayerActivity;)V
    .locals 0

    .line 1
    invoke-static {p0}, Lcom/dsh/mobile/MediaPlayerActivity;->focusListener$lambda$0$0(Lcom/dsh/mobile/MediaPlayerActivity;)V

    .line 2
    .line 3
    .line 4
    return-void
.end method

.method private final timeLabel(Ljava/lang/String;)Landroid/widget/TextView;
    .locals 1

    .line 1
    new-instance v0, Landroid/widget/TextView;

    .line 2
    .line 3
    invoke-direct {v0, p0}, Landroid/widget/TextView;-><init>(Landroid/content/Context;)V

    .line 4
    .line 5
    .line 6
    invoke-virtual {v0, p1}, Landroid/widget/TextView;->setText(Ljava/lang/CharSequence;)V

    .line 7
    .line 8
    .line 9
    sget p0, Lcom/dsh/mobile/MediaPlayerActivity;->TEXT_SECONDARY:I

    .line 10
    .line 11
    invoke-virtual {v0, p0}, Landroid/widget/TextView;->setTextColor(I)V

    .line 12
    .line 13
    .line 14
    const/high16 p0, 0x41400000    # 12.0f

    .line 15
    .line 16
    invoke-virtual {v0, p0}, Landroid/widget/TextView;->setTextSize(F)V

    .line 17
    .line 18
    .line 19
    sget-object p0, Landroid/graphics/Typeface;->MONOSPACE:Landroid/graphics/Typeface;

    .line 20
    .line 21
    invoke-virtual {v0, p0}, Landroid/widget/TextView;->setTypeface(Landroid/graphics/Typeface;)V

    .line 22
    .line 23
    .line 24
    return-object v0
.end method

.method private final togglePlayback()V
    .locals 1

    .line 1
    iget-boolean v0, p0, Lcom/dsh/mobile/MediaPlayerActivity;->prepared:Z

    .line 2
    .line 3
    if-eqz v0, :cond_1

    .line 4
    .line 5
    iget-boolean v0, p0, Lcom/dsh/mobile/MediaPlayerActivity;->failed:Z

    .line 6
    .line 7
    if-nez v0, :cond_1

    .line 8
    .line 9
    iget-boolean v0, p0, Lcom/dsh/mobile/MediaPlayerActivity;->playing:Z

    .line 10
    .line 11
    if-eqz v0, :cond_0

    .line 12
    .line 13
    invoke-direct {p0}, Lcom/dsh/mobile/MediaPlayerActivity;->pausePlayback()V

    .line 14
    .line 15
    .line 16
    return-void

    .line 17
    :cond_0
    invoke-direct {p0}, Lcom/dsh/mobile/MediaPlayerActivity;->startPlayback()V

    .line 18
    .line 19
    .line 20
    :cond_1
    return-void
.end method

.method public static synthetic u(Lcom/dsh/mobile/MediaPlayerActivity;F)Ln13;
    .locals 0

    .line 1
    invoke-static {p0, p1}, Lcom/dsh/mobile/MediaPlayerActivity;->buildBottomBar$lambda$0$2(Lcom/dsh/mobile/MediaPlayerActivity;F)Ln13;

    .line 2
    .line 3
    .line 4
    move-result-object p0

    .line 5
    return-object p0
.end method

.method private final unregisterNoisyReceiver()V
    .locals 2

    .line 1
    iget-object v0, p0, Lcom/dsh/mobile/MediaPlayerActivity;->noisyReceiver:Landroid/content/BroadcastReceiver;

    .line 2
    .line 3
    if-nez v0, :cond_0

    .line 4
    .line 5
    return-void

    .line 6
    :cond_0
    const/4 v1, 0x0

    .line 7
    iput-object v1, p0, Lcom/dsh/mobile/MediaPlayerActivity;->noisyReceiver:Landroid/content/BroadcastReceiver;

    .line 8
    .line 9
    :try_start_0
    invoke-virtual {p0, v0}, Landroid/content/Context;->unregisterReceiver(Landroid/content/BroadcastReceiver;)V
    :try_end_0
    .catch Ljava/lang/Exception; {:try_start_0 .. :try_end_0} :catch_0

    .line 10
    .line 11
    .line 12
    return-void

    .line 13
    :catch_0
    move-exception p0

    .line 14
    const-string v0, "MediaPlayerActivity"

    .line 15
    .line 16
    const-string v1, "noisy receiver unregister failed"

    .line 17
    .line 18
    invoke-static {v0, v1, p0}, Landroid/util/Log;->w(Ljava/lang/String;Ljava/lang/String;Ljava/lang/Throwable;)I

    .line 19
    .line 20
    .line 21
    return-void
.end method

.method private final updateCaption(J)V
    .locals 3

    .line 1
    iget-object v0, p0, Lcom/dsh/mobile/MediaPlayerActivity;->captionView:Landroid/widget/TextView;

    .line 2
    .line 3
    if-eqz v0, :cond_2

    .line 4
    .line 5
    iget-boolean v1, p0, Lcom/dsh/mobile/MediaPlayerActivity;->prepared:Z

    .line 6
    .line 7
    const-string v2, ""

    .line 8
    .line 9
    if-eqz v1, :cond_1

    .line 10
    .line 11
    iget-boolean v1, p0, Lcom/dsh/mobile/MediaPlayerActivity;->failed:Z

    .line 12
    .line 13
    if-nez v1, :cond_1

    .line 14
    .line 15
    iget-boolean v1, p0, Lcom/dsh/mobile/MediaPlayerActivity;->completed:Z

    .line 16
    .line 17
    if-nez v1, :cond_1

    .line 18
    .line 19
    invoke-direct {p0, p1, p2}, Lcom/dsh/mobile/MediaPlayerActivity;->captionAt(J)Lcom/dsh/mobile/CaptionCue;

    .line 20
    .line 21
    .line 22
    move-result-object p1

    .line 23
    if-eqz p1, :cond_0

    .line 24
    .line 25
    invoke-virtual {p1}, Lcom/dsh/mobile/CaptionCue;->getText()Ljava/lang/String;

    .line 26
    .line 27
    .line 28
    move-result-object p1

    .line 29
    goto :goto_0

    .line 30
    :cond_0
    const/4 p1, 0x0

    .line 31
    :goto_0
    if-eqz p1, :cond_1

    .line 32
    .line 33
    move-object v2, p1

    .line 34
    :cond_1
    iget-object p1, p0, Lcom/dsh/mobile/MediaPlayerActivity;->captionText:Ljava/lang/String;

    .line 35
    .line 36
    invoke-virtual {v2, p1}, Ljava/lang/Object;->equals(Ljava/lang/Object;)Z

    .line 37
    .line 38
    .line 39
    move-result p1

    .line 40
    if-eqz p1, :cond_3

    .line 41
    .line 42
    :cond_2
    return-void

    .line 43
    :cond_3
    iput-object v2, p0, Lcom/dsh/mobile/MediaPlayerActivity;->captionText:Ljava/lang/String;

    .line 44
    .line 45
    invoke-interface {v2}, Ljava/lang/CharSequence;->length()I

    .line 46
    .line 47
    .line 48
    move-result p0

    .line 49
    if-nez p0, :cond_4

    .line 50
    .line 51
    const/16 p0, 0x8

    .line 52
    .line 53
    invoke-virtual {v0, p0}, Landroid/view/View;->setVisibility(I)V

    .line 54
    .line 55
    .line 56
    return-void

    .line 57
    :cond_4
    invoke-virtual {v0, v2}, Landroid/widget/TextView;->setText(Ljava/lang/CharSequence;)V

    .line 58
    .line 59
    .line 60
    const/4 p0, 0x0

    .line 61
    invoke-virtual {v0, p0}, Landroid/view/View;->setVisibility(I)V

    .line 62
    .line 63
    .line 64
    return-void
.end method

.method public static synthetic updateCaption$default(Lcom/dsh/mobile/MediaPlayerActivity;JILjava/lang/Object;)V
    .locals 0

    .line 1
    and-int/lit8 p3, p3, 0x1

    .line 2
    .line 3
    if-eqz p3, :cond_0

    .line 4
    .line 5
    invoke-direct {p0}, Lcom/dsh/mobile/MediaPlayerActivity;->currentPositionOrStart()I

    .line 6
    .line 7
    .line 8
    move-result p1

    .line 9
    int-to-long p1, p1

    .line 10
    :cond_0
    invoke-direct {p0, p1, p2}, Lcom/dsh/mobile/MediaPlayerActivity;->updateCaption(J)V

    .line 11
    .line 12
    .line 13
    return-void
.end method

.method private final updateDurationUi()V
    .locals 4

    .line 1
    iget-object v0, p0, Lcom/dsh/mobile/MediaPlayerActivity;->timeTotal:Landroid/widget/TextView;

    .line 2
    .line 3
    const/4 v1, 0x0

    .line 4
    if-eqz v0, :cond_4

    .line 5
    .line 6
    iget v2, p0, Lcom/dsh/mobile/MediaPlayerActivity;->durationMs:I

    .line 7
    .line 8
    if-lez v2, :cond_0

    .line 9
    .line 10
    int-to-long v2, v2

    .line 11
    invoke-direct {p0, v2, v3}, Lcom/dsh/mobile/MediaPlayerActivity;->formatTime(J)Ljava/lang/String;

    .line 12
    .line 13
    .line 14
    move-result-object v2

    .line 15
    goto :goto_0

    .line 16
    :cond_0
    const-string v2, "--:--"

    .line 17
    .line 18
    :goto_0
    invoke-virtual {v0, v2}, Landroid/widget/TextView;->setText(Ljava/lang/CharSequence;)V

    .line 19
    .line 20
    .line 21
    iget-object v0, p0, Lcom/dsh/mobile/MediaPlayerActivity;->timeline:Lcom/dsh/mobile/MediaPlayerActivity$TimelineBar;

    .line 22
    .line 23
    if-eqz v0, :cond_3

    .line 24
    .line 25
    iget v2, p0, Lcom/dsh/mobile/MediaPlayerActivity;->durationMs:I

    .line 26
    .line 27
    if-lez v2, :cond_1

    .line 28
    .line 29
    const/4 v2, 0x1

    .line 30
    goto :goto_1

    .line 31
    :cond_1
    const/4 v2, 0x0

    .line 32
    :goto_1
    invoke-virtual {v0, v2}, Lcom/dsh/mobile/MediaPlayerActivity$TimelineBar;->setScrubbable(Z)V

    .line 33
    .line 34
    .line 35
    iget-object v0, p0, Lcom/dsh/mobile/MediaPlayerActivity;->timeNow:Landroid/widget/TextView;

    .line 36
    .line 37
    if-eqz v0, :cond_2

    .line 38
    .line 39
    invoke-direct {p0}, Lcom/dsh/mobile/MediaPlayerActivity;->currentPositionOrStart()I

    .line 40
    .line 41
    .line 42
    move-result v1

    .line 43
    int-to-long v1, v1

    .line 44
    invoke-direct {p0, v1, v2}, Lcom/dsh/mobile/MediaPlayerActivity;->formatTime(J)Ljava/lang/String;

    .line 45
    .line 46
    .line 47
    move-result-object p0

    .line 48
    invoke-virtual {v0, p0}, Landroid/widget/TextView;->setText(Ljava/lang/CharSequence;)V

    .line 49
    .line 50
    .line 51
    return-void

    .line 52
    :cond_2
    const-string p0, "timeNow"

    .line 53
    .line 54
    invoke-static {p0}, Lag1;->j(Ljava/lang/String;)V

    .line 55
    .line 56
    .line 57
    throw v1

    .line 58
    :cond_3
    const-string p0, "timeline"

    .line 59
    .line 60
    invoke-static {p0}, Lag1;->j(Ljava/lang/String;)V

    .line 61
    .line 62
    .line 63
    throw v1

    .line 64
    :cond_4
    const-string p0, "timeTotal"

    .line 65
    .line 66
    invoke-static {p0}, Lag1;->j(Ljava/lang/String;)V

    .line 67
    .line 68
    .line 69
    throw v1
.end method

.method private final updateMediaSession()V
    .locals 7

    .line 1
    iget-object v0, p0, Lcom/dsh/mobile/MediaPlayerActivity;->mediaSession:Landroid/media/session/MediaSession;

    .line 2
    .line 3
    if-nez v0, :cond_0

    .line 4
    .line 5
    return-void

    .line 6
    :cond_0
    :try_start_0
    iget-boolean v1, p0, Lcom/dsh/mobile/MediaPlayerActivity;->failed:Z

    .line 7
    .line 8
    if-eqz v1, :cond_1

    .line 9
    .line 10
    const/4 v1, 0x7

    .line 11
    goto :goto_0

    .line 12
    :cond_1
    iget-boolean v1, p0, Lcom/dsh/mobile/MediaPlayerActivity;->playing:Z

    .line 13
    .line 14
    if-eqz v1, :cond_2

    .line 15
    .line 16
    const/4 v1, 0x3

    .line 17
    goto :goto_0

    .line 18
    :cond_2
    iget-boolean v1, p0, Lcom/dsh/mobile/MediaPlayerActivity;->completed:Z

    .line 19
    .line 20
    if-eqz v1, :cond_3

    .line 21
    .line 22
    const/4 v1, 0x1

    .line 23
    goto :goto_0

    .line 24
    :cond_3
    iget-boolean v1, p0, Lcom/dsh/mobile/MediaPlayerActivity;->prepared:Z

    .line 25
    .line 26
    if-eqz v1, :cond_4

    .line 27
    .line 28
    const/4 v1, 0x2

    .line 29
    goto :goto_0

    .line 30
    :cond_4
    const/4 v1, 0x6

    .line 31
    :goto_0
    invoke-direct {p0}, Lcom/dsh/mobile/MediaPlayerActivity;->currentPositionOrStart()I

    .line 32
    .line 33
    .line 34
    move-result v2

    .line 35
    int-to-long v2, v2

    .line 36
    new-instance v4, Landroid/media/session/PlaybackState$Builder;

    .line 37
    .line 38
    invoke-direct {v4}, Landroid/media/session/PlaybackState$Builder;-><init>()V

    .line 39
    .line 40
    .line 41
    const-wide/16 v5, 0x307

    .line 42
    .line 43
    invoke-virtual {v4, v5, v6}, Landroid/media/session/PlaybackState$Builder;->setActions(J)Landroid/media/session/PlaybackState$Builder;

    .line 44
    .line 45
    .line 46
    move-result-object v4

    .line 47
    iget-boolean v5, p0, Lcom/dsh/mobile/MediaPlayerActivity;->playing:Z

    .line 48
    .line 49
    if-eqz v5, :cond_5

    .line 50
    .line 51
    iget v5, p0, Lcom/dsh/mobile/MediaPlayerActivity;->speed:F

    .line 52
    .line 53
    goto :goto_1

    .line 54
    :cond_5
    const/4 v5, 0x0

    .line 55
    :goto_1
    invoke-virtual {v4, v1, v2, v3, v5}, Landroid/media/session/PlaybackState$Builder;->setState(IJF)Landroid/media/session/PlaybackState$Builder;

    .line 56
    .line 57
    .line 58
    move-result-object v1

    .line 59
    invoke-virtual {v1}, Landroid/media/session/PlaybackState$Builder;->build()Landroid/media/session/PlaybackState;

    .line 60
    .line 61
    .line 62
    move-result-object v1

    .line 63
    invoke-virtual {v0, v1}, Landroid/media/session/MediaSession;->setPlaybackState(Landroid/media/session/PlaybackState;)V

    .line 64
    .line 65
    .line 66
    iget-object v1, p0, Lcom/dsh/mobile/MediaPlayerActivity;->title:Ljava/lang/String;

    .line 67
    .line 68
    invoke-interface {v1}, Ljava/lang/CharSequence;->length()I

    .line 69
    .line 70
    .line 71
    move-result v1

    .line 72
    if-gtz v1, :cond_6

    .line 73
    .line 74
    iget v1, p0, Lcom/dsh/mobile/MediaPlayerActivity;->durationMs:I

    .line 75
    .line 76
    if-lez v1, :cond_7

    .line 77
    .line 78
    :cond_6
    new-instance v1, Landroid/media/MediaMetadata$Builder;

    .line 79
    .line 80
    invoke-direct {v1}, Landroid/media/MediaMetadata$Builder;-><init>()V

    .line 81
    .line 82
    .line 83
    const-string v2, "android.media.metadata.TITLE"

    .line 84
    .line 85
    iget-object v3, p0, Lcom/dsh/mobile/MediaPlayerActivity;->title:Ljava/lang/String;

    .line 86
    .line 87
    invoke-virtual {v1, v2, v3}, Landroid/media/MediaMetadata$Builder;->putString(Ljava/lang/String;Ljava/lang/String;)Landroid/media/MediaMetadata$Builder;

    .line 88
    .line 89
    .line 90
    move-result-object v1

    .line 91
    const-string v2, "android.media.metadata.DURATION"

    .line 92
    .line 93
    iget v3, p0, Lcom/dsh/mobile/MediaPlayerActivity;->durationMs:I

    .line 94
    .line 95
    int-to-long v3, v3

    .line 96
    invoke-virtual {v1, v2, v3, v4}, Landroid/media/MediaMetadata$Builder;->putLong(Ljava/lang/String;J)Landroid/media/MediaMetadata$Builder;

    .line 97
    .line 98
    .line 99
    move-result-object v1

    .line 100
    invoke-virtual {v1}, Landroid/media/MediaMetadata$Builder;->build()Landroid/media/MediaMetadata;

    .line 101
    .line 102
    .line 103
    move-result-object v1

    .line 104
    invoke-virtual {v0, v1}, Landroid/media/session/MediaSession;->setMetadata(Landroid/media/MediaMetadata;)V

    .line 105
    .line 106
    .line 107
    :cond_7
    invoke-direct {p0}, Lcom/dsh/mobile/MediaPlayerActivity;->postMediaNotification()V
    :try_end_0
    .catch Ljava/lang/Exception; {:try_start_0 .. :try_end_0} :catch_0

    .line 108
    .line 109
    .line 110
    return-void

    .line 111
    :catch_0
    move-exception p0

    .line 112
    const-string v0, "MediaPlayerActivity"

    .line 113
    .line 114
    const-string v1, "media session update failed"

    .line 115
    .line 116
    invoke-static {v0, v1, p0}, Landroid/util/Log;->w(Ljava/lang/String;Ljava/lang/String;Ljava/lang/Throwable;)I

    .line 117
    .line 118
    .line 119
    return-void
.end method

.method private final updatePlayUi()V
    .locals 1

    .line 1
    iget-object v0, p0, Lcom/dsh/mobile/MediaPlayerActivity;->playToggle:Lcom/dsh/mobile/MediaPlayerActivity$PlayToggle;

    .line 2
    .line 3
    if-eqz v0, :cond_0

    .line 4
    .line 5
    iget-boolean p0, p0, Lcom/dsh/mobile/MediaPlayerActivity;->playing:Z

    .line 6
    .line 7
    invoke-virtual {v0, p0}, Lcom/dsh/mobile/MediaPlayerActivity$PlayToggle;->setPlaying(Z)V

    .line 8
    .line 9
    .line 10
    return-void

    .line 11
    :cond_0
    const-string p0, "playToggle"

    .line 12
    .line 13
    invoke-static {p0}, Lag1;->j(Ljava/lang/String;)V

    .line 14
    .line 15
    .line 16
    const/4 p0, 0x0

    .line 17
    throw p0
.end method

.method private final updateProgress()V
    .locals 4

    .line 1
    iget-boolean v0, p0, Lcom/dsh/mobile/MediaPlayerActivity;->scrubbing:Z

    .line 2
    .line 3
    if-eqz v0, :cond_0

    .line 4
    .line 5
    return-void

    .line 6
    :cond_0
    invoke-direct {p0}, Lcom/dsh/mobile/MediaPlayerActivity;->currentPositionOrStart()I

    .line 7
    .line 8
    .line 9
    move-result v0

    .line 10
    iget-object v1, p0, Lcom/dsh/mobile/MediaPlayerActivity;->timeline:Lcom/dsh/mobile/MediaPlayerActivity$TimelineBar;

    .line 11
    .line 12
    const/4 v2, 0x0

    .line 13
    if-eqz v1, :cond_2

    .line 14
    .line 15
    invoke-direct {p0}, Lcom/dsh/mobile/MediaPlayerActivity;->currentFraction()F

    .line 16
    .line 17
    .line 18
    move-result v3

    .line 19
    invoke-virtual {v1, v3}, Lcom/dsh/mobile/MediaPlayerActivity$TimelineBar;->setFraction(F)V

    .line 20
    .line 21
    .line 22
    iget-object v1, p0, Lcom/dsh/mobile/MediaPlayerActivity;->timeNow:Landroid/widget/TextView;

    .line 23
    .line 24
    if-eqz v1, :cond_1

    .line 25
    .line 26
    int-to-long v2, v0

    .line 27
    invoke-direct {p0, v2, v3}, Lcom/dsh/mobile/MediaPlayerActivity;->formatTime(J)Ljava/lang/String;

    .line 28
    .line 29
    .line 30
    move-result-object v0

    .line 31
    invoke-virtual {v1, v0}, Landroid/widget/TextView;->setText(Ljava/lang/CharSequence;)V

    .line 32
    .line 33
    .line 34
    invoke-direct {p0, v2, v3}, Lcom/dsh/mobile/MediaPlayerActivity;->updateCaption(J)V

    .line 35
    .line 36
    .line 37
    return-void

    .line 38
    :cond_1
    const-string p0, "timeNow"

    .line 39
    .line 40
    invoke-static {p0}, Lag1;->j(Ljava/lang/String;)V

    .line 41
    .line 42
    .line 43
    throw v2

    .line 44
    :cond_2
    const-string p0, "timeline"

    .line 45
    .line 46
    invoke-static {p0}, Lag1;->j(Ljava/lang/String;)V

    .line 47
    .line 48
    .line 49
    throw v2
.end method

.method private final updateScrubUi(F)V
    .locals 7

    .line 1
    iget v0, p0, Lcom/dsh/mobile/MediaPlayerActivity;->durationMs:I

    .line 2
    .line 3
    if-gtz v0, :cond_0

    .line 4
    .line 5
    return-void

    .line 6
    :cond_0
    int-to-float v0, v0

    .line 7
    mul-float/2addr v0, p1

    .line 8
    float-to-long v0, v0

    .line 9
    iget-object v2, p0, Lcom/dsh/mobile/MediaPlayerActivity;->timeline:Lcom/dsh/mobile/MediaPlayerActivity$TimelineBar;

    .line 10
    .line 11
    const/4 v3, 0x0

    .line 12
    if-eqz v2, :cond_c

    .line 13
    .line 14
    invoke-virtual {v2, p1}, Lcom/dsh/mobile/MediaPlayerActivity$TimelineBar;->setFraction(F)V

    .line 15
    .line 16
    .line 17
    iget-object v2, p0, Lcom/dsh/mobile/MediaPlayerActivity;->timeNow:Landroid/widget/TextView;

    .line 18
    .line 19
    if-eqz v2, :cond_b

    .line 20
    .line 21
    invoke-direct {p0, v0, v1}, Lcom/dsh/mobile/MediaPlayerActivity;->formatTime(J)Ljava/lang/String;

    .line 22
    .line 23
    .line 24
    move-result-object v4

    .line 25
    invoke-virtual {v2, v4}, Landroid/widget/TextView;->setText(Ljava/lang/CharSequence;)V

    .line 26
    .line 27
    .line 28
    iget-object v2, p0, Lcom/dsh/mobile/MediaPlayerActivity;->hintView:Landroid/widget/TextView;

    .line 29
    .line 30
    const-string v4, "hintView"

    .line 31
    .line 32
    if-eqz v2, :cond_a

    .line 33
    .line 34
    invoke-direct {p0, v0, v1}, Lcom/dsh/mobile/MediaPlayerActivity;->formatTime(J)Ljava/lang/String;

    .line 35
    .line 36
    .line 37
    move-result-object v0

    .line 38
    iget v1, p0, Lcom/dsh/mobile/MediaPlayerActivity;->durationMs:I

    .line 39
    .line 40
    int-to-long v5, v1

    .line 41
    invoke-direct {p0, v5, v6}, Lcom/dsh/mobile/MediaPlayerActivity;->formatTime(J)Ljava/lang/String;

    .line 42
    .line 43
    .line 44
    move-result-object v1

    .line 45
    new-instance v5, Ljava/lang/StringBuilder;

    .line 46
    .line 47
    invoke-direct {v5}, Ljava/lang/StringBuilder;-><init>()V

    .line 48
    .line 49
    .line 50
    invoke-virtual {v5, v0}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 51
    .line 52
    .line 53
    const-string v0, " / "

    .line 54
    .line 55
    invoke-virtual {v5, v0}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 56
    .line 57
    .line 58
    invoke-virtual {v5, v1}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 59
    .line 60
    .line 61
    invoke-virtual {v5}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    .line 62
    .line 63
    .line 64
    move-result-object v0

    .line 65
    invoke-virtual {v2, v0}, Landroid/widget/TextView;->setText(Ljava/lang/CharSequence;)V

    .line 66
    .line 67
    .line 68
    iget-object v0, p0, Lcom/dsh/mobile/MediaPlayerActivity;->hintView:Landroid/widget/TextView;

    .line 69
    .line 70
    if-eqz v0, :cond_9

    .line 71
    .line 72
    invoke-virtual {v0}, Landroid/view/View;->getWidth()I

    .line 73
    .line 74
    .line 75
    move-result v0

    .line 76
    const-string v1, "hintRow"

    .line 77
    .line 78
    const/4 v2, 0x0

    .line 79
    if-nez v0, :cond_4

    .line 80
    .line 81
    iget-object v0, p0, Lcom/dsh/mobile/MediaPlayerActivity;->hintView:Landroid/widget/TextView;

    .line 82
    .line 83
    if-eqz v0, :cond_3

    .line 84
    .line 85
    iget-object v5, p0, Lcom/dsh/mobile/MediaPlayerActivity;->hintRow:Landroid/widget/FrameLayout;

    .line 86
    .line 87
    if-eqz v5, :cond_2

    .line 88
    .line 89
    invoke-virtual {v5}, Landroid/view/View;->getWidth()I

    .line 90
    .line 91
    .line 92
    move-result v5

    .line 93
    if-gez v5, :cond_1

    .line 94
    .line 95
    move v5, v2

    .line 96
    :cond_1
    const/high16 v6, -0x80000000

    .line 97
    .line 98
    invoke-static {v5, v6}, Landroid/view/View$MeasureSpec;->makeMeasureSpec(II)I

    .line 99
    .line 100
    .line 101
    move-result v5

    .line 102
    invoke-virtual {v0, v5, v2}, Landroid/view/View;->measure(II)V

    .line 103
    .line 104
    .line 105
    goto :goto_0

    .line 106
    :cond_2
    invoke-static {v1}, Lag1;->j(Ljava/lang/String;)V

    .line 107
    .line 108
    .line 109
    throw v3

    .line 110
    :cond_3
    invoke-static {v4}, Lag1;->j(Ljava/lang/String;)V

    .line 111
    .line 112
    .line 113
    throw v3

    .line 114
    :cond_4
    :goto_0
    iget-object v0, p0, Lcom/dsh/mobile/MediaPlayerActivity;->hintRow:Landroid/widget/FrameLayout;

    .line 115
    .line 116
    if-eqz v0, :cond_8

    .line 117
    .line 118
    invoke-virtual {v0}, Landroid/view/View;->getWidth()I

    .line 119
    .line 120
    .line 121
    move-result v0

    .line 122
    iget-object v1, p0, Lcom/dsh/mobile/MediaPlayerActivity;->hintView:Landroid/widget/TextView;

    .line 123
    .line 124
    if-eqz v1, :cond_7

    .line 125
    .line 126
    invoke-virtual {v1}, Landroid/view/View;->getMeasuredWidth()I

    .line 127
    .line 128
    .line 129
    move-result v1

    .line 130
    sub-int/2addr v0, v1

    .line 131
    if-ltz v0, :cond_5

    .line 132
    .line 133
    move v2, v0

    .line 134
    :cond_5
    iget-object p0, p0, Lcom/dsh/mobile/MediaPlayerActivity;->hintView:Landroid/widget/TextView;

    .line 135
    .line 136
    if-eqz p0, :cond_6

    .line 137
    .line 138
    int-to-float v0, v2

    .line 139
    mul-float/2addr p1, v0

    .line 140
    const/4 v1, 0x0

    .line 141
    invoke-static {p1, v1, v0}, Lhw3;->b(FFF)F

    .line 142
    .line 143
    .line 144
    move-result p1

    .line 145
    invoke-virtual {p0, p1}, Landroid/view/View;->setTranslationX(F)V

    .line 146
    .line 147
    .line 148
    return-void

    .line 149
    :cond_6
    invoke-static {v4}, Lag1;->j(Ljava/lang/String;)V

    .line 150
    .line 151
    .line 152
    throw v3

    .line 153
    :cond_7
    invoke-static {v4}, Lag1;->j(Ljava/lang/String;)V

    .line 154
    .line 155
    .line 156
    throw v3

    .line 157
    :cond_8
    invoke-static {v1}, Lag1;->j(Ljava/lang/String;)V

    .line 158
    .line 159
    .line 160
    throw v3

    .line 161
    :cond_9
    invoke-static {v4}, Lag1;->j(Ljava/lang/String;)V

    .line 162
    .line 163
    .line 164
    throw v3

    .line 165
    :cond_a
    invoke-static {v4}, Lag1;->j(Ljava/lang/String;)V

    .line 166
    .line 167
    .line 168
    throw v3

    .line 169
    :cond_b
    const-string p0, "timeNow"

    .line 170
    .line 171
    invoke-static {p0}, Lag1;->j(Ljava/lang/String;)V

    .line 172
    .line 173
    .line 174
    throw v3

    .line 175
    :cond_c
    const-string p0, "timeline"

    .line 176
    .line 177
    invoke-static {p0}, Lag1;->j(Ljava/lang/String;)V

    .line 178
    .line 179
    .line 180
    throw v3
.end method

.method public static synthetic v(Lcom/dsh/mobile/MediaPlayerActivity;I)V
    .locals 0

    .line 1
    invoke-static {p0, p1}, Lcom/dsh/mobile/MediaPlayerActivity;->focusListener$lambda$0(Lcom/dsh/mobile/MediaPlayerActivity;I)V

    .line 2
    .line 3
    .line 4
    return-void
.end method

.method public static synthetic w(Lcom/dsh/mobile/MediaPlayerActivity;Landroid/view/View;)V
    .locals 0

    .line 1
    invoke-static {p0, p1}, Lcom/dsh/mobile/MediaPlayerActivity;->buildViews$lambda$2$0(Lcom/dsh/mobile/MediaPlayerActivity;Landroid/view/View;)V

    .line 2
    .line 3
    .line 4
    return-void
.end method


# virtual methods
.method public onConfigurationChanged(Landroid/content/res/Configuration;)V
    .locals 0

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    invoke-super {p0, p1}, Lh40;->onConfigurationChanged(Landroid/content/res/Configuration;)V

    .line 5
    .line 6
    .line 7
    invoke-direct {p0}, Lcom/dsh/mobile/MediaPlayerActivity;->layoutVideo()V

    .line 8
    .line 9
    .line 10
    return-void
.end method

.method public onCreate(Landroid/os/Bundle;)V
    .locals 8

    .line 1
    invoke-super {p0, p1}, Lh40;->onCreate(Landroid/os/Bundle;)V

    .line 2
    .line 3
    .line 4
    const/4 p1, 0x1

    .line 5
    sput-boolean p1, Lcom/dsh/mobile/MediaPlayerActivity;->pageOpen:Z

    .line 6
    .line 7
    sput-object p0, Lcom/dsh/mobile/MediaPlayerActivity;->live:Lcom/dsh/mobile/MediaPlayerActivity;

    .line 8
    .line 9
    invoke-virtual {p0}, Landroid/app/Activity;->getIntent()Landroid/content/Intent;

    .line 10
    .line 11
    .line 12
    move-result-object v0

    .line 13
    const-string v1, "path"

    .line 14
    .line 15
    invoke-virtual {v0, v1}, Landroid/content/Intent;->getStringExtra(Ljava/lang/String;)Ljava/lang/String;

    .line 16
    .line 17
    .line 18
    move-result-object v0

    .line 19
    const-string v1, ""

    .line 20
    .line 21
    if-nez v0, :cond_0

    .line 22
    .line 23
    move-object v0, v1

    .line 24
    :cond_0
    iput-object v0, p0, Lcom/dsh/mobile/MediaPlayerActivity;->path:Ljava/lang/String;

    .line 25
    .line 26
    invoke-virtual {p0}, Landroid/app/Activity;->getIntent()Landroid/content/Intent;

    .line 27
    .line 28
    .line 29
    move-result-object v0

    .line 30
    const-string v2, "uri"

    .line 31
    .line 32
    invoke-virtual {v0, v2}, Landroid/content/Intent;->getStringExtra(Ljava/lang/String;)Ljava/lang/String;

    .line 33
    .line 34
    .line 35
    move-result-object v0

    .line 36
    if-nez v0, :cond_1

    .line 37
    .line 38
    move-object v0, v1

    .line 39
    :cond_1
    invoke-interface {v0}, Ljava/lang/CharSequence;->length()I

    .line 40
    .line 41
    .line 42
    move-result v2

    .line 43
    if-nez v2, :cond_2

    .line 44
    .line 45
    iget-object v0, p0, Lcom/dsh/mobile/MediaPlayerActivity;->path:Ljava/lang/String;

    .line 46
    .line 47
    :cond_2
    iput-object v0, p0, Lcom/dsh/mobile/MediaPlayerActivity;->uri:Ljava/lang/String;

    .line 48
    .line 49
    invoke-virtual {p0}, Landroid/app/Activity;->getIntent()Landroid/content/Intent;

    .line 50
    .line 51
    .line 52
    move-result-object v0

    .line 53
    const-string v2, "video"

    .line 54
    .line 55
    invoke-virtual {v0, v2, p1}, Landroid/content/Intent;->getBooleanExtra(Ljava/lang/String;Z)Z

    .line 56
    .line 57
    .line 58
    move-result v0

    .line 59
    iput-boolean v0, p0, Lcom/dsh/mobile/MediaPlayerActivity;->isVideo:Z

    .line 60
    .line 61
    invoke-virtual {p0}, Landroid/app/Activity;->getIntent()Landroid/content/Intent;

    .line 62
    .line 63
    .line 64
    move-result-object v0

    .line 65
    const-string v2, "title"

    .line 66
    .line 67
    invoke-virtual {v0, v2}, Landroid/content/Intent;->getStringExtra(Ljava/lang/String;)Ljava/lang/String;

    .line 68
    .line 69
    .line 70
    move-result-object v0

    .line 71
    if-nez v0, :cond_3

    .line 72
    .line 73
    move-object v0, v1

    .line 74
    :cond_3
    iput-object v0, p0, Lcom/dsh/mobile/MediaPlayerActivity;->title:Ljava/lang/String;

    .line 75
    .line 76
    invoke-virtual {p0}, Landroid/app/Activity;->getIntent()Landroid/content/Intent;

    .line 77
    .line 78
    .line 79
    move-result-object v0

    .line 80
    const-string v2, "close"

    .line 81
    .line 82
    invoke-virtual {v0, v2}, Landroid/content/Intent;->getStringExtra(Ljava/lang/String;)Ljava/lang/String;

    .line 83
    .line 84
    .line 85
    move-result-object v0

    .line 86
    if-nez v0, :cond_4

    .line 87
    .line 88
    move-object v0, v1

    .line 89
    :cond_4
    iput-object v0, p0, Lcom/dsh/mobile/MediaPlayerActivity;->closeLabel:Ljava/lang/String;

    .line 90
    .line 91
    invoke-virtual {p0}, Landroid/app/Activity;->getIntent()Landroid/content/Intent;

    .line 92
    .line 93
    .line 94
    move-result-object v0

    .line 95
    const-string v2, "failed"

    .line 96
    .line 97
    invoke-virtual {v0, v2}, Landroid/content/Intent;->getStringExtra(Ljava/lang/String;)Ljava/lang/String;

    .line 98
    .line 99
    .line 100
    move-result-object v0

    .line 101
    if-nez v0, :cond_5

    .line 102
    .line 103
    move-object v0, v1

    .line 104
    :cond_5
    iput-object v0, p0, Lcom/dsh/mobile/MediaPlayerActivity;->failedLabel:Ljava/lang/String;

    .line 105
    .line 106
    invoke-virtual {p0}, Landroid/app/Activity;->getIntent()Landroid/content/Intent;

    .line 107
    .line 108
    .line 109
    move-result-object v0

    .line 110
    const-string v2, "retry"

    .line 111
    .line 112
    invoke-virtual {v0, v2}, Landroid/content/Intent;->getStringExtra(Ljava/lang/String;)Ljava/lang/String;

    .line 113
    .line 114
    .line 115
    move-result-object v0

    .line 116
    if-nez v0, :cond_6

    .line 117
    .line 118
    move-object v0, v1

    .line 119
    :cond_6
    iput-object v0, p0, Lcom/dsh/mobile/MediaPlayerActivity;->retryLabel:Ljava/lang/String;

    .line 120
    .line 121
    invoke-virtual {p0}, Landroid/app/Activity;->getIntent()Landroid/content/Intent;

    .line 122
    .line 123
    .line 124
    move-result-object v0

    .line 125
    const-string v2, "loading"

    .line 126
    .line 127
    invoke-virtual {v0, v2}, Landroid/content/Intent;->getStringExtra(Ljava/lang/String;)Ljava/lang/String;

    .line 128
    .line 129
    .line 130
    move-result-object v0

    .line 131
    if-nez v0, :cond_7

    .line 132
    .line 133
    move-object v0, v1

    .line 134
    :cond_7
    iput-object v0, p0, Lcom/dsh/mobile/MediaPlayerActivity;->loadingLabel:Ljava/lang/String;

    .line 135
    .line 136
    invoke-virtual {p0}, Landroid/app/Activity;->getIntent()Landroid/content/Intent;

    .line 137
    .line 138
    .line 139
    move-result-object v0

    .line 140
    const-string v2, "unsupported"

    .line 141
    .line 142
    invoke-virtual {v0, v2}, Landroid/content/Intent;->getStringExtra(Ljava/lang/String;)Ljava/lang/String;

    .line 143
    .line 144
    .line 145
    move-result-object v0

    .line 146
    if-nez v0, :cond_8

    .line 147
    .line 148
    move-object v0, v1

    .line 149
    :cond_8
    iput-object v0, p0, Lcom/dsh/mobile/MediaPlayerActivity;->unsupportedLabel:Ljava/lang/String;

    .line 150
    .line 151
    iget-boolean v0, p0, Lcom/dsh/mobile/MediaPlayerActivity;->isVideo:Z

    .line 152
    .line 153
    const/4 v2, 0x0

    .line 154
    if-nez v0, :cond_9

    .line 155
    .line 156
    invoke-virtual {p0}, Landroid/app/Activity;->getIntent()Landroid/content/Intent;

    .line 157
    .line 158
    .line 159
    move-result-object v0

    .line 160
    const-string v3, "backgroundAudio"

    .line 161
    .line 162
    invoke-virtual {v0, v3, v2}, Landroid/content/Intent;->getBooleanExtra(Ljava/lang/String;Z)Z

    .line 163
    .line 164
    .line 165
    move-result v0

    .line 166
    if-eqz v0, :cond_9

    .line 167
    .line 168
    move v0, p1

    .line 169
    goto :goto_0

    .line 170
    :cond_9
    move v0, v2

    .line 171
    :goto_0
    iput-boolean v0, p0, Lcom/dsh/mobile/MediaPlayerActivity;->backgroundAudio:Z

    .line 172
    .line 173
    invoke-virtual {p0}, Landroid/app/Activity;->getIntent()Landroid/content/Intent;

    .line 174
    .line 175
    .line 176
    move-result-object v0

    .line 177
    const-string v3, "accent"

    .line 178
    .line 179
    invoke-virtual {v0, v3}, Landroid/content/Intent;->getStringExtra(Ljava/lang/String;)Ljava/lang/String;

    .line 180
    .line 181
    .line 182
    move-result-object v0

    .line 183
    invoke-direct {p0, v0}, Lcom/dsh/mobile/MediaPlayerActivity;->parseAccent(Ljava/lang/String;)I

    .line 184
    .line 185
    .line 186
    move-result v0

    .line 187
    iput v0, p0, Lcom/dsh/mobile/MediaPlayerActivity;->accent:I

    .line 188
    .line 189
    invoke-virtual {p0}, Landroid/app/Activity;->getIntent()Landroid/content/Intent;

    .line 190
    .line 191
    .line 192
    move-result-object v0

    .line 193
    const-string v3, "streamTotal"

    .line 194
    .line 195
    const-wide/16 v4, 0x0

    .line 196
    .line 197
    invoke-virtual {v0, v3, v4, v5}, Landroid/content/Intent;->getLongExtra(Ljava/lang/String;J)J

    .line 198
    .line 199
    .line 200
    move-result-wide v6

    .line 201
    iput-wide v6, p0, Lcom/dsh/mobile/MediaPlayerActivity;->streamTotal:J

    .line 202
    .line 203
    invoke-virtual {p0}, Landroid/app/Activity;->getIntent()Landroid/content/Intent;

    .line 204
    .line 205
    .line 206
    move-result-object v0

    .line 207
    const-string v3, "captions"

    .line 208
    .line 209
    invoke-virtual {v0, v3}, Landroid/content/Intent;->getStringExtra(Ljava/lang/String;)Ljava/lang/String;

    .line 210
    .line 211
    .line 212
    move-result-object v0

    .line 213
    if-eqz v0, :cond_a

    .line 214
    .line 215
    move-object v1, v0

    .line 216
    :cond_a
    iput-object v1, p0, Lcom/dsh/mobile/MediaPlayerActivity;->captionsPayload:Ljava/lang/String;

    .line 217
    .line 218
    invoke-direct {p0, v1}, Lcom/dsh/mobile/MediaPlayerActivity;->parseCaptions(Ljava/lang/String;)Ljava/util/List;

    .line 219
    .line 220
    .line 221
    move-result-object v0

    .line 222
    iput-object v0, p0, Lcom/dsh/mobile/MediaPlayerActivity;->captions:Ljava/util/List;

    .line 223
    .line 224
    sget-object v0, Lcom/dsh/mobile/MediaPlayerActivity;->events:Lcom/dsh/mobile/MediaPlayerActivity$PageEvents;

    .line 225
    .line 226
    iput-object v0, p0, Lcom/dsh/mobile/MediaPlayerActivity;->sink:Lcom/dsh/mobile/MediaPlayerActivity$PageEvents;

    .line 227
    .line 228
    sget v0, Lcom/dsh/mobile/MediaPlayerActivity;->lastSpeed:F

    .line 229
    .line 230
    iput v0, p0, Lcom/dsh/mobile/MediaPlayerActivity;->speed:F

    .line 231
    .line 232
    iget-object v0, p0, Lcom/dsh/mobile/MediaPlayerActivity;->path:Ljava/lang/String;

    .line 233
    .line 234
    invoke-direct {p0, v0}, Lcom/dsh/mobile/MediaPlayerActivity;->keyOf(Ljava/lang/String;)Ljava/lang/String;

    .line 235
    .line 236
    .line 237
    move-result-object v0

    .line 238
    iput-object v0, p0, Lcom/dsh/mobile/MediaPlayerActivity;->resumeKey:Ljava/lang/String;

    .line 239
    .line 240
    invoke-virtual {p0}, Landroid/app/Activity;->getIntent()Landroid/content/Intent;

    .line 241
    .line 242
    .line 243
    move-result-object v0

    .line 244
    const-string v1, "startMs"

    .line 245
    .line 246
    invoke-virtual {v0, v1, v4, v5}, Landroid/content/Intent;->getLongExtra(Ljava/lang/String;J)J

    .line 247
    .line 248
    .line 249
    move-result-wide v0

    .line 250
    cmp-long v3, v0, v4

    .line 251
    .line 252
    if-lez v3, :cond_c

    .line 253
    .line 254
    iput-boolean p1, p0, Lcom/dsh/mobile/MediaPlayerActivity;->explicitStart:Z

    .line 255
    .line 256
    const-wide/32 v2, 0x7fffffff

    .line 257
    .line 258
    .line 259
    cmp-long p1, v0, v2

    .line 260
    .line 261
    if-lez p1, :cond_b

    .line 262
    .line 263
    move-wide v0, v2

    .line 264
    :cond_b
    long-to-int p1, v0

    .line 265
    iput p1, p0, Lcom/dsh/mobile/MediaPlayerActivity;->startAtMs:I

    .line 266
    .line 267
    goto :goto_1

    .line 268
    :cond_c
    sget-object p1, Lcom/dsh/mobile/MediaPlayerActivity;->resumePositions:Ljava/util/LinkedHashMap;

    .line 269
    .line 270
    iget-object v0, p0, Lcom/dsh/mobile/MediaPlayerActivity;->resumeKey:Ljava/lang/String;

    .line 271
    .line 272
    invoke-virtual {p1, v0}, Ljava/util/LinkedHashMap;->get(Ljava/lang/Object;)Ljava/lang/Object;

    .line 273
    .line 274
    .line 275
    move-result-object p1

    .line 276
    check-cast p1, Ljava/lang/Integer;

    .line 277
    .line 278
    if-eqz p1, :cond_d

    .line 279
    .line 280
    invoke-virtual {p1}, Ljava/lang/Integer;->intValue()I

    .line 281
    .line 282
    .line 283
    move-result v2

    .line 284
    :cond_d
    iput v2, p0, Lcom/dsh/mobile/MediaPlayerActivity;->startAtMs:I

    .line 285
    .line 286
    :goto_1
    iget-object p1, p0, Lcom/dsh/mobile/MediaPlayerActivity;->path:Ljava/lang/String;

    .line 287
    .line 288
    invoke-interface {p1}, Ljava/lang/CharSequence;->length()I

    .line 289
    .line 290
    .line 291
    move-result p1

    .line 292
    if-nez p1, :cond_f

    .line 293
    .line 294
    iget-object p1, p0, Lcom/dsh/mobile/MediaPlayerActivity;->sink:Lcom/dsh/mobile/MediaPlayerActivity$PageEvents;

    .line 295
    .line 296
    if-eqz p1, :cond_e

    .line 297
    .line 298
    const-string v0, "media_bad_path"

    .line 299
    .line 300
    invoke-interface {p1, v0}, Lcom/dsh/mobile/MediaPlayerActivity$PageEvents;->onOpenFailed(Ljava/lang/String;)V

    .line 301
    .line 302
    .line 303
    :cond_e
    invoke-virtual {p0}, Landroid/app/Activity;->finish()V

    .line 304
    .line 305
    .line 306
    return-void

    .line 307
    :cond_f
    invoke-direct {p0}, Lcom/dsh/mobile/MediaPlayerActivity;->applyWindowStyle()V

    .line 308
    .line 309
    .line 310
    invoke-direct {p0}, Lcom/dsh/mobile/MediaPlayerActivity;->buildViews()V

    .line 311
    .line 312
    .line 313
    iget-object p1, p0, Lcom/dsh/mobile/MediaPlayerActivity;->root:Landroid/widget/FrameLayout;

    .line 314
    .line 315
    if-eqz p1, :cond_10

    .line 316
    .line 317
    invoke-virtual {p0, p1}, Lh40;->setContentView(Landroid/view/View;)V

    .line 318
    .line 319
    .line 320
    invoke-direct {p0}, Lcom/dsh/mobile/MediaPlayerActivity;->applyInsets()V

    .line 321
    .line 322
    .line 323
    invoke-virtual {p0}, Lh40;->getOnBackPressedDispatcher()Landroidx/activity/a;

    .line 324
    .line 325
    .line 326
    move-result-object p1

    .line 327
    new-instance v0, Lcom/dsh/mobile/MediaPlayerActivity$onCreate$2;

    .line 328
    .line 329
    invoke-direct {v0, p0}, Lcom/dsh/mobile/MediaPlayerActivity$onCreate$2;-><init>(Lcom/dsh/mobile/MediaPlayerActivity;)V

    .line 330
    .line 331
    .line 332
    invoke-virtual {p1, p0, v0}, Landroidx/activity/a;->a(Ljl1;Luy1;)V

    .line 333
    .line 334
    .line 335
    invoke-direct {p0}, Lcom/dsh/mobile/MediaPlayerActivity;->createPlayer()V

    .line 336
    .line 337
    .line 338
    return-void

    .line 339
    :cond_10
    const-string p0, "root"

    .line 340
    .line 341
    invoke-static {p0}, Lag1;->j(Ljava/lang/String;)V

    .line 342
    .line 343
    .line 344
    const/4 p0, 0x0

    .line 345
    throw p0
.end method

.method public onDestroy()V
    .locals 4

    .line 1
    invoke-direct {p0}, Lcom/dsh/mobile/MediaPlayerActivity;->recordResumePosition()V

    .line 2
    .line 3
    .line 4
    iget-object v0, p0, Lcom/dsh/mobile/MediaPlayerActivity;->handler:Landroid/os/Handler;

    .line 5
    .line 6
    const/4 v1, 0x0

    .line 7
    invoke-virtual {v0, v1}, Landroid/os/Handler;->removeCallbacksAndMessages(Ljava/lang/Object;)V

    .line 8
    .line 9
    .line 10
    invoke-direct {p0}, Lcom/dsh/mobile/MediaPlayerActivity;->unregisterNoisyReceiver()V

    .line 11
    .line 12
    .line 13
    invoke-direct {p0}, Lcom/dsh/mobile/MediaPlayerActivity;->abandonAudioFocus()V

    .line 14
    .line 15
    .line 16
    const/4 v0, 0x0

    .line 17
    invoke-direct {p0, v0}, Lcom/dsh/mobile/MediaPlayerActivity;->keepScreenOn(Z)V

    .line 18
    .line 19
    .line 20
    invoke-direct {p0}, Lcom/dsh/mobile/MediaPlayerActivity;->releasePlayer()V

    .line 21
    .line 22
    .line 23
    invoke-direct {p0}, Lcom/dsh/mobile/MediaPlayerActivity;->stopPlaybackService()V

    .line 24
    .line 25
    .line 26
    invoke-direct {p0}, Lcom/dsh/mobile/MediaPlayerActivity;->releaseMediaSession()V

    .line 27
    .line 28
    .line 29
    sget-object v2, Lcom/dsh/mobile/MediaPlayerActivity;->events:Lcom/dsh/mobile/MediaPlayerActivity$PageEvents;

    .line 30
    .line 31
    iget-object v3, p0, Lcom/dsh/mobile/MediaPlayerActivity;->sink:Lcom/dsh/mobile/MediaPlayerActivity$PageEvents;

    .line 32
    .line 33
    if-ne v2, v3, :cond_0

    .line 34
    .line 35
    sput-object v1, Lcom/dsh/mobile/MediaPlayerActivity;->events:Lcom/dsh/mobile/MediaPlayerActivity$PageEvents;

    .line 36
    .line 37
    :cond_0
    sget-object v2, Lcom/dsh/mobile/MediaPlayerActivity;->live:Lcom/dsh/mobile/MediaPlayerActivity;

    .line 38
    .line 39
    if-ne v2, p0, :cond_1

    .line 40
    .line 41
    sput-object v1, Lcom/dsh/mobile/MediaPlayerActivity;->live:Lcom/dsh/mobile/MediaPlayerActivity;

    .line 42
    .line 43
    :cond_1
    sput-boolean v0, Lcom/dsh/mobile/MediaPlayerActivity;->pageOpen:Z

    .line 44
    .line 45
    iget-object v0, p0, Lcom/dsh/mobile/MediaPlayerActivity;->sink:Lcom/dsh/mobile/MediaPlayerActivity$PageEvents;

    .line 46
    .line 47
    if-eqz v0, :cond_2

    .line 48
    .line 49
    invoke-interface {v0}, Lcom/dsh/mobile/MediaPlayerActivity$PageEvents;->onClosed()V

    .line 50
    .line 51
    .line 52
    :cond_2
    invoke-super {p0}, Landroid/app/Activity;->onDestroy()V

    .line 53
    .line 54
    .line 55
    return-void
.end method

.method public onStart()V
    .locals 3

    .line 1
    invoke-super {p0}, Landroid/app/Activity;->onStart()V

    .line 2
    .line 3
    .line 4
    const/4 v0, 0x1

    .line 5
    iput-boolean v0, p0, Lcom/dsh/mobile/MediaPlayerActivity;->visible:Z

    .line 6
    .line 7
    invoke-direct {p0}, Lcom/dsh/mobile/MediaPlayerActivity;->registerNoisyReceiver()V

    .line 8
    .line 9
    .line 10
    iget-boolean v1, p0, Lcom/dsh/mobile/MediaPlayerActivity;->opened:Z

    .line 11
    .line 12
    const/4 v2, 0x0

    .line 13
    if-eqz v1, :cond_0

    .line 14
    .line 15
    iget-boolean v1, p0, Lcom/dsh/mobile/MediaPlayerActivity;->autoStart:Z

    .line 16
    .line 17
    if-eqz v1, :cond_0

    .line 18
    .line 19
    iput-boolean v2, p0, Lcom/dsh/mobile/MediaPlayerActivity;->autoStart:Z

    .line 20
    .line 21
    invoke-direct {p0}, Lcom/dsh/mobile/MediaPlayerActivity;->startPlayback()V

    .line 22
    .line 23
    .line 24
    return-void

    .line 25
    :cond_0
    iget-boolean v1, p0, Lcom/dsh/mobile/MediaPlayerActivity;->playing:Z

    .line 26
    .line 27
    if-eqz v1, :cond_1

    .line 28
    .line 29
    invoke-direct {p0, v0}, Lcom/dsh/mobile/MediaPlayerActivity;->keepScreenOn(Z)V

    .line 30
    .line 31
    .line 32
    invoke-direct {p0}, Lcom/dsh/mobile/MediaPlayerActivity;->updatePlayUi()V

    .line 33
    .line 34
    .line 35
    invoke-direct {p0}, Lcom/dsh/mobile/MediaPlayerActivity;->updateProgress()V

    .line 36
    .line 37
    .line 38
    invoke-direct {p0}, Lcom/dsh/mobile/MediaPlayerActivity;->startCaptionTicker()V

    .line 39
    .line 40
    .line 41
    const/4 v1, 0x0

    .line 42
    invoke-static {p0, v2, v0, v1}, Lcom/dsh/mobile/MediaPlayerActivity;->showControls$default(Lcom/dsh/mobile/MediaPlayerActivity;ZILjava/lang/Object;)V

    .line 43
    .line 44
    .line 45
    :cond_1
    return-void
.end method

.method public onStop()V
    .locals 6

    .line 1
    invoke-super {p0}, Landroid/app/Activity;->onStop()V

    .line 2
    .line 3
    .line 4
    const/4 v0, 0x0

    .line 5
    iput-boolean v0, p0, Lcom/dsh/mobile/MediaPlayerActivity;->visible:Z

    .line 6
    .line 7
    iput-boolean v0, p0, Lcom/dsh/mobile/MediaPlayerActivity;->autoStart:Z

    .line 8
    .line 9
    invoke-direct {p0}, Lcom/dsh/mobile/MediaPlayerActivity;->stopCaptionTicker()V

    .line 10
    .line 11
    .line 12
    iget-boolean v1, p0, Lcom/dsh/mobile/MediaPlayerActivity;->backgroundAudio:Z

    .line 13
    .line 14
    if-eqz v1, :cond_0

    .line 15
    .line 16
    iget-boolean v1, p0, Lcom/dsh/mobile/MediaPlayerActivity;->playing:Z

    .line 17
    .line 18
    if-eqz v1, :cond_0

    .line 19
    .line 20
    const/4 v1, 0x1

    .line 21
    goto :goto_0

    .line 22
    :cond_0
    move v1, v0

    .line 23
    :goto_0
    if-nez v1, :cond_1

    .line 24
    .line 25
    invoke-direct {p0}, Lcom/dsh/mobile/MediaPlayerActivity;->pausePlayback()V

    .line 26
    .line 27
    .line 28
    invoke-direct {p0}, Lcom/dsh/mobile/MediaPlayerActivity;->abandonAudioFocus()V

    .line 29
    .line 30
    .line 31
    invoke-direct {p0}, Lcom/dsh/mobile/MediaPlayerActivity;->unregisterNoisyReceiver()V

    .line 32
    .line 33
    .line 34
    :cond_1
    iget-boolean v2, p0, Lcom/dsh/mobile/MediaPlayerActivity;->scrubbing:Z

    .line 35
    .line 36
    if-eqz v2, :cond_4

    .line 37
    .line 38
    iput-boolean v0, p0, Lcom/dsh/mobile/MediaPlayerActivity;->scrubbing:Z

    .line 39
    .line 40
    iget-object v2, p0, Lcom/dsh/mobile/MediaPlayerActivity;->hintView:Landroid/widget/TextView;

    .line 41
    .line 42
    const/4 v3, 0x0

    .line 43
    const-string v4, "hintView"

    .line 44
    .line 45
    if-eqz v2, :cond_3

    .line 46
    .line 47
    const/16 v5, 0x8

    .line 48
    .line 49
    invoke-virtual {v2, v5}, Landroid/view/View;->setVisibility(I)V

    .line 50
    .line 51
    .line 52
    iget-object v2, p0, Lcom/dsh/mobile/MediaPlayerActivity;->hintView:Landroid/widget/TextView;

    .line 53
    .line 54
    if-eqz v2, :cond_2

    .line 55
    .line 56
    const/4 v3, 0x0

    .line 57
    invoke-virtual {v2, v3}, Landroid/view/View;->setTranslationX(F)V

    .line 58
    .line 59
    .line 60
    goto :goto_1

    .line 61
    :cond_2
    invoke-static {v4}, Lag1;->j(Ljava/lang/String;)V

    .line 62
    .line 63
    .line 64
    throw v3

    .line 65
    :cond_3
    invoke-static {v4}, Lag1;->j(Ljava/lang/String;)V

    .line 66
    .line 67
    .line 68
    throw v3

    .line 69
    :cond_4
    :goto_1
    if-nez v1, :cond_5

    .line 70
    .line 71
    return-void

    .line 72
    :cond_5
    invoke-direct {p0}, Lcom/dsh/mobile/MediaPlayerActivity;->stopTicker()V

    .line 73
    .line 74
    .line 75
    invoke-direct {p0}, Lcom/dsh/mobile/MediaPlayerActivity;->cancelAutoHide()V

    .line 76
    .line 77
    .line 78
    invoke-direct {p0, v0}, Lcom/dsh/mobile/MediaPlayerActivity;->keepScreenOn(Z)V

    .line 79
    .line 80
    .line 81
    invoke-direct {p0}, Lcom/dsh/mobile/MediaPlayerActivity;->ensurePlaybackService()V

    .line 82
    .line 83
    .line 84
    invoke-direct {p0}, Lcom/dsh/mobile/MediaPlayerActivity;->updateMediaSession()V

    .line 85
    .line 86
    .line 87
    return-void
.end method
