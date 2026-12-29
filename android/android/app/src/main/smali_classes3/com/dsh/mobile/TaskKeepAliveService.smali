.class public final Lcom/dsh/mobile/TaskKeepAliveService;
.super Landroid/app/Service;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"


# annotations
.annotation system Ldalvik/annotation/MemberClasses;
    value = {
        Lcom/dsh/mobile/TaskKeepAliveService$ClickTarget;,
        Lcom/dsh/mobile/TaskKeepAliveService$Companion;,
        Lcom/dsh/mobile/TaskKeepAliveService$DeliveryVerdict;,
        Lcom/dsh/mobile/TaskKeepAliveService$EventKind;,
        Lcom/dsh/mobile/TaskKeepAliveService$FetchResult;,
        Lcom/dsh/mobile/TaskKeepAliveService$ListFetch;,
        Lcom/dsh/mobile/TaskKeepAliveService$MonitorEvent;,
        Lcom/dsh/mobile/TaskKeepAliveService$NotificationPreferences;,
        Lcom/dsh/mobile/TaskKeepAliveService$OutboxAttachment;,
        Lcom/dsh/mobile/TaskKeepAliveService$OutboxDelivery;,
        Lcom/dsh/mobile/TaskKeepAliveService$OutboxEntry;,
        Lcom/dsh/mobile/TaskKeepAliveService$OutboxFailure;,
        Lcom/dsh/mobile/TaskKeepAliveService$OutboxPatch;,
        Lcom/dsh/mobile/TaskKeepAliveService$OutboxSendResult;,
        Lcom/dsh/mobile/TaskKeepAliveService$ParsedConfig;,
        Lcom/dsh/mobile/TaskKeepAliveService$PendingCard;,
        Lcom/dsh/mobile/TaskKeepAliveService$PollSnapshot;,
        Lcom/dsh/mobile/TaskKeepAliveService$RequestSeal;,
        Lcom/dsh/mobile/TaskKeepAliveService$SessionState;,
        Lcom/dsh/mobile/TaskKeepAliveService$TargetConfig;
    }
.end annotation


# static fields
.field public static final ACTION_APPROVAL_ALLOW:Ljava/lang/String; = "com.dsh.mobile.action.NOTIFY_APPROVAL_ALLOW"

.field public static final ACTION_APPROVAL_REJECT:Ljava/lang/String; = "com.dsh.mobile.action.NOTIFY_APPROVAL_REJECT"

.field public static final ACTION_OPEN:Ljava/lang/String; = "com.dsh.mobile.action.LIVE_OPEN"

.field public static final ACTION_QUESTION_ANSWER:Ljava/lang/String; = "com.dsh.mobile.action.NOTIFY_QUESTION_ANSWER"

.field public static final ACTION_QUESTION_REPLY:Ljava/lang/String; = "com.dsh.mobile.action.NOTIFY_QUESTION_REPLY"

.field public static final ACTION_SNOOZE:Ljava/lang/String; = "com.dsh.mobile.action.NOTIFY_SNOOZE"

.field public static final ACTION_START:Ljava/lang/String; = "com.dsh.mobile.action.KEEP_ALIVE_START"

.field public static final ACTION_STOP:Ljava/lang/String; = "com.dsh.mobile.action.KEEP_ALIVE_STOP"

.field private static final ATTENTION_CHANNEL:Ljava/lang/String; = "dsh_task_attention"

.field private static final ATTENTION_CHANNEL_VERSION:I = 0x2

.field private static final BACKLOG_MAX_AGE_MS:J = 0x5265c00L

.field private static final BANNER_PREVIEW_MAX:I = 0x78

.field private static final CHANNEL_PREFIX:Ljava/lang/String; = "dsh_task_"

.field private static final CONFIG_CLEAR_DELAY_MS:J = 0x1388L

.field public static final Companion:Lcom/dsh/mobile/TaskKeepAliveService$Companion;

.field private static final DONE_CHANNEL:Ljava/lang/String; = "dsh_task_done"

.field private static final DONE_CHANNEL_VERSION:I = 0x9

.field private static final DONE_NOTIFICATION_ID_BASE:I = 0x4b20000

.field public static final EK_APPROVAL_ID:Ljava/lang/String; = "com.dsh.mobile.extra.NOTIFY_APPROVAL_ID"

.field public static final EK_CUSTOM:Ljava/lang/String; = "com.dsh.mobile.extra.NOTIFY_CUSTOM"

.field public static final EK_KIND:Ljava/lang/String; = "com.dsh.mobile.extra.NOTIFY_KIND"

.field public static final EK_OUTCOME:Ljava/lang/String; = "com.dsh.mobile.extra.NOTIFY_OUTCOME"

.field public static final EK_QUESTION_ID:Ljava/lang/String; = "com.dsh.mobile.extra.NOTIFY_QUESTION_ID"

.field public static final EK_REPLY_TEXT:Ljava/lang/String; = "com.dsh.mobile.extra.NOTIFY_REPLY_TEXT"

.field public static final EK_RPC_ID:Ljava/lang/String; = "com.dsh.mobile.extra.NOTIFY_RPC_ID"

.field public static final EK_SCOPE:Ljava/lang/String; = "com.dsh.mobile.extra.NOTIFY_SCOPE"

.field public static final EK_SELECTED:Ljava/lang/String; = "com.dsh.mobile.extra.NOTIFY_SELECTED"

.field public static final EK_SESSION_ID:Ljava/lang/String; = "com.dsh.mobile.extra.NOTIFY_SESSION_ID"

.field public static final EXTRA_CONFIGS:Ljava/lang/String; = "com.dsh.mobile.extra.CONFIGS"

.field public static final EXTRA_DEVICE_ID:Ljava/lang/String; = "com.dsh.mobile.extra.DEVICE_ID"

.field public static final EXTRA_SESSION_ID:Ljava/lang/String; = "com.dsh.mobile.extra.SESSION_ID"

.field private static final FAILURE_PAUSE_MS:J = 0x927c0L

.field private static final FINISHED_WINDOW_MS:J = 0x493e0L

.field private static final FOREGROUND_NOTIFICATION_ID:I = 0x4b1

.field private static final FOREGROUND_POLL_MS:J = 0xea60L

.field private static final FRESH_TURN_WINDOW_MS:J = 0x927c0L

.field private static final GROUP_PREFIX:Ljava/lang/String; = "dsh_task_group"

.field private static final IDLE_POLL_MS:J = 0xea60L

.field private static final KEEPALIVE_CHANNEL:Ljava/lang/String; = "dsh_task_keepalive"

.field private static final KEEPALIVE_CHANNEL_VERSION:I = 0x3

.field private static final LIVE_BACKOFF_MAX_MS:J = 0x4e20L

.field private static final LIVE_CHANNEL:Ljava/lang/String; = "dsh_task_live"

.field private static final LIVE_CHANNEL_VERSION:I = 0x1

.field private static final LIVE_FAST_RETURN_MS:J = 0x5dcL

.field private static final LIVE_IDLE_MS:J = 0x3e8L

.field private static final LIVE_READ_TIMEOUT_MS:I = 0x7530

.field private static final LIVE_RETRY_MS:J = 0x7d0L

.field private static final LIVE_STATUS_STALE_MS:J = 0x2bf20L

.field private static final LIVE_WAIT_SECONDS:I = 0x14

.field private static final NOTIFICATION_KINDS:Ljava/util/List;
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "Ljava/util/List<",
            "Ljava/lang/String;",
            ">;"
        }
    .end annotation
.end field

.field private static final POLL_MS:J = 0x3a98L

.field private static final POLL_RETRY_MS:J = 0x1f4L

.field private static final PREFS_NAME:Ljava/lang/String; = "dsh_keepalive"

.field private static final PREF_CONNECTION_KIND:Ljava/lang/String; = "dsh.keepalive.connection_kind.v1"

.field private static final PREF_DISCONNECTED_AT:Ljava/lang/String; = "dsh.keepalive.disconnected_at.v1"

.field private static final PREF_DISCONNECT_WORD:Ljava/lang/String; = "dsh.keepalive.disconnect_word.v1"

.field private static final PREF_LANGUAGE:Ljava/lang/String; = "dsh.keepalive.language.v1"

.field private static final PREF_LIVE_UPDATE:Ljava/lang/String; = "dsh.keepalive.live_update.v1"

.field private static final PREF_REVIEW_LINE:Ljava/lang/String; = "dsh.keepalive.review_line.v1"

.field private static final PREF_SEEN_ENDS:Ljava/lang/String; = "dsh.keepalive.seen_ends.v1"

.field private static final PREF_SEEN_TURNS:Ljava/lang/String; = "dsh.keepalive.seen_turns.v1"

.field private static final PROBE_NOTIFICATION_ID:I = 0x4b2

.field private static final READ_TIMEOUT_MS:I = 0x2710

.field private static final SEEN_TURNS_MAX:I = 0x190

.field private static final SUMMARY_CHANNEL:Ljava/lang/String; = "dsh_task_summary"

.field private static final SUMMARY_CHANNEL_VERSION:I = 0x1

.field private static final TAG:Ljava/lang/String; = "DSH-TaskMonitor"

.field private static final WIDGET_CLOCK_MS:J = 0xea60L

.field private static volatile activeSessionKey:Ljava/lang/String;

.field private static volatile builtChannelsFor:Ljava/lang/String;

.field private static final configClearHandler:Landroid/os/Handler;

.field private static configClearRunnable:Ljava/lang/Runnable;

.field private static volatile debugIslandCycle:Z

.field private static debugIslandIndex:I

.field private static volatile foregroundReported:Z

.field private static volatile foregroundState:Z

.field private static volatile liveActions:Z

.field private static volatile liveChipMode:Ljava/lang/String;

.field private static volatile liveChipOverride:Ljava/lang/String;

.field private static volatile liveConnectionKind:Ljava/lang/String;

.field private static volatile liveDeviceCount:I

.field private static volatile liveDisconnectWord:Ljava/lang/String;

.field private static volatile liveDisconnectedAt:J

.field private static volatile liveHasFailure:Z

.field private static volatile liveInstance:Lcom/dsh/mobile/TaskKeepAliveService;

.field private static volatile liveIslandLine:Ljava/lang/String;

.field private static volatile liveIslandWord:Ljava/lang/String;

.field private static volatile liveLargeIconCache:Landroid/graphics/Bitmap;

.field private static volatile liveLogoPath:Ljava/lang/String;

.field private static volatile liveLogoRadius:Ljava/lang/String;

.field private static volatile liveLogoShape:Ljava/lang/String;

.field private static volatile livePendingTitle:Ljava/lang/String;

.field private static volatile livePrivacy:Z

.field private static volatile liveProbed:Ljava/lang/Boolean;

.field private static volatile livePromoted:Ljava/lang/Boolean;

.field private static volatile liveReviewLine:Ljava/lang/String;

.field private static volatile liveRunningTitle:Ljava/lang/String;

.field private static volatile liveSampleSession:Ljava/lang/String;

.field private static volatile liveStageIndex:I

.field private static volatile liveStageKey:Ljava/lang/String;

.field private static volatile liveStageTotal:I

.field private static volatile liveStatusStale:Z

.field private static volatile liveStyleFailedAccent:Ljava/lang/String;

.field private static volatile liveStylePendingAccent:Ljava/lang/String;

.field private static volatile liveStyleRunningAccent:Ljava/lang/String;

.field private static volatile liveStyleTimer:Z

.field private static volatile liveSubText:Ljava/lang/String;

.field private static volatile liveTextLines:Ljava/lang/String;

.field private static volatile liveTextMode:Ljava/lang/String;

.field private static volatile liveTextTemplate:Ljava/lang/String;

.field private static volatile liveTitleList:Ljava/util/List;
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "Ljava/util/List<",
            "Ljava/lang/String;",
            ">;"
        }
    .end annotation
.end field

.field private static volatile liveTitleOverride:Ljava/lang/String;

.field private static volatile liveUpdateEnabled:Z

.field private static final promotedCanPostMethod$delegate:Lkotlin/Lazy;
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "Lkotlin/Lazy;"
        }
    .end annotation
.end field

.field private static final promotedSetterMethod$delegate:Lkotlin/Lazy;
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "Lkotlin/Lazy;"
        }
    .end annotation
.end field

.field private static final shortCriticalSetterMethod$delegate:Lkotlin/Lazy;
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "Lkotlin/Lazy;"
        }
    .end annotation
.end field

.field private static volatile shownPendingCount:I

.field private static volatile shownRunningCount:I

.field private static final staleChannelIds:Ljava/util/Set;
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "Ljava/util/Set<",
            "Ljava/lang/String;",
            ">;"
        }
    .end annotation
.end field

.field private static volatile watchingRingtone:Landroid/media/Ringtone;


# instance fields
.field private activeBaseIndex:Ljava/util/Map;
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "Ljava/util/Map<",
            "Ljava/lang/String;",
            "Ljava/lang/Integer;",
            ">;"
        }
    .end annotation
.end field

.field private cardSources:Ljava/util/Set;
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "Ljava/util/Set<",
            "Ljava/lang/String;",
            ">;"
        }
    .end annotation
.end field

.field private final configExec:Ljava/util/concurrent/ExecutorService;

.field private configRaw:Ljava/lang/String;

.field private configStops:I

.field private configSubmitSeq:J

.field private configs:Ljava/util/List;
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "Ljava/util/List<",
            "Lcom/dsh/mobile/TaskKeepAliveService$TargetConfig;",
            ">;"
        }
    .end annotation
.end field

.field private debugCycleTick:Ljava/lang/Runnable;

.field private final executor:Ljava/util/concurrent/ExecutorService;

.field private final failCounts:Ljava/util/Map;
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "Ljava/util/Map<",
            "Ljava/lang/String;",
            "Ljava/lang/Integer;",
            ">;"
        }
    .end annotation
.end field

.field private generation:J

.field private final handler:Landroid/os/Handler;

.field private lastPendingCount:I

.field private lastRunningCount:I

.field private legacyInstances:Ljava/util/Set;
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "Ljava/util/Set<",
            "Ljava/lang/String;",
            ">;"
        }
    .end annotation
.end field

.field private liveActiveKeys:Ljava/util/Set;
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "Ljava/util/Set<",
            "Ljava/lang/String;",
            ">;"
        }
    .end annotation
.end field

.field private liveBusyKeys:Ljava/util/Set;
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "Ljava/util/Set<",
            "Ljava/lang/String;",
            ">;"
        }
    .end annotation
.end field

.field private final liveBusyStartedAt:Ljava/util/Map;
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "Ljava/util/Map<",
            "Ljava/lang/String;",
            "Ljava/lang/Long;",
            ">;"
        }
    .end annotation
.end field

.field private final liveContacts:Ljava/util/concurrent/ConcurrentHashMap;
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "Ljava/util/concurrent/ConcurrentHashMap<",
            "Ljava/lang/String;",
            "Ljava/lang/Long;",
            ">;"
        }
    .end annotation
.end field

.field private final liveExec:Ljava/util/concurrent/ExecutorService;

.field private liveExtrasSignature:Ljava/lang/String;

.field private liveFailureExpiresAt:J

.field private liveFinishedAt:J

.field private liveFinishedElapsed:J

.field private liveFinishedFailed:Z

.field private final liveRevs:Ljava/util/concurrent/ConcurrentHashMap;
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "Ljava/util/concurrent/ConcurrentHashMap<",
            "Ljava/lang/String;",
            "Ljava/lang/String;",
            ">;"
        }
    .end annotation
.end field

.field private final liveRunning:Ljava/util/Set;
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "Ljava/util/Set<",
            "Ljava/lang/String;",
            ">;"
        }
    .end annotation
.end field

.field private liveStartedAt:J

.field private final liveUnsupported:Ljava/util/Set;
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "Ljava/util/Set<",
            "Ljava/lang/String;",
            ">;"
        }
    .end annotation
.end field

.field private final locallyReadFailureAt:Ljava/util/Map;
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "Ljava/util/Map<",
            "Ljava/lang/String;",
            "Ljava/lang/Long;",
            ">;"
        }
    .end annotation
.end field

.field private final memoryGuard:Lcom/dsh/mobile/MemoryGuard;

.field private outboxAgain:Z

.field private volatile outboxConnection:Li12;
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "Li12;"
        }
    .end annotation
.end field

.field private volatile outboxEntries:Ljava/util/List;
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "Ljava/util/List<",
            "Lcom/dsh/mobile/TaskKeepAliveService$OutboxEntry;",
            ">;"
        }
    .end annotation
.end field

.field private final outboxExec:Ljava/util/concurrent/ExecutorService;

.field private outboxInFlight:Z

.field private outboxNetwork:Ljava/lang/String;

.field private outboxNetworkCallback:Landroid/net/ConnectivityManager$NetworkCallback;

.field private final outboxPreferred:Ljava/util/HashMap;
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "Ljava/util/HashMap<",
            "Ljava/lang/String;",
            "Ljava/lang/String;",
            ">;"
        }
    .end annotation
.end field

.field private final outboxRoutes:Ljava/util/HashMap;
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "Ljava/util/HashMap<",
            "Ljava/lang/String;",
            "Li12;",
            ">;"
        }
    .end annotation
.end field

.field private volatile outboxUpload:Li12;
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "Li12;"
        }
    .end annotation
.end field

.field private final pausedUntil:Ljava/util/Map;
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "Ljava/util/Map<",
            "Ljava/lang/String;",
            "Ljava/lang/Long;",
            ">;"
        }
    .end annotation
.end field

.field private volatile pendingCards:Ljava/util/Map;
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "Ljava/util/Map<",
            "Ljava/lang/String;",
            "Lcom/dsh/mobile/TaskKeepAliveService$PendingCard;",
            ">;"
        }
    .end annotation
.end field

.field private pendingConfigs:I

.field private pollAgainWhenDone:Z

.field private pollInFlight:Z

.field private volatile pollSnapshot:Lcom/dsh/mobile/TaskKeepAliveService$PollSnapshot;

.field private volatile polling:Z

.field private revisions:Ljava/util/Map;
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "Ljava/util/Map<",
            "Ljava/lang/String;",
            "Ljava/lang/String;",
            ">;"
        }
    .end annotation
.end field

.field private scheduledOutbox:Ljava/lang/Runnable;

.field private scheduledPoll:Ljava/lang/Runnable;

.field private screenReceiver:Landroid/content/BroadcastReceiver;

.field private seenEndedAt:Ljava/util/Map;
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "Ljava/util/Map<",
            "Ljava/lang/String;",
            "Ljava/lang/Long;",
            ">;"
        }
    .end annotation
.end field

.field private seenTurns:Ljava/util/Map;
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "Ljava/util/Map<",
            "Ljava/lang/String;",
            "Ljava/lang/Long;",
            ">;"
        }
    .end annotation
.end field

.field private states:Ljava/util/Map;
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "Ljava/util/Map<",
            "Ljava/lang/String;",
            "Lcom/dsh/mobile/TaskKeepAliveService$SessionState;",
            ">;"
        }
    .end annotation
.end field

.field private widgetSnapshotSignature:Ljava/lang/String;

.field private widgetSnapshotWrittenAt:J


# direct methods
.method static constructor <clinit>()V
    .locals 3

    .line 1
    new-instance v0, Lcom/dsh/mobile/TaskKeepAliveService$Companion;

    .line 2
    .line 3
    const/4 v1, 0x0

    .line 4
    invoke-direct {v0, v1}, Lcom/dsh/mobile/TaskKeepAliveService$Companion;-><init>(Lkotlin/jvm/internal/DefaultConstructorMarker;)V

    .line 5
    .line 6
    .line 7
    sput-object v0, Lcom/dsh/mobile/TaskKeepAliveService;->Companion:Lcom/dsh/mobile/TaskKeepAliveService$Companion;

    .line 8
    .line 9
    const/4 v0, 0x1

    .line 10
    sput-boolean v0, Lcom/dsh/mobile/TaskKeepAliveService;->foregroundState:Z

    .line 11
    .line 12
    const/4 v1, -0x1

    .line 13
    sput v1, Lcom/dsh/mobile/TaskKeepAliveService;->shownRunningCount:I

    .line 14
    .line 15
    sput v1, Lcom/dsh/mobile/TaskKeepAliveService;->shownPendingCount:I

    .line 16
    .line 17
    sput-boolean v0, Lcom/dsh/mobile/TaskKeepAliveService;->liveUpdateEnabled:Z

    .line 18
    .line 19
    sput-boolean v0, Lcom/dsh/mobile/TaskKeepAliveService;->liveStyleTimer:Z

    .line 20
    .line 21
    const-string v2, ""

    .line 22
    .line 23
    sput-object v2, Lcom/dsh/mobile/TaskKeepAliveService;->liveStyleRunningAccent:Ljava/lang/String;

    .line 24
    .line 25
    sput-object v2, Lcom/dsh/mobile/TaskKeepAliveService;->liveStylePendingAccent:Ljava/lang/String;

    .line 26
    .line 27
    sput-object v2, Lcom/dsh/mobile/TaskKeepAliveService;->liveStyleFailedAccent:Ljava/lang/String;

    .line 28
    .line 29
    sput-object v2, Lcom/dsh/mobile/TaskKeepAliveService;->liveTitleOverride:Ljava/lang/String;

    .line 30
    .line 31
    sput-object v2, Lcom/dsh/mobile/TaskKeepAliveService;->liveChipOverride:Ljava/lang/String;

    .line 32
    .line 33
    sput-object v2, Lcom/dsh/mobile/TaskKeepAliveService;->liveChipMode:Ljava/lang/String;

    .line 34
    .line 35
    sput-object v2, Lcom/dsh/mobile/TaskKeepAliveService;->liveIslandWord:Ljava/lang/String;

    .line 36
    .line 37
    sput-object v2, Lcom/dsh/mobile/TaskKeepAliveService;->liveIslandLine:Ljava/lang/String;

    .line 38
    .line 39
    sput-object v2, Lcom/dsh/mobile/TaskKeepAliveService;->liveStageKey:Ljava/lang/String;

    .line 40
    .line 41
    sput v1, Lcom/dsh/mobile/TaskKeepAliveService;->liveStageIndex:I

    .line 42
    .line 43
    sput-object v2, Lcom/dsh/mobile/TaskKeepAliveService;->liveReviewLine:Ljava/lang/String;

    .line 44
    .line 45
    sput-object v2, Lcom/dsh/mobile/TaskKeepAliveService;->liveDisconnectWord:Ljava/lang/String;

    .line 46
    .line 47
    sput-object v2, Lcom/dsh/mobile/TaskKeepAliveService;->liveConnectionKind:Ljava/lang/String;

    .line 48
    .line 49
    sput v1, Lcom/dsh/mobile/TaskKeepAliveService;->debugIslandIndex:I

    .line 50
    .line 51
    const-string v1, "overview"

    .line 52
    .line 53
    sput-object v1, Lcom/dsh/mobile/TaskKeepAliveService;->liveTextMode:Ljava/lang/String;

    .line 54
    .line 55
    sput-object v2, Lcom/dsh/mobile/TaskKeepAliveService;->liveTextTemplate:Ljava/lang/String;

    .line 56
    .line 57
    const-string v1, "one"

    .line 58
    .line 59
    sput-object v1, Lcom/dsh/mobile/TaskKeepAliveService;->liveTextLines:Ljava/lang/String;

    .line 60
    .line 61
    const-string v1, "off"

    .line 62
    .line 63
    sput-object v1, Lcom/dsh/mobile/TaskKeepAliveService;->liveSubText:Ljava/lang/String;

    .line 64
    .line 65
    sput-boolean v0, Lcom/dsh/mobile/TaskKeepAliveService;->livePrivacy:Z

    .line 66
    .line 67
    sput-object v2, Lcom/dsh/mobile/TaskKeepAliveService;->liveSampleSession:Ljava/lang/String;

    .line 68
    .line 69
    sput-object v2, Lcom/dsh/mobile/TaskKeepAliveService;->liveRunningTitle:Ljava/lang/String;

    .line 70
    .line 71
    sput-object v2, Lcom/dsh/mobile/TaskKeepAliveService;->livePendingTitle:Ljava/lang/String;

    .line 72
    .line 73
    sget-object v0, Lvk0;->W:Lvk0;

    .line 74
    .line 75
    sput-object v0, Lcom/dsh/mobile/TaskKeepAliveService;->liveTitleList:Ljava/util/List;

    .line 76
    .line 77
    sput-object v2, Lcom/dsh/mobile/TaskKeepAliveService;->liveLogoPath:Ljava/lang/String;

    .line 78
    .line 79
    new-instance v0, Lji1;

    .line 80
    .line 81
    const/16 v1, 0x12

    .line 82
    .line 83
    invoke-direct {v0, v1}, Lji1;-><init>(B)V

    .line 84
    .line 85
    .line 86
    new-instance v1, Lxt2;

    .line 87
    .line 88
    invoke-direct {v1, v0}, Lxt2;-><init>(Lsy0;)V

    .line 89
    .line 90
    .line 91
    sput-object v1, Lcom/dsh/mobile/TaskKeepAliveService;->promotedSetterMethod$delegate:Lkotlin/Lazy;

    .line 92
    .line 93
    const-string v0, "rounded"

    .line 94
    .line 95
    sput-object v0, Lcom/dsh/mobile/TaskKeepAliveService;->liveLogoShape:Ljava/lang/String;

    .line 96
    .line 97
    const-string v0, "md"

    .line 98
    .line 99
    sput-object v0, Lcom/dsh/mobile/TaskKeepAliveService;->liveLogoRadius:Ljava/lang/String;

    .line 100
    .line 101
    new-instance v0, Lji1;

    .line 102
    .line 103
    const/16 v1, 0x13

    .line 104
    .line 105
    invoke-direct {v0, v1}, Lji1;-><init>(B)V

    .line 106
    .line 107
    .line 108
    new-instance v1, Lxt2;

    .line 109
    .line 110
    invoke-direct {v1, v0}, Lxt2;-><init>(Lsy0;)V

    .line 111
    .line 112
    .line 113
    sput-object v1, Lcom/dsh/mobile/TaskKeepAliveService;->shortCriticalSetterMethod$delegate:Lkotlin/Lazy;

    .line 114
    .line 115
    new-instance v0, Lji1;

    .line 116
    .line 117
    const/16 v1, 0x14

    .line 118
    .line 119
    invoke-direct {v0, v1}, Lji1;-><init>(B)V

    .line 120
    .line 121
    .line 122
    new-instance v1, Lxt2;

    .line 123
    .line 124
    invoke-direct {v1, v0}, Lxt2;-><init>(Lsy0;)V

    .line 125
    .line 126
    .line 127
    sput-object v1, Lcom/dsh/mobile/TaskKeepAliveService;->promotedCanPostMethod$delegate:Lkotlin/Lazy;

    .line 128
    .line 129
    const-string v0, "failed"

    .line 130
    .line 131
    const-string v1, "pending"

    .line 132
    .line 133
    const-string v2, "completed"

    .line 134
    .line 135
    filled-new-array {v2, v0, v1}, [Ljava/lang/String;

    .line 136
    .line 137
    .line 138
    move-result-object v0

    .line 139
    invoke-static {v0}, Lq20;->g([Ljava/lang/Object;)Ljava/util/List;

    .line 140
    .line 141
    .line 142
    move-result-object v0

    .line 143
    sput-object v0, Lcom/dsh/mobile/TaskKeepAliveService;->NOTIFICATION_KINDS:Ljava/util/List;

    .line 144
    .line 145
    new-instance v0, Ljava/util/LinkedHashSet;

    .line 146
    .line 147
    invoke-direct {v0}, Ljava/util/LinkedHashSet;-><init>()V

    .line 148
    .line 149
    .line 150
    sput-object v0, Lcom/dsh/mobile/TaskKeepAliveService;->staleChannelIds:Ljava/util/Set;

    .line 151
    .line 152
    new-instance v0, Landroid/os/Handler;

    .line 153
    .line 154
    invoke-static {}, Landroid/os/Looper;->getMainLooper()Landroid/os/Looper;

    .line 155
    .line 156
    .line 157
    move-result-object v1

    .line 158
    invoke-direct {v0, v1}, Landroid/os/Handler;-><init>(Landroid/os/Looper;)V

    .line 159
    .line 160
    .line 161
    sput-object v0, Lcom/dsh/mobile/TaskKeepAliveService;->configClearHandler:Landroid/os/Handler;

    .line 162
    .line 163
    return-void
.end method

.method public constructor <init>()V
    .locals 11

    .line 1
    invoke-direct {p0}, Landroid/app/Service;-><init>()V

    .line 2
    .line 3
    .line 4
    new-instance v0, Landroid/os/Handler;

    .line 5
    .line 6
    invoke-static {}, Landroid/os/Looper;->getMainLooper()Landroid/os/Looper;

    .line 7
    .line 8
    .line 9
    move-result-object v1

    .line 10
    invoke-direct {v0, v1}, Landroid/os/Handler;-><init>(Landroid/os/Looper;)V

    .line 11
    .line 12
    .line 13
    iput-object v0, p0, Lcom/dsh/mobile/TaskKeepAliveService;->handler:Landroid/os/Handler;

    .line 14
    .line 15
    new-instance v0, Lcom/dsh/mobile/MemoryGuard;

    .line 16
    .line 17
    new-instance v1, Lh32;

    .line 18
    .line 19
    const/16 v2, 0xb

    .line 20
    .line 21
    invoke-direct {v1, p0, v2}, Lh32;-><init>(Ljava/lang/Object;B)V

    .line 22
    .line 23
    .line 24
    invoke-direct {v0, p0, v1}, Lcom/dsh/mobile/MemoryGuard;-><init>(Landroid/content/Context;Lsy0;)V

    .line 25
    .line 26
    .line 27
    iput-object v0, p0, Lcom/dsh/mobile/TaskKeepAliveService;->memoryGuard:Lcom/dsh/mobile/MemoryGuard;

    .line 28
    .line 29
    invoke-static {}, Ljava/util/concurrent/Executors;->newSingleThreadExecutor()Ljava/util/concurrent/ExecutorService;

    .line 30
    .line 31
    .line 32
    move-result-object v0

    .line 33
    iput-object v0, p0, Lcom/dsh/mobile/TaskKeepAliveService;->executor:Ljava/util/concurrent/ExecutorService;

    .line 34
    .line 35
    invoke-static {}, Ljava/util/concurrent/Executors;->newSingleThreadExecutor()Ljava/util/concurrent/ExecutorService;

    .line 36
    .line 37
    .line 38
    move-result-object v0

    .line 39
    iput-object v0, p0, Lcom/dsh/mobile/TaskKeepAliveService;->configExec:Ljava/util/concurrent/ExecutorService;

    .line 40
    .line 41
    sget-object v4, Lvk0;->W:Lvk0;

    .line 42
    .line 43
    iput-object v4, p0, Lcom/dsh/mobile/TaskKeepAliveService;->configs:Ljava/util/List;

    .line 44
    .line 45
    sget-object v5, Lwk0;->W:Lwk0;

    .line 46
    .line 47
    iput-object v5, p0, Lcom/dsh/mobile/TaskKeepAliveService;->states:Ljava/util/Map;

    .line 48
    .line 49
    new-instance v0, Ljava/util/LinkedHashMap;

    .line 50
    .line 51
    invoke-direct {v0}, Ljava/util/LinkedHashMap;-><init>()V

    .line 52
    .line 53
    .line 54
    iput-object v0, p0, Lcom/dsh/mobile/TaskKeepAliveService;->seenTurns:Ljava/util/Map;

    .line 55
    .line 56
    new-instance v0, Ljava/util/LinkedHashMap;

    .line 57
    .line 58
    invoke-direct {v0}, Ljava/util/LinkedHashMap;-><init>()V

    .line 59
    .line 60
    .line 61
    iput-object v0, p0, Lcom/dsh/mobile/TaskKeepAliveService;->seenEndedAt:Ljava/util/Map;

    .line 62
    .line 63
    iput-object v5, p0, Lcom/dsh/mobile/TaskKeepAliveService;->pendingCards:Ljava/util/Map;

    .line 64
    .line 65
    sget-object v10, Lyk0;->W:Lyk0;

    .line 66
    .line 67
    iput-object v10, p0, Lcom/dsh/mobile/TaskKeepAliveService;->cardSources:Ljava/util/Set;

    .line 68
    .line 69
    new-instance v0, Ljava/util/LinkedHashMap;

    .line 70
    .line 71
    invoke-direct {v0}, Ljava/util/LinkedHashMap;-><init>()V

    .line 72
    .line 73
    .line 74
    iput-object v0, p0, Lcom/dsh/mobile/TaskKeepAliveService;->locallyReadFailureAt:Ljava/util/Map;

    .line 75
    .line 76
    iput-object v10, p0, Lcom/dsh/mobile/TaskKeepAliveService;->liveBusyKeys:Ljava/util/Set;

    .line 77
    .line 78
    iput-object v10, p0, Lcom/dsh/mobile/TaskKeepAliveService;->liveActiveKeys:Ljava/util/Set;

    .line 79
    .line 80
    new-instance v0, Ljava/util/LinkedHashMap;

    .line 81
    .line 82
    invoke-direct {v0}, Ljava/util/LinkedHashMap;-><init>()V

    .line 83
    .line 84
    .line 85
    iput-object v0, p0, Lcom/dsh/mobile/TaskKeepAliveService;->liveBusyStartedAt:Ljava/util/Map;

    .line 86
    .line 87
    const-string v0, ""

    .line 88
    .line 89
    iput-object v0, p0, Lcom/dsh/mobile/TaskKeepAliveService;->liveExtrasSignature:Ljava/lang/String;

    .line 90
    .line 91
    iput-object v0, p0, Lcom/dsh/mobile/TaskKeepAliveService;->widgetSnapshotSignature:Ljava/lang/String;

    .line 92
    .line 93
    new-instance v1, Lcom/dsh/mobile/TaskKeepAliveService$PollSnapshot;

    .line 94
    .line 95
    const-wide/16 v2, 0x0

    .line 96
    .line 97
    move-object v6, v5

    .line 98
    move-object v7, v5

    .line 99
    move-object v8, v5

    .line 100
    move-object v9, v5

    .line 101
    invoke-direct/range {v1 .. v10}, Lcom/dsh/mobile/TaskKeepAliveService$PollSnapshot;-><init>(JLjava/util/List;Ljava/util/Map;Ljava/util/Map;Ljava/util/Map;Ljava/util/Map;Ljava/util/Map;Ljava/util/Set;)V

    .line 102
    .line 103
    .line 104
    iput-object v1, p0, Lcom/dsh/mobile/TaskKeepAliveService;->pollSnapshot:Lcom/dsh/mobile/TaskKeepAliveService$PollSnapshot;

    .line 105
    .line 106
    new-instance v1, Ljava/util/LinkedHashMap;

    .line 107
    .line 108
    invoke-direct {v1}, Ljava/util/LinkedHashMap;-><init>()V

    .line 109
    .line 110
    .line 111
    iput-object v1, p0, Lcom/dsh/mobile/TaskKeepAliveService;->failCounts:Ljava/util/Map;

    .line 112
    .line 113
    new-instance v1, Ljava/util/LinkedHashMap;

    .line 114
    .line 115
    invoke-direct {v1}, Ljava/util/LinkedHashMap;-><init>()V

    .line 116
    .line 117
    .line 118
    iput-object v1, p0, Lcom/dsh/mobile/TaskKeepAliveService;->pausedUntil:Ljava/util/Map;

    .line 119
    .line 120
    iput-object v4, p0, Lcom/dsh/mobile/TaskKeepAliveService;->outboxEntries:Ljava/util/List;

    .line 121
    .line 122
    new-instance v1, Ljava/util/HashMap;

    .line 123
    .line 124
    invoke-direct {v1}, Ljava/util/HashMap;-><init>()V

    .line 125
    .line 126
    .line 127
    iput-object v1, p0, Lcom/dsh/mobile/TaskKeepAliveService;->outboxRoutes:Ljava/util/HashMap;

    .line 128
    .line 129
    new-instance v1, Ljava/util/HashMap;

    .line 130
    .line 131
    invoke-direct {v1}, Ljava/util/HashMap;-><init>()V

    .line 132
    .line 133
    .line 134
    iput-object v1, p0, Lcom/dsh/mobile/TaskKeepAliveService;->outboxPreferred:Ljava/util/HashMap;

    .line 135
    .line 136
    iput-object v0, p0, Lcom/dsh/mobile/TaskKeepAliveService;->outboxNetwork:Ljava/lang/String;

    .line 137
    .line 138
    iput-object v0, p0, Lcom/dsh/mobile/TaskKeepAliveService;->configRaw:Ljava/lang/String;

    .line 139
    .line 140
    invoke-static {}, Ljava/util/concurrent/Executors;->newSingleThreadExecutor()Ljava/util/concurrent/ExecutorService;

    .line 141
    .line 142
    .line 143
    move-result-object v0

    .line 144
    iput-object v0, p0, Lcom/dsh/mobile/TaskKeepAliveService;->outboxExec:Ljava/util/concurrent/ExecutorService;

    .line 145
    .line 146
    invoke-static {}, Ljava/util/concurrent/Executors;->newCachedThreadPool()Ljava/util/concurrent/ExecutorService;

    .line 147
    .line 148
    .line 149
    move-result-object v0

    .line 150
    iput-object v0, p0, Lcom/dsh/mobile/TaskKeepAliveService;->liveExec:Ljava/util/concurrent/ExecutorService;

    .line 151
    .line 152
    invoke-static {}, Ljava/util/concurrent/ConcurrentHashMap;->newKeySet()Ljava/util/concurrent/ConcurrentHashMap$KeySetView;

    .line 153
    .line 154
    .line 155
    move-result-object v0

    .line 156
    invoke-virtual {v0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 157
    .line 158
    .line 159
    iput-object v0, p0, Lcom/dsh/mobile/TaskKeepAliveService;->liveRunning:Ljava/util/Set;

    .line 160
    .line 161
    invoke-static {}, Ljava/util/concurrent/ConcurrentHashMap;->newKeySet()Ljava/util/concurrent/ConcurrentHashMap$KeySetView;

    .line 162
    .line 163
    .line 164
    move-result-object v0

    .line 165
    invoke-virtual {v0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 166
    .line 167
    .line 168
    iput-object v0, p0, Lcom/dsh/mobile/TaskKeepAliveService;->liveUnsupported:Ljava/util/Set;

    .line 169
    .line 170
    new-instance v0, Ljava/util/concurrent/ConcurrentHashMap;

    .line 171
    .line 172
    invoke-direct {v0}, Ljava/util/concurrent/ConcurrentHashMap;-><init>()V

    .line 173
    .line 174
    .line 175
    iput-object v0, p0, Lcom/dsh/mobile/TaskKeepAliveService;->liveRevs:Ljava/util/concurrent/ConcurrentHashMap;

    .line 176
    .line 177
    new-instance v0, Ljava/util/concurrent/ConcurrentHashMap;

    .line 178
    .line 179
    invoke-direct {v0}, Ljava/util/concurrent/ConcurrentHashMap;-><init>()V

    .line 180
    .line 181
    .line 182
    iput-object v0, p0, Lcom/dsh/mobile/TaskKeepAliveService;->liveContacts:Ljava/util/concurrent/ConcurrentHashMap;

    .line 183
    .line 184
    iput-object v5, p0, Lcom/dsh/mobile/TaskKeepAliveService;->activeBaseIndex:Ljava/util/Map;

    .line 185
    .line 186
    iput-object v5, p0, Lcom/dsh/mobile/TaskKeepAliveService;->revisions:Ljava/util/Map;

    .line 187
    .line 188
    iput-object v10, p0, Lcom/dsh/mobile/TaskKeepAliveService;->legacyInstances:Ljava/util/Set;

    .line 189
    .line 190
    return-void
.end method

.method public static synthetic A(Lcom/dsh/mobile/TaskKeepAliveService;)V
    .locals 0

    .line 1
    invoke-static {p0}, Lcom/dsh/mobile/TaskKeepAliveService;->schedulePoll$lambda$1(Lcom/dsh/mobile/TaskKeepAliveService;)V

    .line 2
    .line 3
    .line 4
    return-void
.end method

.method public static synthetic B()Ljava/lang/reflect/Method;
    .locals 1

    .line 1
    invoke-static {}, Lcom/dsh/mobile/TaskKeepAliveService;->promotedSetterMethod_delegate$lambda$0()Ljava/lang/reflect/Method;

    .line 2
    .line 3
    .line 4
    move-result-object v0

    .line 5
    return-object v0
.end method

.method public static synthetic C(Lcom/dsh/mobile/TaskKeepAliveService;)V
    .locals 0

    .line 1
    invoke-static {p0}, Lcom/dsh/mobile/TaskKeepAliveService;->clearOutboxEntries$lambda$0(Lcom/dsh/mobile/TaskKeepAliveService;)V

    .line 2
    .line 3
    .line 4
    return-void
.end method

.method public static synthetic D(Lcom/dsh/mobile/TaskKeepAliveService;J)V
    .locals 0

    .line 1
    invoke-static {p0, p1, p2}, Lcom/dsh/mobile/TaskKeepAliveService;->updateForegroundNotification$lambda$9(Lcom/dsh/mobile/TaskKeepAliveService;J)V

    .line 2
    .line 3
    .line 4
    return-void
.end method

.method public static synthetic E(Lcom/dsh/mobile/TaskKeepAliveService;Ljava/lang/String;Ljava/lang/String;)V
    .locals 0

    .line 1
    invoke-static {p1, p2, p0}, Lcom/dsh/mobile/TaskKeepAliveService;->forgetPending$lambda$0(Ljava/lang/String;Ljava/lang/String;Lcom/dsh/mobile/TaskKeepAliveService;)V

    .line 2
    .line 3
    .line 4
    return-void
.end method

.method public static synthetic F(Lcom/dsh/mobile/TaskKeepAliveService;)V
    .locals 0

    .line 1
    invoke-static {p0}, Lcom/dsh/mobile/TaskKeepAliveService;->refreshForegroundNotification$lambda$0(Lcom/dsh/mobile/TaskKeepAliveService;)V

    .line 2
    .line 3
    .line 4
    return-void
.end method

.method public static synthetic G(Lcom/dsh/mobile/TaskKeepAliveService;)V
    .locals 0

    .line 1
    invoke-static {p0}, Lcom/dsh/mobile/TaskKeepAliveService;->ensureLiveThreads$lambda$0$0(Lcom/dsh/mobile/TaskKeepAliveService;)V

    .line 2
    .line 3
    .line 4
    return-void
.end method

.method public static synthetic H(Lcom/dsh/mobile/TaskKeepAliveService;IZ)Ln13;
    .locals 0

    .line 1
    invoke-static {p0, p1, p2}, Lcom/dsh/mobile/TaskKeepAliveService;->onStartCommand$lambda$1(Lcom/dsh/mobile/TaskKeepAliveService;IZ)Ln13;

    .line 2
    .line 3
    .line 4
    move-result-object p0

    .line 5
    return-object p0
.end method

.method public static synthetic I(Lcom/dsh/mobile/TaskKeepAliveService;)V
    .locals 0

    .line 1
    invoke-static {p0}, Lcom/dsh/mobile/TaskKeepAliveService;->scheduleOutboxWake$lambda$3(Lcom/dsh/mobile/TaskKeepAliveService;)V

    .line 2
    .line 3
    .line 4
    return-void
.end method

.method public static synthetic a(Lcom/dsh/mobile/TaskKeepAliveService;Ljava/util/List;)V
    .locals 0

    .line 1
    invoke-static {p0, p1}, Lcom/dsh/mobile/TaskKeepAliveService;->pumpOutbox$lambda$1(Lcom/dsh/mobile/TaskKeepAliveService;Ljava/util/List;)V

    .line 2
    .line 3
    .line 4
    return-void
.end method

.method public static final synthetic access$applyForeground(Lcom/dsh/mobile/TaskKeepAliveService;Z)V
    .locals 0

    .line 1
    invoke-direct {p0, p1}, Lcom/dsh/mobile/TaskKeepAliveService;->applyForeground(Z)V

    .line 2
    .line 3
    .line 4
    return-void
.end method

.method public static final synthetic access$clearOutboxEntries(Lcom/dsh/mobile/TaskKeepAliveService;)V
    .locals 0

    .line 1
    invoke-direct {p0}, Lcom/dsh/mobile/TaskKeepAliveService;->clearOutboxEntries()V

    .line 2
    .line 3
    .line 4
    return-void
.end method

.method public static final synthetic access$clearOutboxLease(Lcom/dsh/mobile/TaskKeepAliveService;Ljava/lang/String;)V
    .locals 0

    .line 1
    invoke-direct {p0, p1}, Lcom/dsh/mobile/TaskKeepAliveService;->clearOutboxLease(Ljava/lang/String;)V

    .line 2
    .line 3
    .line 4
    return-void
.end method

.method public static final synthetic access$getBuiltChannelsFor$cp()Ljava/lang/String;
    .locals 1

    .line 1
    sget-object v0, Lcom/dsh/mobile/TaskKeepAliveService;->builtChannelsFor:Ljava/lang/String;

    .line 2
    .line 3
    return-object v0
.end method

.method public static final synthetic access$getConfigClearHandler$cp()Landroid/os/Handler;
    .locals 1

    .line 1
    sget-object v0, Lcom/dsh/mobile/TaskKeepAliveService;->configClearHandler:Landroid/os/Handler;

    .line 2
    .line 3
    return-object v0
.end method

.method public static final synthetic access$getConfigClearRunnable$cp()Ljava/lang/Runnable;
    .locals 1

    .line 1
    sget-object v0, Lcom/dsh/mobile/TaskKeepAliveService;->configClearRunnable:Ljava/lang/Runnable;

    .line 2
    .line 3
    return-object v0
.end method

.method public static final synthetic access$getConfigs$p(Lcom/dsh/mobile/TaskKeepAliveService;)Ljava/util/List;
    .locals 0

    .line 1
    iget-object p0, p0, Lcom/dsh/mobile/TaskKeepAliveService;->configs:Ljava/util/List;

    .line 2
    .line 3
    return-object p0
.end method

.method public static final synthetic access$getDebugIslandCycle$cp()Z
    .locals 1

    .line 1
    sget-boolean v0, Lcom/dsh/mobile/TaskKeepAliveService;->debugIslandCycle:Z

    .line 2
    .line 3
    return v0
.end method

.method public static final synthetic access$getDebugIslandIndex$cp()I
    .locals 1

    .line 1
    sget v0, Lcom/dsh/mobile/TaskKeepAliveService;->debugIslandIndex:I

    .line 2
    .line 3
    return v0
.end method

.method public static final synthetic access$getForegroundState$cp()Z
    .locals 1

    .line 1
    sget-boolean v0, Lcom/dsh/mobile/TaskKeepAliveService;->foregroundState:Z

    .line 2
    .line 3
    return v0
.end method

.method public static final synthetic access$getHandler$p(Lcom/dsh/mobile/TaskKeepAliveService;)Landroid/os/Handler;
    .locals 0

    .line 1
    iget-object p0, p0, Lcom/dsh/mobile/TaskKeepAliveService;->handler:Landroid/os/Handler;

    .line 2
    .line 3
    return-object p0
.end method

.method public static final synthetic access$getLastPendingCount$p(Lcom/dsh/mobile/TaskKeepAliveService;)I
    .locals 0

    .line 1
    iget p0, p0, Lcom/dsh/mobile/TaskKeepAliveService;->lastPendingCount:I

    .line 2
    .line 3
    return p0
.end method

.method public static final synthetic access$getLastRunningCount$p(Lcom/dsh/mobile/TaskKeepAliveService;)I
    .locals 0

    .line 1
    iget p0, p0, Lcom/dsh/mobile/TaskKeepAliveService;->lastRunningCount:I

    .line 2
    .line 3
    return p0
.end method

.method public static final synthetic access$getLiveActions$cp()Z
    .locals 1

    .line 1
    sget-boolean v0, Lcom/dsh/mobile/TaskKeepAliveService;->liveActions:Z

    .line 2
    .line 3
    return v0
.end method

.method public static final synthetic access$getLiveChipMode$cp()Ljava/lang/String;
    .locals 1

    .line 1
    sget-object v0, Lcom/dsh/mobile/TaskKeepAliveService;->liveChipMode:Ljava/lang/String;

    .line 2
    .line 3
    return-object v0
.end method

.method public static final synthetic access$getLiveChipOverride$cp()Ljava/lang/String;
    .locals 1

    .line 1
    sget-object v0, Lcom/dsh/mobile/TaskKeepAliveService;->liveChipOverride:Ljava/lang/String;

    .line 2
    .line 3
    return-object v0
.end method

.method public static final synthetic access$getLiveConnectionKind$cp()Ljava/lang/String;
    .locals 1

    .line 1
    sget-object v0, Lcom/dsh/mobile/TaskKeepAliveService;->liveConnectionKind:Ljava/lang/String;

    .line 2
    .line 3
    return-object v0
.end method

.method public static final synthetic access$getLiveContacts$p(Lcom/dsh/mobile/TaskKeepAliveService;)Ljava/util/concurrent/ConcurrentHashMap;
    .locals 0

    .line 1
    iget-object p0, p0, Lcom/dsh/mobile/TaskKeepAliveService;->liveContacts:Ljava/util/concurrent/ConcurrentHashMap;

    .line 2
    .line 3
    return-object p0
.end method

.method public static final synthetic access$getLiveDeviceCount$cp()I
    .locals 1

    .line 1
    sget v0, Lcom/dsh/mobile/TaskKeepAliveService;->liveDeviceCount:I

    .line 2
    .line 3
    return v0
.end method

.method public static final synthetic access$getLiveDisconnectWord$cp()Ljava/lang/String;
    .locals 1

    .line 1
    sget-object v0, Lcom/dsh/mobile/TaskKeepAliveService;->liveDisconnectWord:Ljava/lang/String;

    .line 2
    .line 3
    return-object v0
.end method

.method public static final synthetic access$getLiveDisconnectedAt$cp()J
    .locals 2

    .line 1
    sget-wide v0, Lcom/dsh/mobile/TaskKeepAliveService;->liveDisconnectedAt:J

    .line 2
    .line 3
    return-wide v0
.end method

.method public static final synthetic access$getLiveHasFailure$cp()Z
    .locals 1

    .line 1
    sget-boolean v0, Lcom/dsh/mobile/TaskKeepAliveService;->liveHasFailure:Z

    .line 2
    .line 3
    return v0
.end method

.method public static final synthetic access$getLiveInstance$cp()Lcom/dsh/mobile/TaskKeepAliveService;
    .locals 1

    .line 1
    sget-object v0, Lcom/dsh/mobile/TaskKeepAliveService;->liveInstance:Lcom/dsh/mobile/TaskKeepAliveService;

    .line 2
    .line 3
    return-object v0
.end method

.method public static final synthetic access$getLiveIslandWord$cp()Ljava/lang/String;
    .locals 1

    .line 1
    sget-object v0, Lcom/dsh/mobile/TaskKeepAliveService;->liveIslandWord:Ljava/lang/String;

    .line 2
    .line 3
    return-object v0
.end method

.method public static final synthetic access$getLiveLargeIconCache$cp()Landroid/graphics/Bitmap;
    .locals 1

    .line 1
    sget-object v0, Lcom/dsh/mobile/TaskKeepAliveService;->liveLargeIconCache:Landroid/graphics/Bitmap;

    .line 2
    .line 3
    return-object v0
.end method

.method public static final synthetic access$getLiveLogoPath$cp()Ljava/lang/String;
    .locals 1

    .line 1
    sget-object v0, Lcom/dsh/mobile/TaskKeepAliveService;->liveLogoPath:Ljava/lang/String;

    .line 2
    .line 3
    return-object v0
.end method

.method public static final synthetic access$getLiveLogoRadius$cp()Ljava/lang/String;
    .locals 1

    .line 1
    sget-object v0, Lcom/dsh/mobile/TaskKeepAliveService;->liveLogoRadius:Ljava/lang/String;

    .line 2
    .line 3
    return-object v0
.end method

.method public static final synthetic access$getLiveLogoShape$cp()Ljava/lang/String;
    .locals 1

    .line 1
    sget-object v0, Lcom/dsh/mobile/TaskKeepAliveService;->liveLogoShape:Ljava/lang/String;

    .line 2
    .line 3
    return-object v0
.end method

.method public static final synthetic access$getLivePendingTitle$cp()Ljava/lang/String;
    .locals 1

    .line 1
    sget-object v0, Lcom/dsh/mobile/TaskKeepAliveService;->livePendingTitle:Ljava/lang/String;

    .line 2
    .line 3
    return-object v0
.end method

.method public static final synthetic access$getLivePrivacy$cp()Z
    .locals 1

    .line 1
    sget-boolean v0, Lcom/dsh/mobile/TaskKeepAliveService;->livePrivacy:Z

    .line 2
    .line 3
    return v0
.end method

.method public static final synthetic access$getLiveProbed$cp()Ljava/lang/Boolean;
    .locals 1

    .line 1
    sget-object v0, Lcom/dsh/mobile/TaskKeepAliveService;->liveProbed:Ljava/lang/Boolean;

    .line 2
    .line 3
    return-object v0
.end method

.method public static final synthetic access$getLivePromoted$cp()Ljava/lang/Boolean;
    .locals 1

    .line 1
    sget-object v0, Lcom/dsh/mobile/TaskKeepAliveService;->livePromoted:Ljava/lang/Boolean;

    .line 2
    .line 3
    return-object v0
.end method

.method public static final synthetic access$getLiveReviewLine$cp()Ljava/lang/String;
    .locals 1

    .line 1
    sget-object v0, Lcom/dsh/mobile/TaskKeepAliveService;->liveReviewLine:Ljava/lang/String;

    .line 2
    .line 3
    return-object v0
.end method

.method public static final synthetic access$getLiveRunningTitle$cp()Ljava/lang/String;
    .locals 1

    .line 1
    sget-object v0, Lcom/dsh/mobile/TaskKeepAliveService;->liveRunningTitle:Ljava/lang/String;

    .line 2
    .line 3
    return-object v0
.end method

.method public static final synthetic access$getLiveSampleSession$cp()Ljava/lang/String;
    .locals 1

    .line 1
    sget-object v0, Lcom/dsh/mobile/TaskKeepAliveService;->liveSampleSession:Ljava/lang/String;

    .line 2
    .line 3
    return-object v0
.end method

.method public static final synthetic access$getLiveStageIndex$cp()I
    .locals 1

    .line 1
    sget v0, Lcom/dsh/mobile/TaskKeepAliveService;->liveStageIndex:I

    .line 2
    .line 3
    return v0
.end method

.method public static final synthetic access$getLiveStageKey$cp()Ljava/lang/String;
    .locals 1

    .line 1
    sget-object v0, Lcom/dsh/mobile/TaskKeepAliveService;->liveStageKey:Ljava/lang/String;

    .line 2
    .line 3
    return-object v0
.end method

.method public static final synthetic access$getLiveStageTotal$cp()I
    .locals 1

    .line 1
    sget v0, Lcom/dsh/mobile/TaskKeepAliveService;->liveStageTotal:I

    .line 2
    .line 3
    return v0
.end method

.method public static final synthetic access$getLiveStatusStale$cp()Z
    .locals 1

    .line 1
    sget-boolean v0, Lcom/dsh/mobile/TaskKeepAliveService;->liveStatusStale:Z

    .line 2
    .line 3
    return v0
.end method

.method public static final synthetic access$getLiveStyleRunningAccent$cp()Ljava/lang/String;
    .locals 1

    .line 1
    sget-object v0, Lcom/dsh/mobile/TaskKeepAliveService;->liveStyleRunningAccent:Ljava/lang/String;

    .line 2
    .line 3
    return-object v0
.end method

.method public static final synthetic access$getLiveStyleTimer$cp()Z
    .locals 1

    .line 1
    sget-boolean v0, Lcom/dsh/mobile/TaskKeepAliveService;->liveStyleTimer:Z

    .line 2
    .line 3
    return v0
.end method

.method public static final synthetic access$getLiveSubText$cp()Ljava/lang/String;
    .locals 1

    .line 1
    sget-object v0, Lcom/dsh/mobile/TaskKeepAliveService;->liveSubText:Ljava/lang/String;

    .line 2
    .line 3
    return-object v0
.end method

.method public static final synthetic access$getLiveTextLines$cp()Ljava/lang/String;
    .locals 1

    .line 1
    sget-object v0, Lcom/dsh/mobile/TaskKeepAliveService;->liveTextLines:Ljava/lang/String;

    .line 2
    .line 3
    return-object v0
.end method

.method public static final synthetic access$getLiveTextMode$cp()Ljava/lang/String;
    .locals 1

    .line 1
    sget-object v0, Lcom/dsh/mobile/TaskKeepAliveService;->liveTextMode:Ljava/lang/String;

    .line 2
    .line 3
    return-object v0
.end method

.method public static final synthetic access$getLiveTextTemplate$cp()Ljava/lang/String;
    .locals 1

    .line 1
    sget-object v0, Lcom/dsh/mobile/TaskKeepAliveService;->liveTextTemplate:Ljava/lang/String;

    .line 2
    .line 3
    return-object v0
.end method

.method public static final synthetic access$getLiveTitleList$cp()Ljava/util/List;
    .locals 1

    .line 1
    sget-object v0, Lcom/dsh/mobile/TaskKeepAliveService;->liveTitleList:Ljava/util/List;

    .line 2
    .line 3
    return-object v0
.end method

.method public static final synthetic access$getLiveTitleOverride$cp()Ljava/lang/String;
    .locals 1

    .line 1
    sget-object v0, Lcom/dsh/mobile/TaskKeepAliveService;->liveTitleOverride:Ljava/lang/String;

    .line 2
    .line 3
    return-object v0
.end method

.method public static final synthetic access$getLiveUpdateEnabled$cp()Z
    .locals 1

    .line 1
    sget-boolean v0, Lcom/dsh/mobile/TaskKeepAliveService;->liveUpdateEnabled:Z

    .line 2
    .line 3
    return v0
.end method

.method public static final synthetic access$getLocallyReadFailureAt$p(Lcom/dsh/mobile/TaskKeepAliveService;)Ljava/util/Map;
    .locals 0

    .line 1
    iget-object p0, p0, Lcom/dsh/mobile/TaskKeepAliveService;->locallyReadFailureAt:Ljava/util/Map;

    .line 2
    .line 3
    return-object p0
.end method

.method public static final synthetic access$getNOTIFICATION_KINDS$cp()Ljava/util/List;
    .locals 1

    .line 1
    sget-object v0, Lcom/dsh/mobile/TaskKeepAliveService;->NOTIFICATION_KINDS:Ljava/util/List;

    .line 2
    .line 3
    return-object v0
.end method

.method public static final synthetic access$getOutboxEntries$p(Lcom/dsh/mobile/TaskKeepAliveService;)Ljava/util/List;
    .locals 0

    .line 1
    iget-object p0, p0, Lcom/dsh/mobile/TaskKeepAliveService;->outboxEntries:Ljava/util/List;

    .line 2
    .line 3
    return-object p0
.end method

.method public static final synthetic access$getOutboxPreferred$p(Lcom/dsh/mobile/TaskKeepAliveService;)Ljava/util/HashMap;
    .locals 0

    .line 1
    iget-object p0, p0, Lcom/dsh/mobile/TaskKeepAliveService;->outboxPreferred:Ljava/util/HashMap;

    .line 2
    .line 3
    return-object p0
.end method

.method public static final synthetic access$getPendingCards$p(Lcom/dsh/mobile/TaskKeepAliveService;)Ljava/util/Map;
    .locals 0

    .line 1
    iget-object p0, p0, Lcom/dsh/mobile/TaskKeepAliveService;->pendingCards:Ljava/util/Map;

    .line 2
    .line 3
    return-object p0
.end method

.method public static final synthetic access$getPromotedCanPostMethod$delegate$cp()Lkotlin/Lazy;
    .locals 1

    .line 1
    sget-object v0, Lcom/dsh/mobile/TaskKeepAliveService;->promotedCanPostMethod$delegate:Lkotlin/Lazy;

    .line 2
    .line 3
    return-object v0
.end method

.method public static final synthetic access$getPromotedSetterMethod$delegate$cp()Lkotlin/Lazy;
    .locals 1

    .line 1
    sget-object v0, Lcom/dsh/mobile/TaskKeepAliveService;->promotedSetterMethod$delegate:Lkotlin/Lazy;

    .line 2
    .line 3
    return-object v0
.end method

.method public static final synthetic access$getShortCriticalSetterMethod$delegate$cp()Lkotlin/Lazy;
    .locals 1

    .line 1
    sget-object v0, Lcom/dsh/mobile/TaskKeepAliveService;->shortCriticalSetterMethod$delegate:Lkotlin/Lazy;

    .line 2
    .line 3
    return-object v0
.end method

.method public static final synthetic access$getShownPendingCount$cp()I
    .locals 1

    .line 1
    sget v0, Lcom/dsh/mobile/TaskKeepAliveService;->shownPendingCount:I

    .line 2
    .line 3
    return v0
.end method

.method public static final synthetic access$getShownRunningCount$cp()I
    .locals 1

    .line 1
    sget v0, Lcom/dsh/mobile/TaskKeepAliveService;->shownRunningCount:I

    .line 2
    .line 3
    return v0
.end method

.method public static final synthetic access$getStaleChannelIds$cp()Ljava/util/Set;
    .locals 1

    .line 1
    sget-object v0, Lcom/dsh/mobile/TaskKeepAliveService;->staleChannelIds:Ljava/util/Set;

    .line 2
    .line 3
    return-object v0
.end method

.method public static final synthetic access$getWatchingRingtone$cp()Landroid/media/Ringtone;
    .locals 1

    .line 1
    sget-object v0, Lcom/dsh/mobile/TaskKeepAliveService;->watchingRingtone:Landroid/media/Ringtone;

    .line 2
    .line 3
    return-object v0
.end method

.method public static final synthetic access$mergeOutboxEntry(Lcom/dsh/mobile/TaskKeepAliveService;Lcom/dsh/mobile/TaskKeepAliveService$OutboxEntry;)V
    .locals 0

    .line 1
    invoke-direct {p0, p1}, Lcom/dsh/mobile/TaskKeepAliveService;->mergeOutboxEntry(Lcom/dsh/mobile/TaskKeepAliveService$OutboxEntry;)V

    .line 2
    .line 3
    .line 4
    return-void
.end method

.method public static final synthetic access$refreshForegroundNotification(Lcom/dsh/mobile/TaskKeepAliveService;)V
    .locals 0

    .line 1
    invoke-direct {p0}, Lcom/dsh/mobile/TaskKeepAliveService;->refreshForegroundNotification()V

    .line 2
    .line 3
    .line 4
    return-void
.end method

.method public static final synthetic access$registerOutboxNetwork$changed(Landroid/net/ConnectivityManager;Lcom/dsh/mobile/TaskKeepAliveService;)V
    .locals 0

    .line 1
    invoke-static {p0, p1}, Lcom/dsh/mobile/TaskKeepAliveService;->registerOutboxNetwork$changed(Landroid/net/ConnectivityManager;Lcom/dsh/mobile/TaskKeepAliveService;)V

    .line 2
    .line 3
    .line 4
    return-void
.end method

.method public static final synthetic access$repostForegroundNotification(Lcom/dsh/mobile/TaskKeepAliveService;)V
    .locals 0

    .line 1
    invoke-direct {p0}, Lcom/dsh/mobile/TaskKeepAliveService;->repostForegroundNotification()V

    .line 2
    .line 3
    .line 4
    return-void
.end method

.method public static final synthetic access$retryOutboxEntry(Lcom/dsh/mobile/TaskKeepAliveService;Ljava/lang/String;)V
    .locals 0

    .line 1
    invoke-direct {p0, p1}, Lcom/dsh/mobile/TaskKeepAliveService;->retryOutboxEntry(Ljava/lang/String;)V

    .line 2
    .line 3
    .line 4
    return-void
.end method

.method public static final synthetic access$setActiveSessionKey$cp(Ljava/lang/String;)V
    .locals 0

    .line 1
    sput-object p0, Lcom/dsh/mobile/TaskKeepAliveService;->activeSessionKey:Ljava/lang/String;

    .line 2
    .line 3
    return-void
.end method

.method public static final synthetic access$setBuiltChannelsFor$cp(Ljava/lang/String;)V
    .locals 0

    .line 1
    sput-object p0, Lcom/dsh/mobile/TaskKeepAliveService;->builtChannelsFor:Ljava/lang/String;

    .line 2
    .line 3
    return-void
.end method

.method public static final synthetic access$setConfigClearRunnable$cp(Ljava/lang/Runnable;)V
    .locals 0

    .line 1
    sput-object p0, Lcom/dsh/mobile/TaskKeepAliveService;->configClearRunnable:Ljava/lang/Runnable;

    .line 2
    .line 3
    return-void
.end method

.method public static final synthetic access$setDebugIslandCycle$cp(Z)V
    .locals 0

    .line 1
    sput-boolean p0, Lcom/dsh/mobile/TaskKeepAliveService;->debugIslandCycle:Z

    .line 2
    .line 3
    return-void
.end method

.method public static final synthetic access$setDebugIslandIndex$cp(I)V
    .locals 0

    .line 1
    sput p0, Lcom/dsh/mobile/TaskKeepAliveService;->debugIslandIndex:I

    .line 2
    .line 3
    return-void
.end method

.method public static final synthetic access$setForegroundReported$cp(Z)V
    .locals 0

    .line 1
    sput-boolean p0, Lcom/dsh/mobile/TaskKeepAliveService;->foregroundReported:Z

    .line 2
    .line 3
    return-void
.end method

.method public static final synthetic access$setForegroundState$cp(Z)V
    .locals 0

    .line 1
    sput-boolean p0, Lcom/dsh/mobile/TaskKeepAliveService;->foregroundState:Z

    .line 2
    .line 3
    return-void
.end method

.method public static final synthetic access$setLiveActions$cp(Z)V
    .locals 0

    .line 1
    sput-boolean p0, Lcom/dsh/mobile/TaskKeepAliveService;->liveActions:Z

    .line 2
    .line 3
    return-void
.end method

.method public static final synthetic access$setLiveChipMode$cp(Ljava/lang/String;)V
    .locals 0

    .line 1
    sput-object p0, Lcom/dsh/mobile/TaskKeepAliveService;->liveChipMode:Ljava/lang/String;

    .line 2
    .line 3
    return-void
.end method

.method public static final synthetic access$setLiveChipOverride$cp(Ljava/lang/String;)V
    .locals 0

    .line 1
    sput-object p0, Lcom/dsh/mobile/TaskKeepAliveService;->liveChipOverride:Ljava/lang/String;

    .line 2
    .line 3
    return-void
.end method

.method public static final synthetic access$setLiveConnectionKind$cp(Ljava/lang/String;)V
    .locals 0

    .line 1
    sput-object p0, Lcom/dsh/mobile/TaskKeepAliveService;->liveConnectionKind:Ljava/lang/String;

    .line 2
    .line 3
    return-void
.end method

.method public static final synthetic access$setLiveDisconnectWord$cp(Ljava/lang/String;)V
    .locals 0

    .line 1
    sput-object p0, Lcom/dsh/mobile/TaskKeepAliveService;->liveDisconnectWord:Ljava/lang/String;

    .line 2
    .line 3
    return-void
.end method

.method public static final synthetic access$setLiveDisconnectedAt$cp(J)V
    .locals 0

    .line 1
    sput-wide p0, Lcom/dsh/mobile/TaskKeepAliveService;->liveDisconnectedAt:J

    .line 2
    .line 3
    return-void
.end method

.method public static final synthetic access$setLiveIslandLine$cp(Ljava/lang/String;)V
    .locals 0

    .line 1
    sput-object p0, Lcom/dsh/mobile/TaskKeepAliveService;->liveIslandLine:Ljava/lang/String;

    .line 2
    .line 3
    return-void
.end method

.method public static final synthetic access$setLiveIslandWord$cp(Ljava/lang/String;)V
    .locals 0

    .line 1
    sput-object p0, Lcom/dsh/mobile/TaskKeepAliveService;->liveIslandWord:Ljava/lang/String;

    .line 2
    .line 3
    return-void
.end method

.method public static final synthetic access$setLiveLargeIconCache$cp(Landroid/graphics/Bitmap;)V
    .locals 0

    .line 1
    sput-object p0, Lcom/dsh/mobile/TaskKeepAliveService;->liveLargeIconCache:Landroid/graphics/Bitmap;

    .line 2
    .line 3
    return-void
.end method

.method public static final synthetic access$setLiveLogoPath$cp(Ljava/lang/String;)V
    .locals 0

    .line 1
    sput-object p0, Lcom/dsh/mobile/TaskKeepAliveService;->liveLogoPath:Ljava/lang/String;

    .line 2
    .line 3
    return-void
.end method

.method public static final synthetic access$setLiveLogoRadius$cp(Ljava/lang/String;)V
    .locals 0

    .line 1
    sput-object p0, Lcom/dsh/mobile/TaskKeepAliveService;->liveLogoRadius:Ljava/lang/String;

    .line 2
    .line 3
    return-void
.end method

.method public static final synthetic access$setLiveLogoShape$cp(Ljava/lang/String;)V
    .locals 0

    .line 1
    sput-object p0, Lcom/dsh/mobile/TaskKeepAliveService;->liveLogoShape:Ljava/lang/String;

    .line 2
    .line 3
    return-void
.end method

.method public static final synthetic access$setLivePrivacy$cp(Z)V
    .locals 0

    .line 1
    sput-boolean p0, Lcom/dsh/mobile/TaskKeepAliveService;->livePrivacy:Z

    .line 2
    .line 3
    return-void
.end method

.method public static final synthetic access$setLiveProbed$cp(Ljava/lang/Boolean;)V
    .locals 0

    .line 1
    sput-object p0, Lcom/dsh/mobile/TaskKeepAliveService;->liveProbed:Ljava/lang/Boolean;

    .line 2
    .line 3
    return-void
.end method

.method public static final synthetic access$setLiveReviewLine$cp(Ljava/lang/String;)V
    .locals 0

    .line 1
    sput-object p0, Lcom/dsh/mobile/TaskKeepAliveService;->liveReviewLine:Ljava/lang/String;

    .line 2
    .line 3
    return-void
.end method

.method public static final synthetic access$setLiveSampleSession$cp(Ljava/lang/String;)V
    .locals 0

    .line 1
    sput-object p0, Lcom/dsh/mobile/TaskKeepAliveService;->liveSampleSession:Ljava/lang/String;

    .line 2
    .line 3
    return-void
.end method

.method public static final synthetic access$setLiveStageIndex$cp(I)V
    .locals 0

    .line 1
    sput p0, Lcom/dsh/mobile/TaskKeepAliveService;->liveStageIndex:I

    .line 2
    .line 3
    return-void
.end method

.method public static final synthetic access$setLiveStageKey$cp(Ljava/lang/String;)V
    .locals 0

    .line 1
    sput-object p0, Lcom/dsh/mobile/TaskKeepAliveService;->liveStageKey:Ljava/lang/String;

    .line 2
    .line 3
    return-void
.end method

.method public static final synthetic access$setLiveStageTotal$cp(I)V
    .locals 0

    .line 1
    sput p0, Lcom/dsh/mobile/TaskKeepAliveService;->liveStageTotal:I

    .line 2
    .line 3
    return-void
.end method

.method public static final synthetic access$setLiveStyleFailedAccent$cp(Ljava/lang/String;)V
    .locals 0

    .line 1
    sput-object p0, Lcom/dsh/mobile/TaskKeepAliveService;->liveStyleFailedAccent:Ljava/lang/String;

    .line 2
    .line 3
    return-void
.end method

.method public static final synthetic access$setLiveStylePendingAccent$cp(Ljava/lang/String;)V
    .locals 0

    .line 1
    sput-object p0, Lcom/dsh/mobile/TaskKeepAliveService;->liveStylePendingAccent:Ljava/lang/String;

    .line 2
    .line 3
    return-void
.end method

.method public static final synthetic access$setLiveStyleRunningAccent$cp(Ljava/lang/String;)V
    .locals 0

    .line 1
    sput-object p0, Lcom/dsh/mobile/TaskKeepAliveService;->liveStyleRunningAccent:Ljava/lang/String;

    .line 2
    .line 3
    return-void
.end method

.method public static final synthetic access$setLiveStyleTimer$cp(Z)V
    .locals 0

    .line 1
    sput-boolean p0, Lcom/dsh/mobile/TaskKeepAliveService;->liveStyleTimer:Z

    .line 2
    .line 3
    return-void
.end method

.method public static final synthetic access$setLiveSubText$cp(Ljava/lang/String;)V
    .locals 0

    .line 1
    sput-object p0, Lcom/dsh/mobile/TaskKeepAliveService;->liveSubText:Ljava/lang/String;

    .line 2
    .line 3
    return-void
.end method

.method public static final synthetic access$setLiveTextLines$cp(Ljava/lang/String;)V
    .locals 0

    .line 1
    sput-object p0, Lcom/dsh/mobile/TaskKeepAliveService;->liveTextLines:Ljava/lang/String;

    .line 2
    .line 3
    return-void
.end method

.method public static final synthetic access$setLiveTextMode$cp(Ljava/lang/String;)V
    .locals 0

    .line 1
    sput-object p0, Lcom/dsh/mobile/TaskKeepAliveService;->liveTextMode:Ljava/lang/String;

    .line 2
    .line 3
    return-void
.end method

.method public static final synthetic access$setLiveTextTemplate$cp(Ljava/lang/String;)V
    .locals 0

    .line 1
    sput-object p0, Lcom/dsh/mobile/TaskKeepAliveService;->liveTextTemplate:Ljava/lang/String;

    .line 2
    .line 3
    return-void
.end method

.method public static final synthetic access$setLiveTitleOverride$cp(Ljava/lang/String;)V
    .locals 0

    .line 1
    sput-object p0, Lcom/dsh/mobile/TaskKeepAliveService;->liveTitleOverride:Ljava/lang/String;

    .line 2
    .line 3
    return-void
.end method

.method public static final synthetic access$setLiveUpdateEnabled$cp(Z)V
    .locals 0

    .line 1
    sput-boolean p0, Lcom/dsh/mobile/TaskKeepAliveService;->liveUpdateEnabled:Z

    .line 2
    .line 3
    return-void
.end method

.method public static final synthetic access$setWatchingRingtone$cp(Landroid/media/Ringtone;)V
    .locals 0

    .line 1
    sput-object p0, Lcom/dsh/mobile/TaskKeepAliveService;->watchingRingtone:Landroid/media/Ringtone;

    .line 2
    .line 3
    return-void
.end method

.method private final acknowledgeOutboxUploads(Lcom/dsh/mobile/TaskKeepAliveService$OutboxEntry;)V
    .locals 4

    .line 1
    invoke-virtual {p1}, Lcom/dsh/mobile/TaskKeepAliveService$OutboxEntry;->getAttachments()Ljava/util/List;

    .line 2
    .line 3
    .line 4
    move-result-object v0

    .line 5
    invoke-interface {v0}, Ljava/util/Collection;->size()I

    .line 6
    .line 7
    .line 8
    move-result v0

    .line 9
    const/4 v1, 0x0

    .line 10
    :goto_0
    if-ge v1, v0, :cond_0

    .line 11
    .line 12
    sget-object v2, Lcom/dsh/mobile/DSHUploadResume;->INSTANCE:Lcom/dsh/mobile/DSHUploadResume;

    .line 13
    .line 14
    invoke-virtual {p1}, Lcom/dsh/mobile/TaskKeepAliveService$OutboxEntry;->getId()Ljava/lang/String;

    .line 15
    .line 16
    .line 17
    move-result-object v3

    .line 18
    invoke-direct {p0, v3, v1}, Lcom/dsh/mobile/TaskKeepAliveService;->outboxResumeKey(Ljava/lang/String;I)Ljava/lang/String;

    .line 19
    .line 20
    .line 21
    move-result-object v3

    .line 22
    invoke-virtual {v2, p0, v3}, Lcom/dsh/mobile/DSHUploadResume;->forget(Landroid/content/Context;Ljava/lang/String;)V

    .line 23
    .line 24
    .line 25
    add-int/lit8 v1, v1, 0x1

    .line 26
    .line 27
    goto :goto_0

    .line 28
    :cond_0
    return-void
.end method

.method private final actionIntent(Ljava/lang/String;I)Landroid/app/PendingIntent;
    .locals 5

    .line 1
    const/4 v0, 0x0

    .line 2
    :try_start_0
    const-string v1, "com.dsh.mobile.action.LIVE_OPEN"

    .line 3
    .line 4
    invoke-static {p1, v1}, Lag1;->b(Ljava/lang/Object;Ljava/lang/Object;)Z

    .line 5
    .line 6
    .line 7
    move-result v1

    .line 8
    const/high16 v2, 0xc000000

    .line 9
    .line 10
    if-eqz v1, :cond_2

    .line 11
    .line 12
    invoke-direct {p0}, Lcom/dsh/mobile/TaskKeepAliveService;->clickTarget()Lcom/dsh/mobile/TaskKeepAliveService$ClickTarget;

    .line 13
    .line 14
    .line 15
    move-result-object p1

    .line 16
    invoke-virtual {p0}, Landroid/content/Context;->getPackageManager()Landroid/content/pm/PackageManager;

    .line 17
    .line 18
    .line 19
    move-result-object v1

    .line 20
    invoke-virtual {p0}, Landroid/content/Context;->getPackageName()Ljava/lang/String;

    .line 21
    .line 22
    .line 23
    move-result-object v3

    .line 24
    invoke-virtual {v1, v3}, Landroid/content/pm/PackageManager;->getLaunchIntentForPackage(Ljava/lang/String;)Landroid/content/Intent;

    .line 25
    .line 26
    .line 27
    move-result-object v1

    .line 28
    if-eqz v1, :cond_1

    .line 29
    .line 30
    if-eqz p1, :cond_0

    .line 31
    .line 32
    const-string v3, "com.dsh.mobile.extra.SESSION_ID"

    .line 33
    .line 34
    invoke-virtual {p1}, Lcom/dsh/mobile/TaskKeepAliveService$ClickTarget;->getSessionId()Ljava/lang/String;

    .line 35
    .line 36
    .line 37
    move-result-object v4

    .line 38
    invoke-virtual {v1, v3, v4}, Landroid/content/Intent;->putExtra(Ljava/lang/String;Ljava/lang/String;)Landroid/content/Intent;

    .line 39
    .line 40
    .line 41
    const-string v3, "com.dsh.mobile.extra.DEVICE_ID"

    .line 42
    .line 43
    invoke-virtual {p1}, Lcom/dsh/mobile/TaskKeepAliveService$ClickTarget;->getDeviceId()Ljava/lang/String;

    .line 44
    .line 45
    .line 46
    move-result-object p1

    .line 47
    invoke-virtual {v1, v3, p1}, Landroid/content/Intent;->putExtra(Ljava/lang/String;Ljava/lang/String;)Landroid/content/Intent;

    .line 48
    .line 49
    .line 50
    :cond_0
    invoke-static {p0, p2, v1, v2}, Landroid/app/PendingIntent;->getActivity(Landroid/content/Context;ILandroid/content/Intent;I)Landroid/app/PendingIntent;

    .line 51
    .line 52
    .line 53
    move-result-object p0

    .line 54
    return-object p0

    .line 55
    :cond_1
    return-object v0

    .line 56
    :cond_2
    new-instance v1, Landroid/content/Intent;

    .line 57
    .line 58
    const-class v3, Lcom/dsh/mobile/TaskKeepAliveService;

    .line 59
    .line 60
    invoke-direct {v1, p0, v3}, Landroid/content/Intent;-><init>(Landroid/content/Context;Ljava/lang/Class;)V

    .line 61
    .line 62
    .line 63
    invoke-virtual {v1, p1}, Landroid/content/Intent;->setAction(Ljava/lang/String;)Landroid/content/Intent;

    .line 64
    .line 65
    .line 66
    move-result-object p1

    .line 67
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 68
    .line 69
    .line 70
    invoke-static {p0, p2, p1, v2}, Landroid/app/PendingIntent;->getService(Landroid/content/Context;ILandroid/content/Intent;I)Landroid/app/PendingIntent;

    .line 71
    .line 72
    .line 73
    move-result-object p0
    :try_end_0
    .catchall {:try_start_0 .. :try_end_0} :catchall_0

    .line 74
    return-object p0

    .line 75
    :catchall_0
    return-object v0
.end method

.method private final answerPendingInteraction(Landroid/content/Intent;)V
    .locals 17

    .line 1
    move-object/from16 v2, p0

    .line 2
    .line 3
    move-object/from16 v0, p1

    .line 4
    .line 5
    if-eqz v0, :cond_16

    .line 6
    .line 7
    const-string v1, "com.dsh.mobile.extra.NOTIFY_KIND"

    .line 8
    .line 9
    invoke-virtual {v0, v1}, Landroid/content/Intent;->getStringExtra(Ljava/lang/String;)Ljava/lang/String;

    .line 10
    .line 11
    .line 12
    move-result-object v1

    .line 13
    const-string v3, ""

    .line 14
    .line 15
    if-nez v1, :cond_0

    .line 16
    .line 17
    move-object v1, v3

    .line 18
    :cond_0
    const-string v4, "com.dsh.mobile.extra.NOTIFY_SCOPE"

    .line 19
    .line 20
    invoke-virtual {v0, v4}, Landroid/content/Intent;->getStringExtra(Ljava/lang/String;)Ljava/lang/String;

    .line 21
    .line 22
    .line 23
    move-result-object v4

    .line 24
    if-nez v4, :cond_1

    .line 25
    .line 26
    move-object v5, v3

    .line 27
    goto :goto_0

    .line 28
    :cond_1
    move-object v5, v4

    .line 29
    :goto_0
    const-string v4, "com.dsh.mobile.extra.NOTIFY_SESSION_ID"

    .line 30
    .line 31
    invoke-virtual {v0, v4}, Landroid/content/Intent;->getStringExtra(Ljava/lang/String;)Ljava/lang/String;

    .line 32
    .line 33
    .line 34
    move-result-object v4

    .line 35
    if-nez v4, :cond_2

    .line 36
    .line 37
    move-object v6, v3

    .line 38
    goto :goto_1

    .line 39
    :cond_2
    move-object v6, v4

    .line 40
    :goto_1
    const-string v4, "com.dsh.mobile.extra.NOTIFY_RPC_ID"

    .line 41
    .line 42
    invoke-virtual {v0, v4}, Landroid/content/Intent;->getStringExtra(Ljava/lang/String;)Ljava/lang/String;

    .line 43
    .line 44
    .line 45
    move-result-object v4

    .line 46
    if-nez v4, :cond_3

    .line 47
    .line 48
    move-object v4, v3

    .line 49
    :cond_3
    invoke-static {v6}, Lrq2;->x(Ljava/lang/CharSequence;)Z

    .line 50
    .line 51
    .line 52
    move-result v7

    .line 53
    if-nez v7, :cond_16

    .line 54
    .line 55
    invoke-static {v4}, Lrq2;->x(Ljava/lang/CharSequence;)Z

    .line 56
    .line 57
    .line 58
    move-result v7

    .line 59
    if-nez v7, :cond_16

    .line 60
    .line 61
    iget-object v7, v2, Lcom/dsh/mobile/TaskKeepAliveService;->configs:Ljava/util/List;

    .line 62
    .line 63
    invoke-interface {v7}, Ljava/lang/Iterable;->iterator()Ljava/util/Iterator;

    .line 64
    .line 65
    .line 66
    move-result-object v7

    .line 67
    :cond_4
    invoke-interface {v7}, Ljava/util/Iterator;->hasNext()Z

    .line 68
    .line 69
    .line 70
    move-result v8

    .line 71
    if-eqz v8, :cond_5

    .line 72
    .line 73
    invoke-interface {v7}, Ljava/util/Iterator;->next()Ljava/lang/Object;

    .line 74
    .line 75
    .line 76
    move-result-object v8

    .line 77
    move-object v10, v8

    .line 78
    check-cast v10, Lcom/dsh/mobile/TaskKeepAliveService$TargetConfig;

    .line 79
    .line 80
    new-instance v11, Ljava/lang/StringBuilder;

    .line 81
    .line 82
    invoke-direct {v11, v5}, Ljava/lang/StringBuilder;-><init>(Ljava/lang/String;)V

    .line 83
    .line 84
    .line 85
    const-string v12, ":"

    .line 86
    .line 87
    invoke-virtual {v11, v12}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 88
    .line 89
    .line 90
    invoke-virtual {v11, v6}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 91
    .line 92
    .line 93
    invoke-virtual {v11}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    .line 94
    .line 95
    .line 96
    move-result-object v11

    .line 97
    invoke-virtual {v10, v11}, Lcom/dsh/mobile/TaskKeepAliveService$TargetConfig;->owns(Ljava/lang/String;)Z

    .line 98
    .line 99
    .line 100
    move-result v10

    .line 101
    if-eqz v10, :cond_4

    .line 102
    .line 103
    goto :goto_2

    .line 104
    :cond_5
    const/4 v8, 0x0

    .line 105
    :goto_2
    check-cast v8, Lcom/dsh/mobile/TaskKeepAliveService$TargetConfig;

    .line 106
    .line 107
    if-nez v8, :cond_8

    .line 108
    .line 109
    iget-object v7, v2, Lcom/dsh/mobile/TaskKeepAliveService;->configs:Ljava/util/List;

    .line 110
    .line 111
    invoke-interface {v7}, Ljava/lang/Iterable;->iterator()Ljava/util/Iterator;

    .line 112
    .line 113
    .line 114
    move-result-object v7

    .line 115
    :cond_6
    invoke-interface {v7}, Ljava/util/Iterator;->hasNext()Z

    .line 116
    .line 117
    .line 118
    move-result v8

    .line 119
    if-eqz v8, :cond_7

    .line 120
    .line 121
    invoke-interface {v7}, Ljava/util/Iterator;->next()Ljava/lang/Object;

    .line 122
    .line 123
    .line 124
    move-result-object v8

    .line 125
    move-object v10, v8

    .line 126
    check-cast v10, Lcom/dsh/mobile/TaskKeepAliveService$TargetConfig;

    .line 127
    .line 128
    invoke-virtual {v10}, Lcom/dsh/mobile/TaskKeepAliveService$TargetConfig;->getScope()Ljava/lang/String;

    .line 129
    .line 130
    .line 131
    move-result-object v10

    .line 132
    invoke-static {v10, v5}, Lag1;->b(Ljava/lang/Object;Ljava/lang/Object;)Z

    .line 133
    .line 134
    .line 135
    move-result v10

    .line 136
    if-eqz v10, :cond_6

    .line 137
    .line 138
    goto :goto_3

    .line 139
    :cond_7
    const/4 v8, 0x0

    .line 140
    :goto_3
    check-cast v8, Lcom/dsh/mobile/TaskKeepAliveService$TargetConfig;

    .line 141
    .line 142
    :cond_8
    const-string v7, " \u4f1a\u8bdd="

    .line 143
    .line 144
    const/16 v10, 0x8

    .line 145
    .line 146
    if-nez v8, :cond_9

    .line 147
    .line 148
    invoke-static {v10, v6}, Lrq2;->Q(ILjava/lang/String;)Ljava/lang/String;

    .line 149
    .line 150
    .line 151
    move-result-object v0

    .line 152
    new-instance v1, Ljava/lang/StringBuilder;

    .line 153
    .line 154
    const-string v2, "\u901a\u77e5\u52a8\u4f5c\uff1a\u627e\u4e0d\u5230\u76ee\u6807 scope="

    .line 155
    .line 156
    invoke-direct {v1, v2}, Ljava/lang/StringBuilder;-><init>(Ljava/lang/String;)V

    .line 157
    .line 158
    .line 159
    invoke-virtual {v1, v5}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 160
    .line 161
    .line 162
    invoke-virtual {v1, v7}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 163
    .line 164
    .line 165
    invoke-virtual {v1, v0}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 166
    .line 167
    .line 168
    invoke-virtual {v1}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    .line 169
    .line 170
    .line 171
    move-result-object v0

    .line 172
    invoke-static {v0}, Lcom/dsh/mobile/TaskKeepAliveServiceKt;->access$notifyDebugNote(Ljava/lang/String;)V

    .line 173
    .line 174
    .line 175
    return-void

    .line 176
    :cond_9
    const-string v11, "approval"

    .line 177
    .line 178
    invoke-virtual {v1, v11}, Ljava/lang/Object;->equals(Ljava/lang/Object;)Z

    .line 179
    .line 180
    .line 181
    move-result v12

    .line 182
    if-eqz v12, :cond_a

    .line 183
    .line 184
    sget-object v12, Lcom/dsh/mobile/TaskKeepAliveService;->Companion:Lcom/dsh/mobile/TaskKeepAliveService$Companion;

    .line 185
    .line 186
    invoke-static {v12, v2}, Lcom/dsh/mobile/TaskKeepAliveService$Companion;->access$isKeyguardLocked(Lcom/dsh/mobile/TaskKeepAliveService$Companion;Landroid/content/Context;)Z

    .line 187
    .line 188
    .line 189
    move-result v13

    .line 190
    if-eqz v13, :cond_a

    .line 191
    .line 192
    invoke-virtual {v12, v2}, Lcom/dsh/mobile/TaskKeepAliveService$Companion;->l10n$com_dsh_mobile_app_directRelease(Landroid/content/Context;)Landroid/content/Context;

    .line 193
    .line 194
    .line 195
    move-result-object v0

    .line 196
    sget v1, Lcom/dsh/mobile/R$string;->notify_answer_locked:I

    .line 197
    .line 198
    invoke-virtual {v0, v1}, Landroid/content/Context;->getString(I)Ljava/lang/String;

    .line 199
    .line 200
    .line 201
    move-result-object v0

    .line 202
    invoke-virtual {v0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 203
    .line 204
    .line 205
    invoke-direct {v2, v5, v6, v0}, Lcom/dsh/mobile/TaskKeepAliveService;->notifyAnswerProblem(Ljava/lang/String;Ljava/lang/String;Ljava/lang/String;)V

    .line 206
    .line 207
    .line 208
    return-void

    .line 209
    :cond_a
    invoke-virtual {v1, v11}, Ljava/lang/Object;->equals(Ljava/lang/Object;)Z

    .line 210
    .line 211
    .line 212
    move-result v12

    .line 213
    const-string v13, "sessionId"

    .line 214
    .line 215
    const-string v14, "rpcId"

    .line 216
    .line 217
    if-eqz v12, :cond_f

    .line 218
    .line 219
    const-string v12, "com.dsh.mobile.extra.NOTIFY_APPROVAL_ID"

    .line 220
    .line 221
    invoke-virtual {v0, v12}, Landroid/content/Intent;->getStringExtra(Ljava/lang/String;)Ljava/lang/String;

    .line 222
    .line 223
    .line 224
    move-result-object v12

    .line 225
    if-eqz v12, :cond_b

    .line 226
    .line 227
    move-object v3, v12

    .line 228
    :cond_b
    invoke-static {v3}, Lrq2;->x(Ljava/lang/CharSequence;)Z

    .line 229
    .line 230
    .line 231
    move-result v12

    .line 232
    if-nez v12, :cond_16

    .line 233
    .line 234
    const-string v12, "com.dsh.mobile.extra.NOTIFY_OUTCOME"

    .line 235
    .line 236
    invoke-virtual {v0, v12}, Landroid/content/Intent;->getStringExtra(Ljava/lang/String;)Ljava/lang/String;

    .line 237
    .line 238
    .line 239
    move-result-object v0

    .line 240
    if-eqz v0, :cond_d

    .line 241
    .line 242
    invoke-static {v0}, Lrq2;->x(Ljava/lang/CharSequence;)Z

    .line 243
    .line 244
    .line 245
    move-result v12

    .line 246
    if-nez v12, :cond_c

    .line 247
    .line 248
    move-object v9, v0

    .line 249
    goto :goto_4

    .line 250
    :cond_c
    const/4 v9, 0x0

    .line 251
    :goto_4
    if-nez v9, :cond_e

    .line 252
    .line 253
    :cond_d
    const-string v9, "rejected"

    .line 254
    .line 255
    :cond_e
    new-instance v0, Lorg/json/JSONObject;

    .line 256
    .line 257
    invoke-direct {v0}, Lorg/json/JSONObject;-><init>()V

    .line 258
    .line 259
    .line 260
    invoke-virtual {v0, v14, v4}, Lorg/json/JSONObject;->put(Ljava/lang/String;Ljava/lang/Object;)Lorg/json/JSONObject;

    .line 261
    .line 262
    .line 263
    move-result-object v0

    .line 264
    invoke-virtual {v0, v13, v6}, Lorg/json/JSONObject;->put(Ljava/lang/String;Ljava/lang/Object;)Lorg/json/JSONObject;

    .line 265
    .line 266
    .line 267
    move-result-object v0

    .line 268
    const-string v4, "approvalId"

    .line 269
    .line 270
    invoke-virtual {v0, v4, v3}, Lorg/json/JSONObject;->put(Ljava/lang/String;Ljava/lang/Object;)Lorg/json/JSONObject;

    .line 271
    .line 272
    .line 273
    move-result-object v0

    .line 274
    const-string v3, "outcome"

    .line 275
    .line 276
    invoke-virtual {v0, v3, v9}, Lorg/json/JSONObject;->put(Ljava/lang/String;Ljava/lang/Object;)Lorg/json/JSONObject;

    .line 277
    .line 278
    .line 279
    move-result-object v0

    .line 280
    goto/16 :goto_8

    .line 281
    .line 282
    :cond_f
    const-string v12, "com.dsh.mobile.extra.NOTIFY_QUESTION_ID"

    .line 283
    .line 284
    invoke-virtual {v0, v12}, Landroid/content/Intent;->getStringExtra(Ljava/lang/String;)Ljava/lang/String;

    .line 285
    .line 286
    .line 287
    move-result-object v12

    .line 288
    if-nez v12, :cond_10

    .line 289
    .line 290
    move-object v12, v3

    .line 291
    :cond_10
    invoke-static {v12}, Lrq2;->x(Ljava/lang/CharSequence;)Z

    .line 292
    .line 293
    .line 294
    move-result v15

    .line 295
    if-nez v15, :cond_16

    .line 296
    .line 297
    const-string v15, "com.dsh.mobile.extra.NOTIFY_CUSTOM"

    .line 298
    .line 299
    const/4 v9, 0x0

    .line 300
    invoke-virtual {v0, v15, v9}, Landroid/content/Intent;->getBooleanExtra(Ljava/lang/String;Z)Z

    .line 301
    .line 302
    .line 303
    move-result v9

    .line 304
    invoke-static {v0}, Landroid/app/RemoteInput;->getResultsFromIntent(Landroid/content/Intent;)Landroid/os/Bundle;

    .line 305
    .line 306
    .line 307
    move-result-object v15

    .line 308
    if-eqz v15, :cond_11

    .line 309
    .line 310
    const-string v10, "com.dsh.mobile.extra.NOTIFY_REPLY_TEXT"

    .line 311
    .line 312
    invoke-virtual {v15, v10}, Landroid/os/Bundle;->getCharSequence(Ljava/lang/String;)Ljava/lang/CharSequence;

    .line 313
    .line 314
    .line 315
    move-result-object v10

    .line 316
    if-eqz v10, :cond_11

    .line 317
    .line 318
    invoke-virtual {v10}, Ljava/lang/Object;->toString()Ljava/lang/String;

    .line 319
    .line 320
    .line 321
    move-result-object v10

    .line 322
    if-eqz v10, :cond_11

    .line 323
    .line 324
    invoke-static {v10}, Lrq2;->R(Ljava/lang/CharSequence;)Ljava/lang/CharSequence;

    .line 325
    .line 326
    .line 327
    move-result-object v10

    .line 328
    invoke-virtual {v10}, Ljava/lang/Object;->toString()Ljava/lang/String;

    .line 329
    .line 330
    .line 331
    move-result-object v10

    .line 332
    move-object/from16 v16, v10

    .line 333
    .line 334
    goto :goto_5

    .line 335
    :cond_11
    const/16 v16, 0x0

    .line 336
    .line 337
    :goto_5
    if-nez v16, :cond_12

    .line 338
    .line 339
    move-object v10, v3

    .line 340
    goto :goto_6

    .line 341
    :cond_12
    move-object/from16 v10, v16

    .line 342
    .line 343
    :goto_6
    new-instance v15, Lorg/json/JSONObject;

    .line 344
    .line 345
    invoke-direct {v15}, Lorg/json/JSONObject;-><init>()V

    .line 346
    .line 347
    .line 348
    move-object/from16 v16, v3

    .line 349
    .line 350
    const-string v3, "id"

    .line 351
    .line 352
    invoke-virtual {v15, v3, v12}, Lorg/json/JSONObject;->put(Ljava/lang/String;Ljava/lang/Object;)Lorg/json/JSONObject;

    .line 353
    .line 354
    .line 355
    move-result-object v3

    .line 356
    const-string v12, "selected"

    .line 357
    .line 358
    if-eqz v9, :cond_13

    .line 359
    .line 360
    invoke-virtual {v10}, Ljava/lang/String;->length()I

    .line 361
    .line 362
    .line 363
    move-result v0

    .line 364
    if-eqz v0, :cond_16

    .line 365
    .line 366
    new-instance v0, Lorg/json/JSONArray;

    .line 367
    .line 368
    invoke-direct {v0}, Lorg/json/JSONArray;-><init>()V

    .line 369
    .line 370
    .line 371
    invoke-virtual {v3, v12, v0}, Lorg/json/JSONObject;->put(Ljava/lang/String;Ljava/lang/Object;)Lorg/json/JSONObject;

    .line 372
    .line 373
    .line 374
    const-string v0, "custom"

    .line 375
    .line 376
    invoke-virtual {v3, v0, v10}, Lorg/json/JSONObject;->put(Ljava/lang/String;Ljava/lang/Object;)Lorg/json/JSONObject;

    .line 377
    .line 378
    .line 379
    goto :goto_7

    .line 380
    :cond_13
    const-string v9, "com.dsh.mobile.extra.NOTIFY_SELECTED"

    .line 381
    .line 382
    invoke-virtual {v0, v9}, Landroid/content/Intent;->getStringExtra(Ljava/lang/String;)Ljava/lang/String;

    .line 383
    .line 384
    .line 385
    move-result-object v0

    .line 386
    if-nez v0, :cond_14

    .line 387
    .line 388
    move-object/from16 v0, v16

    .line 389
    .line 390
    :cond_14
    invoke-static {v0}, Lrq2;->x(Ljava/lang/CharSequence;)Z

    .line 391
    .line 392
    .line 393
    move-result v9

    .line 394
    if-nez v9, :cond_16

    .line 395
    .line 396
    new-instance v9, Lorg/json/JSONArray;

    .line 397
    .line 398
    invoke-direct {v9}, Lorg/json/JSONArray;-><init>()V

    .line 399
    .line 400
    .line 401
    invoke-virtual {v9, v0}, Lorg/json/JSONArray;->put(Ljava/lang/Object;)Lorg/json/JSONArray;

    .line 402
    .line 403
    .line 404
    move-result-object v0

    .line 405
    invoke-virtual {v3, v12, v0}, Lorg/json/JSONObject;->put(Ljava/lang/String;Ljava/lang/Object;)Lorg/json/JSONObject;

    .line 406
    .line 407
    .line 408
    :goto_7
    new-instance v0, Lorg/json/JSONObject;

    .line 409
    .line 410
    invoke-direct {v0}, Lorg/json/JSONObject;-><init>()V

    .line 411
    .line 412
    .line 413
    invoke-virtual {v0, v14, v4}, Lorg/json/JSONObject;->put(Ljava/lang/String;Ljava/lang/Object;)Lorg/json/JSONObject;

    .line 414
    .line 415
    .line 416
    move-result-object v0

    .line 417
    invoke-virtual {v0, v13, v6}, Lorg/json/JSONObject;->put(Ljava/lang/String;Ljava/lang/Object;)Lorg/json/JSONObject;

    .line 418
    .line 419
    .line 420
    move-result-object v0

    .line 421
    new-instance v4, Lorg/json/JSONObject;

    .line 422
    .line 423
    invoke-direct {v4}, Lorg/json/JSONObject;-><init>()V

    .line 424
    .line 425
    .line 426
    new-instance v9, Lorg/json/JSONArray;

    .line 427
    .line 428
    invoke-direct {v9}, Lorg/json/JSONArray;-><init>()V

    .line 429
    .line 430
    .line 431
    invoke-virtual {v9, v3}, Lorg/json/JSONArray;->put(Ljava/lang/Object;)Lorg/json/JSONArray;

    .line 432
    .line 433
    .line 434
    move-result-object v3

    .line 435
    const-string v9, "answers"

    .line 436
    .line 437
    invoke-virtual {v4, v9, v3}, Lorg/json/JSONObject;->put(Ljava/lang/String;Ljava/lang/Object;)Lorg/json/JSONObject;

    .line 438
    .line 439
    .line 440
    move-result-object v3

    .line 441
    const-string v4, "answer"

    .line 442
    .line 443
    invoke-virtual {v0, v4, v3}, Lorg/json/JSONObject;->put(Ljava/lang/String;Ljava/lang/Object;)Lorg/json/JSONObject;

    .line 444
    .line 445
    .line 446
    move-result-object v0

    .line 447
    :goto_8
    invoke-virtual {v1, v11}, Ljava/lang/Object;->equals(Ljava/lang/Object;)Z

    .line 448
    .line 449
    .line 450
    move-result v3

    .line 451
    if-eqz v3, :cond_15

    .line 452
    .line 453
    const-string v3, "/api/mobile/v1/approval/respond"

    .line 454
    .line 455
    goto :goto_9

    .line 456
    :cond_15
    const-string v3, "/api/mobile/v1/question/respond"

    .line 457
    .line 458
    :goto_9
    invoke-virtual {v0}, Lorg/json/JSONObject;->toString()Ljava/lang/String;

    .line 459
    .line 460
    .line 461
    move-result-object v0

    .line 462
    invoke-virtual {v0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 463
    .line 464
    .line 465
    sget-object v4, Lr00;->a:Ljava/nio/charset/Charset;

    .line 466
    .line 467
    invoke-virtual {v0, v4}, Ljava/lang/String;->getBytes(Ljava/nio/charset/Charset;)[B

    .line 468
    .line 469
    .line 470
    move-result-object v4

    .line 471
    invoke-virtual {v4}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 472
    .line 473
    .line 474
    const/16 v0, 0x8

    .line 475
    .line 476
    invoke-static {v0, v6}, Lrq2;->Q(ILjava/lang/String;)Ljava/lang/String;

    .line 477
    .line 478
    .line 479
    move-result-object v0

    .line 480
    new-instance v9, Ljava/lang/StringBuilder;

    .line 481
    .line 482
    const-string v10, "\u901a\u77e5\u4f5c\u7b54 \u7c7b\u578b="

    .line 483
    .line 484
    invoke-direct {v9, v10}, Ljava/lang/StringBuilder;-><init>(Ljava/lang/String;)V

    .line 485
    .line 486
    .line 487
    invoke-virtual {v9, v1}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 488
    .line 489
    .line 490
    invoke-virtual {v9, v7}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 491
    .line 492
    .line 493
    invoke-virtual {v9, v0}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 494
    .line 495
    .line 496
    invoke-virtual {v9}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    .line 497
    .line 498
    .line 499
    move-result-object v0

    .line 500
    invoke-static {v0}, Lcom/dsh/mobile/TaskKeepAliveServiceKt;->access$notifyDebugNote(Ljava/lang/String;)V

    .line 501
    .line 502
    .line 503
    iget-object v7, v2, Lcom/dsh/mobile/TaskKeepAliveService;->executor:Ljava/util/concurrent/ExecutorService;

    .line 504
    .line 505
    new-instance v0, Lx00;

    .line 506
    .line 507
    move-object v1, v8

    .line 508
    invoke-direct/range {v0 .. v6}, Lx00;-><init>(Lcom/dsh/mobile/TaskKeepAliveService$TargetConfig;Lcom/dsh/mobile/TaskKeepAliveService;Ljava/lang/String;[BLjava/lang/String;Ljava/lang/String;)V

    .line 509
    .line 510
    .line 511
    invoke-interface {v7, v0}, Ljava/util/concurrent/Executor;->execute(Ljava/lang/Runnable;)V

    .line 512
    .line 513
    .line 514
    :cond_16
    return-void
.end method

.method private static final answerPendingInteraction$lambda$3(Lcom/dsh/mobile/TaskKeepAliveService$TargetConfig;Lcom/dsh/mobile/TaskKeepAliveService;Ljava/lang/String;[BLjava/lang/String;Ljava/lang/String;)V
    .locals 17

    .line 1
    move-object/from16 v9, p4

    .line 2
    .line 3
    move-object/from16 v10, p5

    .line 4
    .line 5
    const/4 v11, 0x0

    .line 6
    move v12, v11

    .line 7
    move v13, v12

    .line 8
    :goto_0
    const/4 v0, 0x2

    .line 9
    const-string v14, "DSH-TaskMonitor"

    .line 10
    .line 11
    if-ge v12, v0, :cond_5

    .line 12
    .line 13
    invoke-virtual/range {p0 .. p0}, Lcom/dsh/mobile/TaskKeepAliveService$TargetConfig;->getBaseUrls()Ljava/util/List;

    .line 14
    .line 15
    .line 16
    move-result-object v0

    .line 17
    invoke-interface {v0}, Ljava/util/List;->iterator()Ljava/util/Iterator;

    .line 18
    .line 19
    .line 20
    move-result-object v15

    .line 21
    :catch_0
    :cond_0
    :goto_1
    invoke-interface {v15}, Ljava/util/Iterator;->hasNext()Z

    .line 22
    .line 23
    .line 24
    move-result v0

    .line 25
    if-eqz v0, :cond_4

    .line 26
    .line 27
    invoke-interface {v15}, Ljava/util/Iterator;->next()Ljava/lang/Object;

    .line 28
    .line 29
    .line 30
    move-result-object v0

    .line 31
    check-cast v0, Ljava/lang/String;

    .line 32
    .line 33
    const/4 v1, 0x1

    .line 34
    const/16 v16, 0x0

    .line 35
    .line 36
    :try_start_0
    new-array v2, v1, [C

    .line 37
    .line 38
    const/16 v3, 0x2f

    .line 39
    .line 40
    aput-char v3, v2, v11

    .line 41
    .line 42
    invoke-static {v0, v2}, Lrq2;->T(Ljava/lang/String;[C)Ljava/lang/String;

    .line 43
    .line 44
    .line 45
    move-result-object v0

    .line 46
    new-instance v2, Ljava/lang/StringBuilder;

    .line 47
    .line 48
    invoke-direct {v2}, Ljava/lang/StringBuilder;-><init>()V

    .line 49
    .line 50
    .line 51
    invoke-virtual {v2, v0}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 52
    .line 53
    .line 54
    move-object/from16 v3, p2

    .line 55
    .line 56
    invoke-virtual {v2, v3}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 57
    .line 58
    .line 59
    invoke-virtual {v2}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    .line 60
    .line 61
    .line 62
    move-result-object v2

    .line 63
    const/16 v7, 0x18

    .line 64
    .line 65
    const/4 v8, 0x0

    .line 66
    const/4 v5, 0x0

    .line 67
    const/4 v6, 0x0

    .line 68
    move-object/from16 v3, p0

    .line 69
    .line 70
    move-object/from16 v4, p3

    .line 71
    .line 72
    move v0, v1

    .line 73
    move-object/from16 v1, p1

    .line 74
    .line 75
    invoke-static/range {v1 .. v8}, Lcom/dsh/mobile/TaskKeepAliveService;->postJson$default(Lcom/dsh/mobile/TaskKeepAliveService;Ljava/lang/String;Lcom/dsh/mobile/TaskKeepAliveService$TargetConfig;[BILkotlin/jvm/functions/Function1;ILjava/lang/Object;)Li12;

    .line 76
    .line 77
    .line 78
    move-result-object v2

    .line 79
    iget-object v3, v2, Li12;->W:Ljava/lang/Object;

    .line 80
    .line 81
    check-cast v3, Ljava/net/HttpURLConnection;

    .line 82
    .line 83
    iget-object v2, v2, Li12;->X:Ljava/lang/Object;

    .line 84
    .line 85
    check-cast v2, Lcom/dsh/mobile/TaskKeepAliveService$RequestSeal;
    :try_end_0
    .catch Ljava/lang/Exception; {:try_start_0 .. :try_end_0} :catch_3
    .catchall {:try_start_0 .. :try_end_0} :catchall_2

    .line 86
    .line 87
    :try_start_1
    invoke-virtual {v3}, Ljava/net/HttpURLConnection;->getResponseCode()I

    .line 88
    .line 89
    .line 90
    move-result v4
    :try_end_1
    .catch Ljava/lang/Exception; {:try_start_1 .. :try_end_1} :catch_2
    .catchall {:try_start_1 .. :try_end_1} :catchall_1

    .line 91
    const/16 v5, 0xc8

    .line 92
    .line 93
    if-gt v5, v4, :cond_1

    .line 94
    .line 95
    const/16 v5, 0x12c

    .line 96
    .line 97
    if-ge v4, v5, :cond_1

    .line 98
    .line 99
    :try_start_2
    const-string v4, "POST"

    .line 100
    .line 101
    invoke-direct {v1, v3, v2, v4}, Lcom/dsh/mobile/TaskKeepAliveService;->readJson(Ljava/net/HttpURLConnection;Lcom/dsh/mobile/TaskKeepAliveService$RequestSeal;Ljava/lang/String;)Lorg/json/JSONObject;
    :try_end_2
    .catchall {:try_start_2 .. :try_end_2} :catchall_0

    .line 102
    .line 103
    .line 104
    goto :goto_2

    .line 105
    :cond_1
    const/16 v2, 0x199

    .line 106
    .line 107
    if-ne v4, v2, :cond_2

    .line 108
    .line 109
    :catchall_0
    :goto_2
    :try_start_3
    invoke-virtual {v3}, Ljava/net/HttpURLConnection;->disconnect()V
    :try_end_3
    .catch Ljava/lang/Exception; {:try_start_3 .. :try_end_3} :catch_1

    .line 110
    .line 111
    .line 112
    :catch_1
    move v13, v0

    .line 113
    goto :goto_5

    .line 114
    :cond_2
    :try_start_4
    invoke-virtual {v3}, Ljava/net/HttpURLConnection;->disconnect()V
    :try_end_4
    .catch Ljava/lang/Exception; {:try_start_4 .. :try_end_4} :catch_0

    .line 115
    .line 116
    .line 117
    goto :goto_1

    .line 118
    :catchall_1
    move-exception v0

    .line 119
    move-object/from16 v16, v3

    .line 120
    .line 121
    goto :goto_4

    .line 122
    :catch_2
    move-exception v0

    .line 123
    move-object/from16 v16, v3

    .line 124
    .line 125
    goto :goto_3

    .line 126
    :catch_3
    move-exception v0

    .line 127
    :goto_3
    :try_start_5
    invoke-virtual {v0}, Ljava/lang/Throwable;->getMessage()Ljava/lang/String;

    .line 128
    .line 129
    .line 130
    move-result-object v0

    .line 131
    new-instance v2, Ljava/lang/StringBuilder;

    .line 132
    .line 133
    invoke-direct {v2}, Ljava/lang/StringBuilder;-><init>()V

    .line 134
    .line 135
    .line 136
    const-string v3, "answer post failed: "

    .line 137
    .line 138
    invoke-virtual {v2, v3}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 139
    .line 140
    .line 141
    invoke-virtual {v2, v0}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 142
    .line 143
    .line 144
    invoke-virtual {v2}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    .line 145
    .line 146
    .line 147
    move-result-object v0

    .line 148
    invoke-static {v14, v0}, Landroid/util/Log;->w(Ljava/lang/String;Ljava/lang/String;)I
    :try_end_5
    .catchall {:try_start_5 .. :try_end_5} :catchall_2

    .line 149
    .line 150
    .line 151
    if-eqz v16, :cond_0

    .line 152
    .line 153
    :try_start_6
    invoke-virtual/range {v16 .. v16}, Ljava/net/HttpURLConnection;->disconnect()V
    :try_end_6
    .catch Ljava/lang/Exception; {:try_start_6 .. :try_end_6} :catch_0

    .line 154
    .line 155
    .line 156
    goto/16 :goto_1

    .line 157
    .line 158
    :catchall_2
    move-exception v0

    .line 159
    :goto_4
    if-eqz v16, :cond_3

    .line 160
    .line 161
    :try_start_7
    invoke-virtual/range {v16 .. v16}, Ljava/net/HttpURLConnection;->disconnect()V
    :try_end_7
    .catch Ljava/lang/Exception; {:try_start_7 .. :try_end_7} :catch_4

    .line 162
    .line 163
    .line 164
    :catch_4
    :cond_3
    throw v0

    .line 165
    :cond_4
    move-object/from16 v1, p1

    .line 166
    .line 167
    :goto_5
    if-nez v13, :cond_6

    .line 168
    .line 169
    add-int/lit8 v12, v12, 0x1

    .line 170
    .line 171
    goto/16 :goto_0

    .line 172
    .line 173
    :cond_5
    move-object/from16 v1, p1

    .line 174
    .line 175
    :cond_6
    if-eqz v13, :cond_7

    .line 176
    .line 177
    :try_start_8
    const-string v0, "notification"

    .line 178
    .line 179
    invoke-virtual {v1, v0}, Landroid/content/Context;->getSystemService(Ljava/lang/String;)Ljava/lang/Object;

    .line 180
    .line 181
    .line 182
    move-result-object v0

    .line 183
    invoke-virtual {v0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 184
    .line 185
    .line 186
    check-cast v0, Landroid/app/NotificationManager;

    .line 187
    .line 188
    sget-object v2, Lcom/dsh/mobile/TaskKeepAliveService;->Companion:Lcom/dsh/mobile/TaskKeepAliveService$Companion;

    .line 189
    .line 190
    new-instance v3, Ljava/lang/StringBuilder;

    .line 191
    .line 192
    invoke-direct {v3}, Ljava/lang/StringBuilder;-><init>()V

    .line 193
    .line 194
    .line 195
    invoke-virtual {v3, v9}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 196
    .line 197
    .line 198
    const-string v4, ":"

    .line 199
    .line 200
    invoke-virtual {v3, v4}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 201
    .line 202
    .line 203
    invoke-virtual {v3, v10}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 204
    .line 205
    .line 206
    const-string v4, ":pending"

    .line 207
    .line 208
    invoke-virtual {v3, v4}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 209
    .line 210
    .line 211
    invoke-virtual {v3}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    .line 212
    .line 213
    .line 214
    move-result-object v3

    .line 215
    invoke-static {v2, v3}, Lcom/dsh/mobile/TaskKeepAliveService$Companion;->access$notificationSlot(Lcom/dsh/mobile/TaskKeepAliveService$Companion;Ljava/lang/String;)I

    .line 216
    .line 217
    .line 218
    move-result v3

    .line 219
    invoke-virtual {v0, v3}, Landroid/app/NotificationManager;->cancel(I)V

    .line 220
    .line 221
    .line 222
    invoke-static {v2, v1, v0, v9}, Lcom/dsh/mobile/TaskKeepAliveService$Companion;->access$postGroupSummary(Lcom/dsh/mobile/TaskKeepAliveService$Companion;Landroid/content/Context;Landroid/app/NotificationManager;Ljava/lang/String;)V
    :try_end_8
    .catchall {:try_start_8 .. :try_end_8} :catchall_3

    .line 223
    .line 224
    .line 225
    goto :goto_6

    .line 226
    :catchall_3
    move-exception v0

    .line 227
    invoke-virtual {v0}, Ljava/lang/Throwable;->getMessage()Ljava/lang/String;

    .line 228
    .line 229
    .line 230
    move-result-object v0

    .line 231
    const-string v2, "answer cancel failed: "

    .line 232
    .line 233
    invoke-static {v2, v0, v14}, Lc70;->u(Ljava/lang/String;Ljava/lang/String;Ljava/lang/String;)V

    .line 234
    .line 235
    .line 236
    :goto_6
    invoke-direct {v1, v9, v10}, Lcom/dsh/mobile/TaskKeepAliveService;->forgetPending(Ljava/lang/String;Ljava/lang/String;)V

    .line 237
    .line 238
    .line 239
    goto :goto_7

    .line 240
    :cond_7
    sget-object v0, Lcom/dsh/mobile/TaskKeepAliveService;->Companion:Lcom/dsh/mobile/TaskKeepAliveService$Companion;

    .line 241
    .line 242
    invoke-virtual {v0, v1}, Lcom/dsh/mobile/TaskKeepAliveService$Companion;->l10n$com_dsh_mobile_app_directRelease(Landroid/content/Context;)Landroid/content/Context;

    .line 243
    .line 244
    .line 245
    move-result-object v0

    .line 246
    sget v2, Lcom/dsh/mobile/R$string;->notify_answer_not_sent:I

    .line 247
    .line 248
    invoke-virtual {v0, v2}, Landroid/content/Context;->getString(I)Ljava/lang/String;

    .line 249
    .line 250
    .line 251
    move-result-object v0

    .line 252
    invoke-virtual {v0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 253
    .line 254
    .line 255
    invoke-direct {v1, v9, v10, v0}, Lcom/dsh/mobile/TaskKeepAliveService;->notifyAnswerProblem(Ljava/lang/String;Ljava/lang/String;Ljava/lang/String;)V

    .line 256
    .line 257
    .line 258
    :goto_7
    return-void
.end method

.method private final applyForeground(Z)V
    .locals 3

    .line 1
    iget-object v0, p0, Lcom/dsh/mobile/TaskKeepAliveService;->configs:Ljava/util/List;

    .line 2
    .line 3
    invoke-interface {v0}, Ljava/util/List;->size()I

    .line 4
    .line 5
    .line 6
    move-result v0

    .line 7
    new-instance v1, Ljava/lang/StringBuilder;

    .line 8
    .line 9
    const-string v2, "\u524d\u540e\u53f0\u5207\u6362 foreground="

    .line 10
    .line 11
    invoke-direct {v1, v2}, Ljava/lang/StringBuilder;-><init>(Ljava/lang/String;)V

    .line 12
    .line 13
    .line 14
    invoke-virtual {v1, p1}, Ljava/lang/StringBuilder;->append(Z)Ljava/lang/StringBuilder;

    .line 15
    .line 16
    .line 17
    const-string v2, " configs="

    .line 18
    .line 19
    invoke-virtual {v1, v2}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 20
    .line 21
    .line 22
    invoke-virtual {v1, v0}, Ljava/lang/StringBuilder;->append(I)Ljava/lang/StringBuilder;

    .line 23
    .line 24
    .line 25
    invoke-virtual {v1}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    .line 26
    .line 27
    .line 28
    move-result-object v0

    .line 29
    invoke-static {v0}, Lcom/dsh/mobile/TaskKeepAliveServiceKt;->access$notifyDebugNote(Ljava/lang/String;)V

    .line 30
    .line 31
    .line 32
    iget-object v0, p0, Lcom/dsh/mobile/TaskKeepAliveService;->handler:Landroid/os/Handler;

    .line 33
    .line 34
    new-instance v1, Loc;

    .line 35
    .line 36
    const/16 v2, 0x8

    .line 37
    .line 38
    invoke-direct {v1, p0, p1, v2}, Loc;-><init>(Ljava/lang/Object;ZB)V

    .line 39
    .line 40
    .line 41
    invoke-virtual {v0, v1}, Landroid/os/Handler;->post(Ljava/lang/Runnable;)Z

    .line 42
    .line 43
    .line 44
    return-void
.end method

.method private static final applyForeground$lambda$0(Lcom/dsh/mobile/TaskKeepAliveService;Z)V
    .locals 10

    .line 1
    iget-object v1, p0, Lcom/dsh/mobile/TaskKeepAliveService;->configs:Ljava/util/List;

    .line 2
    .line 3
    invoke-interface {v1}, Ljava/util/List;->isEmpty()Z

    .line 4
    .line 5
    .line 6
    move-result v1

    .line 7
    const-wide/16 v6, 0x1

    .line 8
    .line 9
    const/4 v8, 0x0

    .line 10
    const/4 v9, 0x0

    .line 11
    if-eqz v1, :cond_1

    .line 12
    .line 13
    iput-boolean v9, p0, Lcom/dsh/mobile/TaskKeepAliveService;->polling:Z

    .line 14
    .line 15
    iput-boolean v9, p0, Lcom/dsh/mobile/TaskKeepAliveService;->pollInFlight:Z

    .line 16
    .line 17
    iput-boolean v9, p0, Lcom/dsh/mobile/TaskKeepAliveService;->pollAgainWhenDone:Z

    .line 18
    .line 19
    iput-object v8, p0, Lcom/dsh/mobile/TaskKeepAliveService;->scheduledPoll:Ljava/lang/Runnable;

    .line 20
    .line 21
    iget-wide v1, p0, Lcom/dsh/mobile/TaskKeepAliveService;->generation:J

    .line 22
    .line 23
    add-long/2addr v1, v6

    .line 24
    iput-wide v1, p0, Lcom/dsh/mobile/TaskKeepAliveService;->generation:J

    .line 25
    .line 26
    invoke-direct {p0}, Lcom/dsh/mobile/TaskKeepAliveService;->publishSnapshot()V

    .line 27
    .line 28
    .line 29
    iget-object v1, p0, Lcom/dsh/mobile/TaskKeepAliveService;->handler:Landroid/os/Handler;

    .line 30
    .line 31
    invoke-virtual {v1, v8}, Landroid/os/Handler;->removeCallbacksAndMessages(Ljava/lang/Object;)V

    .line 32
    .line 33
    .line 34
    if-eqz p1, :cond_0

    .line 35
    .line 36
    const/4 v4, 0x4

    .line 37
    const/4 v5, 0x0

    .line 38
    const/4 v1, 0x0

    .line 39
    const/4 v2, 0x0

    .line 40
    const/4 v3, 0x0

    .line 41
    move-object v0, p0

    .line 42
    invoke-static/range {v0 .. v5}, Lcom/dsh/mobile/TaskKeepAliveService;->updateForegroundNotification$default(Lcom/dsh/mobile/TaskKeepAliveService;IIZILjava/lang/Object;)V

    .line 43
    .line 44
    .line 45
    invoke-direct {p0, v9, v9, v8}, Lcom/dsh/mobile/TaskKeepAliveService;->writeWidgetSnapshot(IILcom/dsh/mobile/TaskKeepAliveService$ClickTarget;)V

    .line 46
    .line 47
    .line 48
    :cond_0
    return-void

    .line 49
    :cond_1
    if-eqz p1, :cond_e

    .line 50
    .line 51
    iget-object v1, p0, Lcom/dsh/mobile/TaskKeepAliveService;->states:Ljava/util/Map;

    .line 52
    .line 53
    invoke-interface {v1}, Ljava/util/Map;->values()Ljava/util/Collection;

    .line 54
    .line 55
    .line 56
    move-result-object v1

    .line 57
    if-eqz v1, :cond_2

    .line 58
    .line 59
    invoke-interface {v1}, Ljava/util/Collection;->isEmpty()Z

    .line 60
    .line 61
    .line 62
    move-result v2

    .line 63
    if-eqz v2, :cond_2

    .line 64
    .line 65
    move v1, v9

    .line 66
    goto :goto_0

    .line 67
    :cond_2
    invoke-interface {v1}, Ljava/lang/Iterable;->iterator()Ljava/util/Iterator;

    .line 68
    .line 69
    .line 70
    move-result-object v1

    .line 71
    move v2, v9

    .line 72
    :cond_3
    invoke-interface {v1}, Ljava/util/Iterator;->hasNext()Z

    .line 73
    .line 74
    .line 75
    move-result v3

    .line 76
    if-eqz v3, :cond_4

    .line 77
    .line 78
    invoke-interface {v1}, Ljava/util/Iterator;->next()Ljava/lang/Object;

    .line 79
    .line 80
    .line 81
    move-result-object v3

    .line 82
    check-cast v3, Lcom/dsh/mobile/TaskKeepAliveService$SessionState;

    .line 83
    .line 84
    invoke-virtual {v3}, Lcom/dsh/mobile/TaskKeepAliveService$SessionState;->getRunning()Z

    .line 85
    .line 86
    .line 87
    move-result v4

    .line 88
    if-eqz v4, :cond_3

    .line 89
    .line 90
    invoke-virtual {v3}, Lcom/dsh/mobile/TaskKeepAliveService$SessionState;->getPending()Ljava/lang/String;

    .line 91
    .line 92
    .line 93
    move-result-object v3

    .line 94
    if-nez v3, :cond_3

    .line 95
    .line 96
    add-int/lit8 v2, v2, 0x1

    .line 97
    .line 98
    if-gez v2, :cond_3

    .line 99
    .line 100
    invoke-static {}, Lq20;->k()V

    .line 101
    .line 102
    .line 103
    throw v8

    .line 104
    :cond_4
    move v1, v2

    .line 105
    :goto_0
    iget-object v2, p0, Lcom/dsh/mobile/TaskKeepAliveService;->states:Ljava/util/Map;

    .line 106
    .line 107
    invoke-interface {v2}, Ljava/util/Map;->values()Ljava/util/Collection;

    .line 108
    .line 109
    .line 110
    move-result-object v2

    .line 111
    if-eqz v2, :cond_5

    .line 112
    .line 113
    invoke-interface {v2}, Ljava/util/Collection;->isEmpty()Z

    .line 114
    .line 115
    .line 116
    move-result v3

    .line 117
    if-eqz v3, :cond_5

    .line 118
    .line 119
    move v2, v9

    .line 120
    goto :goto_1

    .line 121
    :cond_5
    invoke-interface {v2}, Ljava/lang/Iterable;->iterator()Ljava/util/Iterator;

    .line 122
    .line 123
    .line 124
    move-result-object v2

    .line 125
    move v3, v9

    .line 126
    :cond_6
    invoke-interface {v2}, Ljava/util/Iterator;->hasNext()Z

    .line 127
    .line 128
    .line 129
    move-result v4

    .line 130
    if-eqz v4, :cond_7

    .line 131
    .line 132
    invoke-interface {v2}, Ljava/util/Iterator;->next()Ljava/lang/Object;

    .line 133
    .line 134
    .line 135
    move-result-object v4

    .line 136
    check-cast v4, Lcom/dsh/mobile/TaskKeepAliveService$SessionState;

    .line 137
    .line 138
    invoke-virtual {v4}, Lcom/dsh/mobile/TaskKeepAliveService$SessionState;->getPending()Ljava/lang/String;

    .line 139
    .line 140
    .line 141
    move-result-object v4

    .line 142
    if-eqz v4, :cond_6

    .line 143
    .line 144
    add-int/lit8 v3, v3, 0x1

    .line 145
    .line 146
    if-gez v3, :cond_6

    .line 147
    .line 148
    invoke-static {}, Lq20;->k()V

    .line 149
    .line 150
    .line 151
    throw v8

    .line 152
    :cond_7
    move v2, v3

    .line 153
    :goto_1
    const/4 v4, 0x4

    .line 154
    const/4 v5, 0x0

    .line 155
    const/4 v3, 0x0

    .line 156
    move-object v0, p0

    .line 157
    invoke-static/range {v0 .. v5}, Lcom/dsh/mobile/TaskKeepAliveService;->updateForegroundNotification$default(Lcom/dsh/mobile/TaskKeepAliveService;IIZILjava/lang/Object;)V

    .line 158
    .line 159
    .line 160
    iget-object v1, p0, Lcom/dsh/mobile/TaskKeepAliveService;->states:Ljava/util/Map;

    .line 161
    .line 162
    invoke-interface {v1}, Ljava/util/Map;->values()Ljava/util/Collection;

    .line 163
    .line 164
    .line 165
    move-result-object v1

    .line 166
    if-eqz v1, :cond_8

    .line 167
    .line 168
    invoke-interface {v1}, Ljava/util/Collection;->isEmpty()Z

    .line 169
    .line 170
    .line 171
    move-result v2

    .line 172
    if-eqz v2, :cond_8

    .line 173
    .line 174
    move v2, v9

    .line 175
    goto :goto_2

    .line 176
    :cond_8
    invoke-interface {v1}, Ljava/lang/Iterable;->iterator()Ljava/util/Iterator;

    .line 177
    .line 178
    .line 179
    move-result-object v1

    .line 180
    move v2, v9

    .line 181
    :cond_9
    invoke-interface {v1}, Ljava/util/Iterator;->hasNext()Z

    .line 182
    .line 183
    .line 184
    move-result v3

    .line 185
    if-eqz v3, :cond_a

    .line 186
    .line 187
    invoke-interface {v1}, Ljava/util/Iterator;->next()Ljava/lang/Object;

    .line 188
    .line 189
    .line 190
    move-result-object v3

    .line 191
    check-cast v3, Lcom/dsh/mobile/TaskKeepAliveService$SessionState;

    .line 192
    .line 193
    invoke-virtual {v3}, Lcom/dsh/mobile/TaskKeepAliveService$SessionState;->getRunning()Z

    .line 194
    .line 195
    .line 196
    move-result v4

    .line 197
    if-eqz v4, :cond_9

    .line 198
    .line 199
    invoke-virtual {v3}, Lcom/dsh/mobile/TaskKeepAliveService$SessionState;->getPending()Ljava/lang/String;

    .line 200
    .line 201
    .line 202
    move-result-object v3

    .line 203
    if-nez v3, :cond_9

    .line 204
    .line 205
    add-int/lit8 v2, v2, 0x1

    .line 206
    .line 207
    if-gez v2, :cond_9

    .line 208
    .line 209
    invoke-static {}, Lq20;->k()V

    .line 210
    .line 211
    .line 212
    throw v8

    .line 213
    :cond_a
    :goto_2
    iget-object v1, p0, Lcom/dsh/mobile/TaskKeepAliveService;->states:Ljava/util/Map;

    .line 214
    .line 215
    invoke-interface {v1}, Ljava/util/Map;->values()Ljava/util/Collection;

    .line 216
    .line 217
    .line 218
    move-result-object v1

    .line 219
    if-eqz v1, :cond_b

    .line 220
    .line 221
    invoke-interface {v1}, Ljava/util/Collection;->isEmpty()Z

    .line 222
    .line 223
    .line 224
    move-result v3

    .line 225
    if-eqz v3, :cond_b

    .line 226
    .line 227
    move v3, v9

    .line 228
    goto :goto_3

    .line 229
    :cond_b
    invoke-interface {v1}, Ljava/lang/Iterable;->iterator()Ljava/util/Iterator;

    .line 230
    .line 231
    .line 232
    move-result-object v1

    .line 233
    move v3, v9

    .line 234
    :cond_c
    invoke-interface {v1}, Ljava/util/Iterator;->hasNext()Z

    .line 235
    .line 236
    .line 237
    move-result v4

    .line 238
    if-eqz v4, :cond_d

    .line 239
    .line 240
    invoke-interface {v1}, Ljava/util/Iterator;->next()Ljava/lang/Object;

    .line 241
    .line 242
    .line 243
    move-result-object v4

    .line 244
    check-cast v4, Lcom/dsh/mobile/TaskKeepAliveService$SessionState;

    .line 245
    .line 246
    invoke-virtual {v4}, Lcom/dsh/mobile/TaskKeepAliveService$SessionState;->getPending()Ljava/lang/String;

    .line 247
    .line 248
    .line 249
    move-result-object v4

    .line 250
    if-eqz v4, :cond_c

    .line 251
    .line 252
    add-int/lit8 v3, v3, 0x1

    .line 253
    .line 254
    if-gez v3, :cond_c

    .line 255
    .line 256
    invoke-static {}, Lq20;->k()V

    .line 257
    .line 258
    .line 259
    throw v8

    .line 260
    :cond_d
    :goto_3
    invoke-direct {p0, v2, v3}, Lcom/dsh/mobile/TaskKeepAliveService;->writeWidgetSnapshot(II)V

    .line 261
    .line 262
    .line 263
    :cond_e
    iget-wide v1, p0, Lcom/dsh/mobile/TaskKeepAliveService;->generation:J

    .line 264
    .line 265
    add-long/2addr v1, v6

    .line 266
    iput-wide v1, p0, Lcom/dsh/mobile/TaskKeepAliveService;->generation:J

    .line 267
    .line 268
    invoke-direct {p0}, Lcom/dsh/mobile/TaskKeepAliveService;->publishSnapshot()V

    .line 269
    .line 270
    .line 271
    iput-boolean v9, p0, Lcom/dsh/mobile/TaskKeepAliveService;->pollInFlight:Z

    .line 272
    .line 273
    iput-boolean v9, p0, Lcom/dsh/mobile/TaskKeepAliveService;->pollAgainWhenDone:Z

    .line 274
    .line 275
    iget-object v1, p0, Lcom/dsh/mobile/TaskKeepAliveService;->scheduledPoll:Ljava/lang/Runnable;

    .line 276
    .line 277
    if-eqz v1, :cond_f

    .line 278
    .line 279
    iget-object v2, p0, Lcom/dsh/mobile/TaskKeepAliveService;->handler:Landroid/os/Handler;

    .line 280
    .line 281
    invoke-virtual {v2, v1}, Landroid/os/Handler;->removeCallbacks(Ljava/lang/Runnable;)V

    .line 282
    .line 283
    .line 284
    :cond_f
    iput-object v8, p0, Lcom/dsh/mobile/TaskKeepAliveService;->scheduledPoll:Ljava/lang/Runnable;

    .line 285
    .line 286
    const/4 v1, 0x1

    .line 287
    iput-boolean v1, p0, Lcom/dsh/mobile/TaskKeepAliveService;->polling:Z

    .line 288
    .line 289
    invoke-direct {p0}, Lcom/dsh/mobile/TaskKeepAliveService;->poll()V

    .line 290
    .line 291
    .line 292
    invoke-direct {p0}, Lcom/dsh/mobile/TaskKeepAliveService;->ensureLiveThreads()V

    .line 293
    .line 294
    .line 295
    return-void
.end method

.method private final applyMigratedBase(Ljava/lang/String;ILjava/lang/String;)V
    .locals 33

    .line 1
    move-object/from16 v0, p0

    .line 2
    .line 3
    move-object/from16 v1, p1

    .line 4
    .line 5
    move/from16 v2, p2

    .line 6
    .line 7
    const/4 v3, 0x1

    .line 8
    new-array v4, v3, [C

    .line 9
    .line 10
    const/16 v5, 0x2f

    .line 11
    .line 12
    const/4 v6, 0x0

    .line 13
    aput-char v5, v4, v6

    .line 14
    .line 15
    move-object/from16 v5, p3

    .line 16
    .line 17
    invoke-static {v5, v4}, Lrq2;->T(Ljava/lang/String;[C)Ljava/lang/String;

    .line 18
    .line 19
    .line 20
    move-result-object v4

    .line 21
    invoke-static {v4}, Lrq2;->x(Ljava/lang/CharSequence;)Z

    .line 22
    .line 23
    .line 24
    move-result v5

    .line 25
    if-eqz v5, :cond_0

    .line 26
    .line 27
    return-void

    .line 28
    :cond_0
    iget-object v5, v0, Lcom/dsh/mobile/TaskKeepAliveService;->pollSnapshot:Lcom/dsh/mobile/TaskKeepAliveService$PollSnapshot;

    .line 29
    .line 30
    invoke-virtual {v5}, Lcom/dsh/mobile/TaskKeepAliveService$PollSnapshot;->getConfigs()Ljava/util/List;

    .line 31
    .line 32
    .line 33
    move-result-object v5

    .line 34
    new-instance v10, Ljava/util/ArrayList;

    .line 35
    .line 36
    const/16 v7, 0xa

    .line 37
    .line 38
    invoke-static {v5, v7}, Lr20;->m(Ljava/lang/Iterable;I)I

    .line 39
    .line 40
    .line 41
    move-result v7

    .line 42
    invoke-direct {v10, v7}, Ljava/util/ArrayList;-><init>(I)V

    .line 43
    .line 44
    .line 45
    invoke-interface {v5}, Ljava/lang/Iterable;->iterator()Ljava/util/Iterator;

    .line 46
    .line 47
    .line 48
    move-result-object v5

    .line 49
    :goto_0
    invoke-interface {v5}, Ljava/util/Iterator;->hasNext()Z

    .line 50
    .line 51
    .line 52
    move-result v7

    .line 53
    if-eqz v7, :cond_3

    .line 54
    .line 55
    invoke-interface {v5}, Ljava/util/Iterator;->next()Ljava/lang/Object;

    .line 56
    .line 57
    .line 58
    move-result-object v7

    .line 59
    move-object v11, v7

    .line 60
    check-cast v11, Lcom/dsh/mobile/TaskKeepAliveService$TargetConfig;

    .line 61
    .line 62
    invoke-virtual {v11}, Lcom/dsh/mobile/TaskKeepAliveService$TargetConfig;->getInstanceId()Ljava/lang/String;

    .line 63
    .line 64
    .line 65
    move-result-object v7

    .line 66
    invoke-static {v7, v1}, Lag1;->b(Ljava/lang/Object;Ljava/lang/Object;)Z

    .line 67
    .line 68
    .line 69
    move-result v7

    .line 70
    if-eqz v7, :cond_2

    .line 71
    .line 72
    invoke-virtual {v11}, Lcom/dsh/mobile/TaskKeepAliveService$TargetConfig;->getBaseUrls()Ljava/util/List;

    .line 73
    .line 74
    .line 75
    move-result-object v7

    .line 76
    invoke-static {v7}, Lp20;->X(Ljava/util/Collection;)Ljava/util/ArrayList;

    .line 77
    .line 78
    .line 79
    move-result-object v12

    .line 80
    if-ltz v2, :cond_1

    .line 81
    .line 82
    invoke-virtual {v12}, Ljava/util/ArrayList;->size()I

    .line 83
    .line 84
    .line 85
    move-result v7

    .line 86
    if-ge v2, v7, :cond_1

    .line 87
    .line 88
    invoke-virtual {v12, v2, v4}, Ljava/util/ArrayList;->set(ILjava/lang/Object;)Ljava/lang/Object;

    .line 89
    .line 90
    .line 91
    goto :goto_1

    .line 92
    :cond_1
    invoke-virtual {v12, v4}, Ljava/util/ArrayList;->add(Ljava/lang/Object;)Z

    .line 93
    .line 94
    .line 95
    :goto_1
    const v31, 0x3fffe

    .line 96
    .line 97
    .line 98
    const/16 v32, 0x0

    .line 99
    .line 100
    const/4 v13, 0x0

    .line 101
    const/4 v14, 0x0

    .line 102
    const/4 v15, 0x0

    .line 103
    const/16 v16, 0x0

    .line 104
    .line 105
    const/16 v17, 0x0

    .line 106
    .line 107
    const/16 v18, 0x0

    .line 108
    .line 109
    const/16 v19, 0x0

    .line 110
    .line 111
    const-wide/16 v20, 0x0

    .line 112
    .line 113
    const/16 v22, 0x0

    .line 114
    .line 115
    const/16 v23, 0x0

    .line 116
    .line 117
    const/16 v24, 0x0

    .line 118
    .line 119
    const/16 v25, 0x0

    .line 120
    .line 121
    const/16 v26, 0x0

    .line 122
    .line 123
    const/16 v27, 0x0

    .line 124
    .line 125
    const/16 v28, 0x0

    .line 126
    .line 127
    const/16 v29, 0x0

    .line 128
    .line 129
    const/16 v30, 0x0

    .line 130
    .line 131
    invoke-static/range {v11 .. v32}, Lcom/dsh/mobile/TaskKeepAliveService$TargetConfig;->copy$default(Lcom/dsh/mobile/TaskKeepAliveService$TargetConfig;Ljava/util/List;Ljava/lang/String;Ljava/lang/String;Ljava/lang/String;Ljava/lang/String;Ljava/lang/String;Ljava/lang/String;Ljava/lang/String;JLcom/dsh/mobile/TaskKeepAliveService$NotificationPreferences;Ljava/lang/String;Ljava/lang/String;Ljava/lang/String;Ljava/lang/String;ILjava/lang/String;Ljava/lang/String;IILjava/lang/Object;)Lcom/dsh/mobile/TaskKeepAliveService$TargetConfig;

    .line 132
    .line 133
    .line 134
    move-result-object v11

    .line 135
    :cond_2
    invoke-virtual {v10, v11}, Ljava/util/ArrayList;->add(Ljava/lang/Object;)Z

    .line 136
    .line 137
    .line 138
    goto :goto_0

    .line 139
    :cond_3
    iput-object v10, v0, Lcom/dsh/mobile/TaskKeepAliveService;->configs:Ljava/util/List;

    .line 140
    .line 141
    iget-object v4, v0, Lcom/dsh/mobile/TaskKeepAliveService;->activeBaseIndex:Ljava/util/Map;

    .line 142
    .line 143
    invoke-static {v4}, Lfp1;->l(Ljava/util/Map;)Ljava/util/LinkedHashMap;

    .line 144
    .line 145
    .line 146
    move-result-object v14

    .line 147
    invoke-virtual {v10}, Ljava/util/ArrayList;->size()I

    .line 148
    .line 149
    .line 150
    move-result v4

    .line 151
    move v5, v6

    .line 152
    :cond_4
    if-ge v5, v4, :cond_5

    .line 153
    .line 154
    invoke-virtual {v10, v5}, Ljava/util/ArrayList;->get(I)Ljava/lang/Object;

    .line 155
    .line 156
    .line 157
    move-result-object v7

    .line 158
    add-int/lit8 v5, v5, 0x1

    .line 159
    .line 160
    move-object v8, v7

    .line 161
    check-cast v8, Lcom/dsh/mobile/TaskKeepAliveService$TargetConfig;

    .line 162
    .line 163
    invoke-virtual {v8}, Lcom/dsh/mobile/TaskKeepAliveService$TargetConfig;->getInstanceId()Ljava/lang/String;

    .line 164
    .line 165
    .line 166
    move-result-object v8

    .line 167
    invoke-static {v8, v1}, Lag1;->b(Ljava/lang/Object;Ljava/lang/Object;)Z

    .line 168
    .line 169
    .line 170
    move-result v8

    .line 171
    if-eqz v8, :cond_4

    .line 172
    .line 173
    goto :goto_2

    .line 174
    :cond_5
    const/4 v7, 0x0

    .line 175
    :goto_2
    check-cast v7, Lcom/dsh/mobile/TaskKeepAliveService$TargetConfig;

    .line 176
    .line 177
    if-eqz v7, :cond_6

    .line 178
    .line 179
    invoke-virtual {v7}, Lcom/dsh/mobile/TaskKeepAliveService$TargetConfig;->getBaseUrls()Ljava/util/List;

    .line 180
    .line 181
    .line 182
    move-result-object v4

    .line 183
    if-eqz v4, :cond_6

    .line 184
    .line 185
    invoke-interface {v4}, Ljava/util/List;->size()I

    .line 186
    .line 187
    .line 188
    move-result v4

    .line 189
    goto :goto_3

    .line 190
    :cond_6
    move v4, v6

    .line 191
    :goto_3
    sub-int/2addr v4, v3

    .line 192
    if-gez v4, :cond_7

    .line 193
    .line 194
    move v4, v6

    .line 195
    :cond_7
    invoke-static {v2, v6, v4}, Lhw3;->c(III)I

    .line 196
    .line 197
    .line 198
    move-result v2

    .line 199
    invoke-static {v2}, Ljava/lang/Integer;->valueOf(I)Ljava/lang/Integer;

    .line 200
    .line 201
    .line 202
    move-result-object v2

    .line 203
    invoke-interface {v14, v1, v2}, Ljava/util/Map;->put(Ljava/lang/Object;Ljava/lang/Object;)Ljava/lang/Object;

    .line 204
    .line 205
    .line 206
    iput-object v14, v0, Lcom/dsh/mobile/TaskKeepAliveService;->activeBaseIndex:Ljava/util/Map;

    .line 207
    .line 208
    iget-object v7, v0, Lcom/dsh/mobile/TaskKeepAliveService;->pollSnapshot:Lcom/dsh/mobile/TaskKeepAliveService$PollSnapshot;

    .line 209
    .line 210
    const/16 v17, 0xdd

    .line 211
    .line 212
    const/16 v18, 0x0

    .line 213
    .line 214
    const-wide/16 v8, 0x0

    .line 215
    .line 216
    const/4 v11, 0x0

    .line 217
    const/4 v12, 0x0

    .line 218
    const/4 v13, 0x0

    .line 219
    const/4 v15, 0x0

    .line 220
    const/16 v16, 0x0

    .line 221
    .line 222
    invoke-static/range {v7 .. v18}, Lcom/dsh/mobile/TaskKeepAliveService$PollSnapshot;->copy$default(Lcom/dsh/mobile/TaskKeepAliveService$PollSnapshot;JLjava/util/List;Ljava/util/Map;Ljava/util/Map;Ljava/util/Map;Ljava/util/Map;Ljava/util/Map;Ljava/util/Set;ILjava/lang/Object;)Lcom/dsh/mobile/TaskKeepAliveService$PollSnapshot;

    .line 223
    .line 224
    .line 225
    move-result-object v1

    .line 226
    iput-object v1, v0, Lcom/dsh/mobile/TaskKeepAliveService;->pollSnapshot:Lcom/dsh/mobile/TaskKeepAliveService$PollSnapshot;

    .line 227
    .line 228
    return-void
.end method

.method private final applyOutboxPatches(Ljava/util/List;)Ljava/util/List;
    .locals 29
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "(",
            "Ljava/util/List<",
            "Lcom/dsh/mobile/TaskKeepAliveService$OutboxPatch;",
            ">;)",
            "Ljava/util/List<",
            "Lcom/dsh/mobile/TaskKeepAliveService$OutboxEntry;",
            ">;"
        }
    .end annotation

    .line 1
    invoke-interface/range {p1 .. p1}, Ljava/util/List;->isEmpty()Z

    .line 2
    .line 3
    .line 4
    move-result v0

    .line 5
    move-object/from16 v1, p0

    .line 6
    .line 7
    iget-object v1, v1, Lcom/dsh/mobile/TaskKeepAliveService;->outboxEntries:Ljava/util/List;

    .line 8
    .line 9
    if-eqz v0, :cond_0

    .line 10
    .line 11
    return-object v1

    .line 12
    :cond_0
    invoke-interface/range {p1 .. p1}, Ljava/util/List;->iterator()Ljava/util/Iterator;

    .line 13
    .line 14
    .line 15
    move-result-object v0

    .line 16
    :goto_0
    invoke-interface {v0}, Ljava/util/Iterator;->hasNext()Z

    .line 17
    .line 18
    .line 19
    move-result v2

    .line 20
    if-eqz v2, :cond_9

    .line 21
    .line 22
    invoke-interface {v0}, Ljava/util/Iterator;->next()Ljava/lang/Object;

    .line 23
    .line 24
    .line 25
    move-result-object v2

    .line 26
    check-cast v2, Lcom/dsh/mobile/TaskKeepAliveService$OutboxPatch;

    .line 27
    .line 28
    invoke-virtual {v2}, Lcom/dsh/mobile/TaskKeepAliveService$OutboxPatch;->getRemove()Z

    .line 29
    .line 30
    .line 31
    move-result v3

    .line 32
    if-nez v3, :cond_6

    .line 33
    .line 34
    invoke-virtual {v2}, Lcom/dsh/mobile/TaskKeepAliveService$OutboxPatch;->getDrop()Z

    .line 35
    .line 36
    .line 37
    move-result v3

    .line 38
    if-nez v3, :cond_6

    .line 39
    .line 40
    new-instance v3, Ljava/util/ArrayList;

    .line 41
    .line 42
    const/16 v4, 0xa

    .line 43
    .line 44
    invoke-static {v1, v4}, Lr20;->m(Ljava/lang/Iterable;I)I

    .line 45
    .line 46
    .line 47
    move-result v4

    .line 48
    invoke-direct {v3, v4}, Ljava/util/ArrayList;-><init>(I)V

    .line 49
    .line 50
    .line 51
    invoke-interface {v1}, Ljava/lang/Iterable;->iterator()Ljava/util/Iterator;

    .line 52
    .line 53
    .line 54
    move-result-object v1

    .line 55
    :goto_1
    invoke-interface {v1}, Ljava/util/Iterator;->hasNext()Z

    .line 56
    .line 57
    .line 58
    move-result v4

    .line 59
    if-eqz v4, :cond_8

    .line 60
    .line 61
    invoke-interface {v1}, Ljava/util/Iterator;->next()Ljava/lang/Object;

    .line 62
    .line 63
    .line 64
    move-result-object v4

    .line 65
    move-object v5, v4

    .line 66
    check-cast v5, Lcom/dsh/mobile/TaskKeepAliveService$OutboxEntry;

    .line 67
    .line 68
    invoke-virtual {v5}, Lcom/dsh/mobile/TaskKeepAliveService$OutboxEntry;->getId()Ljava/lang/String;

    .line 69
    .line 70
    .line 71
    move-result-object v4

    .line 72
    invoke-virtual {v2}, Lcom/dsh/mobile/TaskKeepAliveService$OutboxPatch;->getId()Ljava/lang/String;

    .line 73
    .line 74
    .line 75
    move-result-object v6

    .line 76
    invoke-static {v4, v6}, Lag1;->b(Ljava/lang/Object;Ljava/lang/Object;)Z

    .line 77
    .line 78
    .line 79
    move-result v4

    .line 80
    if-eqz v4, :cond_5

    .line 81
    .line 82
    invoke-virtual {v2}, Lcom/dsh/mobile/TaskKeepAliveService$OutboxPatch;->getState()Ljava/lang/String;

    .line 83
    .line 84
    .line 85
    move-result-object v4

    .line 86
    if-nez v4, :cond_1

    .line 87
    .line 88
    invoke-virtual {v5}, Lcom/dsh/mobile/TaskKeepAliveService$OutboxEntry;->getState()Ljava/lang/String;

    .line 89
    .line 90
    .line 91
    move-result-object v4

    .line 92
    :cond_1
    move-object/from16 v22, v4

    .line 93
    .line 94
    invoke-virtual {v2}, Lcom/dsh/mobile/TaskKeepAliveService$OutboxPatch;->getAttempts()Ljava/lang/Integer;

    .line 95
    .line 96
    .line 97
    move-result-object v4

    .line 98
    if-eqz v4, :cond_2

    .line 99
    .line 100
    invoke-virtual {v4}, Ljava/lang/Integer;->intValue()I

    .line 101
    .line 102
    .line 103
    move-result v4

    .line 104
    :goto_2
    move/from16 v19, v4

    .line 105
    .line 106
    goto :goto_3

    .line 107
    :cond_2
    invoke-virtual {v5}, Lcom/dsh/mobile/TaskKeepAliveService$OutboxEntry;->getAttempts()I

    .line 108
    .line 109
    .line 110
    move-result v4

    .line 111
    goto :goto_2

    .line 112
    :goto_3
    invoke-virtual {v2}, Lcom/dsh/mobile/TaskKeepAliveService$OutboxPatch;->getNextAt()Ljava/lang/Long;

    .line 113
    .line 114
    .line 115
    move-result-object v4

    .line 116
    if-eqz v4, :cond_3

    .line 117
    .line 118
    invoke-virtual {v4}, Ljava/lang/Long;->longValue()J

    .line 119
    .line 120
    .line 121
    move-result-wide v6

    .line 122
    :goto_4
    move-wide/from16 v20, v6

    .line 123
    .line 124
    goto :goto_5

    .line 125
    :cond_3
    invoke-virtual {v5}, Lcom/dsh/mobile/TaskKeepAliveService$OutboxEntry;->getNextAt()J

    .line 126
    .line 127
    .line 128
    move-result-wide v6

    .line 129
    goto :goto_4

    .line 130
    :goto_5
    invoke-virtual {v2}, Lcom/dsh/mobile/TaskKeepAliveService$OutboxPatch;->getLastError()Ljava/lang/String;

    .line 131
    .line 132
    .line 133
    move-result-object v4

    .line 134
    if-nez v4, :cond_4

    .line 135
    .line 136
    invoke-virtual {v5}, Lcom/dsh/mobile/TaskKeepAliveService$OutboxEntry;->getLastError()Ljava/lang/String;

    .line 137
    .line 138
    .line 139
    move-result-object v4

    .line 140
    :cond_4
    move-object/from16 v23, v4

    .line 141
    .line 142
    const v27, 0x30fff

    .line 143
    .line 144
    .line 145
    const/16 v28, 0x0

    .line 146
    .line 147
    const/4 v6, 0x0

    .line 148
    const/4 v7, 0x0

    .line 149
    const/4 v8, 0x0

    .line 150
    const/4 v9, 0x0

    .line 151
    const/4 v10, 0x0

    .line 152
    const/4 v11, 0x0

    .line 153
    const/4 v12, 0x0

    .line 154
    const/4 v13, 0x0

    .line 155
    const/4 v14, 0x0

    .line 156
    const/4 v15, 0x0

    .line 157
    const/16 v16, 0x0

    .line 158
    .line 159
    const-wide/16 v17, 0x0

    .line 160
    .line 161
    const/16 v24, 0x0

    .line 162
    .line 163
    const-wide/16 v25, 0x0

    .line 164
    .line 165
    invoke-static/range {v5 .. v28}, Lcom/dsh/mobile/TaskKeepAliveService$OutboxEntry;->copy$default(Lcom/dsh/mobile/TaskKeepAliveService$OutboxEntry;Ljava/lang/String;Ljava/lang/String;Ljava/lang/String;Ljava/lang/String;Ljava/lang/String;Ljava/lang/String;Ljava/lang/Long;Ljava/lang/Long;Ljava/lang/String;Ljava/lang/String;Ljava/lang/String;JIJLjava/lang/String;Ljava/lang/String;Ljava/util/List;JILjava/lang/Object;)Lcom/dsh/mobile/TaskKeepAliveService$OutboxEntry;

    .line 166
    .line 167
    .line 168
    move-result-object v5

    .line 169
    :cond_5
    invoke-interface {v3, v5}, Ljava/util/Collection;->add(Ljava/lang/Object;)Z

    .line 170
    .line 171
    .line 172
    goto :goto_1

    .line 173
    :cond_6
    new-instance v3, Ljava/util/ArrayList;

    .line 174
    .line 175
    invoke-direct {v3}, Ljava/util/ArrayList;-><init>()V

    .line 176
    .line 177
    .line 178
    invoke-interface {v1}, Ljava/lang/Iterable;->iterator()Ljava/util/Iterator;

    .line 179
    .line 180
    .line 181
    move-result-object v1

    .line 182
    :cond_7
    :goto_6
    invoke-interface {v1}, Ljava/util/Iterator;->hasNext()Z

    .line 183
    .line 184
    .line 185
    move-result v4

    .line 186
    if-eqz v4, :cond_8

    .line 187
    .line 188
    invoke-interface {v1}, Ljava/util/Iterator;->next()Ljava/lang/Object;

    .line 189
    .line 190
    .line 191
    move-result-object v4

    .line 192
    move-object v5, v4

    .line 193
    check-cast v5, Lcom/dsh/mobile/TaskKeepAliveService$OutboxEntry;

    .line 194
    .line 195
    invoke-virtual {v5}, Lcom/dsh/mobile/TaskKeepAliveService$OutboxEntry;->getId()Ljava/lang/String;

    .line 196
    .line 197
    .line 198
    move-result-object v5

    .line 199
    invoke-virtual {v2}, Lcom/dsh/mobile/TaskKeepAliveService$OutboxPatch;->getId()Ljava/lang/String;

    .line 200
    .line 201
    .line 202
    move-result-object v6

    .line 203
    invoke-static {v5, v6}, Lag1;->b(Ljava/lang/Object;Ljava/lang/Object;)Z

    .line 204
    .line 205
    .line 206
    move-result v5

    .line 207
    if-nez v5, :cond_7

    .line 208
    .line 209
    invoke-interface {v3, v4}, Ljava/util/Collection;->add(Ljava/lang/Object;)Z

    .line 210
    .line 211
    .line 212
    goto :goto_6

    .line 213
    :cond_8
    move-object v1, v3

    .line 214
    goto/16 :goto_0

    .line 215
    .line 216
    :cond_9
    return-object v1
.end method

.method private final applyPollResult(JLjava/util/Map;Ljava/util/List;Ljava/util/Map;Ljava/util/Map;Ljava/util/Map;Ljava/util/Set;Ljava/util/Map;Ljava/util/Set;Ljava/util/Set;Ljava/util/Set;Ljava/util/Map;Ljava/util/Set;)V
    .locals 20
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "(J",
            "Ljava/util/Map<",
            "Ljava/lang/String;",
            "Lcom/dsh/mobile/TaskKeepAliveService$SessionState;",
            ">;",
            "Ljava/util/List<",
            "Lcom/dsh/mobile/TaskKeepAliveService$MonitorEvent;",
            ">;",
            "Ljava/util/Map<",
            "Ljava/lang/String;",
            "Ljava/lang/Long;",
            ">;",
            "Ljava/util/Map<",
            "Ljava/lang/String;",
            "Ljava/lang/Long;",
            ">;",
            "Ljava/util/Map<",
            "Ljava/lang/String;",
            "Ljava/lang/Integer;",
            ">;",
            "Ljava/util/Set<",
            "Ljava/lang/String;",
            ">;",
            "Ljava/util/Map<",
            "Ljava/lang/String;",
            "Ljava/lang/String;",
            ">;",
            "Ljava/util/Set<",
            "Ljava/lang/String;",
            ">;",
            "Ljava/util/Set<",
            "Ljava/lang/String;",
            ">;",
            "Ljava/util/Set<",
            "Ljava/lang/String;",
            ">;",
            "Ljava/util/Map<",
            "Ljava/lang/String;",
            "Lcom/dsh/mobile/TaskKeepAliveService$PendingCard;",
            ">;",
            "Ljava/util/Set<",
            "Ljava/lang/String;",
            ">;)V"
        }
    .end annotation

    .line 1
    move-object/from16 v0, p0

    .line 2
    .line 3
    move-wide/from16 v1, p1

    .line 4
    .line 5
    move-object/from16 v3, p3

    .line 6
    .line 7
    move-object/from16 v4, p8

    .line 8
    .line 9
    move-object/from16 v5, p13

    .line 10
    .line 11
    const/4 v6, 0x0

    .line 12
    iput-boolean v6, v0, Lcom/dsh/mobile/TaskKeepAliveService;->pollInFlight:Z

    .line 13
    .line 14
    iget-boolean v7, v0, Lcom/dsh/mobile/TaskKeepAliveService;->polling:Z

    .line 15
    .line 16
    if-nez v7, :cond_0

    .line 17
    .line 18
    iput-boolean v6, v0, Lcom/dsh/mobile/TaskKeepAliveService;->pollAgainWhenDone:Z

    .line 19
    .line 20
    return-void

    .line 21
    :cond_0
    iget-wide v7, v0, Lcom/dsh/mobile/TaskKeepAliveService;->generation:J

    .line 22
    .line 23
    cmp-long v7, v1, v7

    .line 24
    .line 25
    if-eqz v7, :cond_1

    .line 26
    .line 27
    const-wide/16 v1, 0x1f4

    .line 28
    .line 29
    invoke-direct {v0, v1, v2}, Lcom/dsh/mobile/TaskKeepAliveService;->schedulePoll(J)V

    .line 30
    .line 31
    .line 32
    return-void

    .line 33
    :cond_1
    iget-object v7, v0, Lcom/dsh/mobile/TaskKeepAliveService;->states:Ljava/util/Map;

    .line 34
    .line 35
    invoke-static {v7}, Lfp1;->l(Ljava/util/Map;)Ljava/util/LinkedHashMap;

    .line 36
    .line 37
    .line 38
    move-result-object v7

    .line 39
    invoke-interface {v7, v3}, Ljava/util/Map;->putAll(Ljava/util/Map;)V

    .line 40
    .line 41
    .line 42
    new-instance v8, Ljava/util/LinkedHashMap;

    .line 43
    .line 44
    invoke-direct {v8}, Ljava/util/LinkedHashMap;-><init>()V

    .line 45
    .line 46
    .line 47
    invoke-virtual {v7}, Ljava/util/LinkedHashMap;->entrySet()Ljava/util/Set;

    .line 48
    .line 49
    .line 50
    move-result-object v7

    .line 51
    invoke-interface {v7}, Ljava/util/Set;->iterator()Ljava/util/Iterator;

    .line 52
    .line 53
    .line 54
    move-result-object v7

    .line 55
    :cond_2
    :goto_0
    invoke-interface {v7}, Ljava/util/Iterator;->hasNext()Z

    .line 56
    .line 57
    .line 58
    move-result v9

    .line 59
    if-eqz v9, :cond_6

    .line 60
    .line 61
    invoke-interface {v7}, Ljava/util/Iterator;->next()Ljava/lang/Object;

    .line 62
    .line 63
    .line 64
    move-result-object v9

    .line 65
    check-cast v9, Ljava/util/Map$Entry;

    .line 66
    .line 67
    invoke-interface {v9}, Ljava/util/Map$Entry;->getKey()Ljava/lang/Object;

    .line 68
    .line 69
    .line 70
    move-result-object v11

    .line 71
    check-cast v11, Ljava/lang/String;

    .line 72
    .line 73
    iget-object v12, v0, Lcom/dsh/mobile/TaskKeepAliveService;->configs:Ljava/util/List;

    .line 74
    .line 75
    invoke-interface {v12}, Ljava/lang/Iterable;->iterator()Ljava/util/Iterator;

    .line 76
    .line 77
    .line 78
    move-result-object v12

    .line 79
    :cond_3
    invoke-interface {v12}, Ljava/util/Iterator;->hasNext()Z

    .line 80
    .line 81
    .line 82
    move-result v13

    .line 83
    if-eqz v13, :cond_4

    .line 84
    .line 85
    invoke-interface {v12}, Ljava/util/Iterator;->next()Ljava/lang/Object;

    .line 86
    .line 87
    .line 88
    move-result-object v13

    .line 89
    move-object v14, v13

    .line 90
    check-cast v14, Lcom/dsh/mobile/TaskKeepAliveService$TargetConfig;

    .line 91
    .line 92
    invoke-virtual {v14, v11}, Lcom/dsh/mobile/TaskKeepAliveService$TargetConfig;->owns(Ljava/lang/String;)Z

    .line 93
    .line 94
    .line 95
    move-result v14

    .line 96
    if-eqz v14, :cond_3

    .line 97
    .line 98
    move-object v10, v13

    .line 99
    goto :goto_1

    .line 100
    :cond_4
    const/4 v10, 0x0

    .line 101
    :goto_1
    check-cast v10, Lcom/dsh/mobile/TaskKeepAliveService$TargetConfig;

    .line 102
    .line 103
    if-eqz v10, :cond_2

    .line 104
    .line 105
    invoke-interface {v3, v11}, Ljava/util/Map;->containsKey(Ljava/lang/Object;)Z

    .line 106
    .line 107
    .line 108
    move-result v11

    .line 109
    if-nez v11, :cond_5

    .line 110
    .line 111
    invoke-virtual {v10}, Lcom/dsh/mobile/TaskKeepAliveService$TargetConfig;->getInstanceId()Ljava/lang/String;

    .line 112
    .line 113
    .line 114
    move-result-object v10

    .line 115
    invoke-interface {v4, v10}, Ljava/util/Set;->contains(Ljava/lang/Object;)Z

    .line 116
    .line 117
    .line 118
    move-result v10

    .line 119
    if-nez v10, :cond_2

    .line 120
    .line 121
    :cond_5
    invoke-interface {v9}, Ljava/util/Map$Entry;->getKey()Ljava/lang/Object;

    .line 122
    .line 123
    .line 124
    move-result-object v10

    .line 125
    invoke-interface {v9}, Ljava/util/Map$Entry;->getValue()Ljava/lang/Object;

    .line 126
    .line 127
    .line 128
    move-result-object v9

    .line 129
    invoke-virtual {v8, v10, v9}, Ljava/util/AbstractMap;->put(Ljava/lang/Object;Ljava/lang/Object;)Ljava/lang/Object;

    .line 130
    .line 131
    .line 132
    goto :goto_0

    .line 133
    :cond_6
    iput-object v8, v0, Lcom/dsh/mobile/TaskKeepAliveService;->states:Ljava/util/Map;

    .line 134
    .line 135
    iget-object v7, v0, Lcom/dsh/mobile/TaskKeepAliveService;->cardSources:Ljava/util/Set;

    .line 136
    .line 137
    move-object/from16 v8, p14

    .line 138
    .line 139
    invoke-static {v7, v8}, Lwk2;->i(Ljava/util/Set;Ljava/lang/Iterable;)Ljava/util/LinkedHashSet;

    .line 140
    .line 141
    .line 142
    move-result-object v7

    .line 143
    iget-object v8, v0, Lcom/dsh/mobile/TaskKeepAliveService;->configs:Ljava/util/List;

    .line 144
    .line 145
    const-string v9, ":"

    .line 146
    .line 147
    const/4 v11, 0x1

    .line 148
    if-eqz v8, :cond_7

    .line 149
    .line 150
    invoke-interface {v8}, Ljava/util/Collection;->isEmpty()Z

    .line 151
    .line 152
    .line 153
    move-result v12

    .line 154
    if-nez v12, :cond_d

    .line 155
    .line 156
    :cond_7
    invoke-interface {v8}, Ljava/lang/Iterable;->iterator()Ljava/util/Iterator;

    .line 157
    .line 158
    .line 159
    move-result-object v8

    .line 160
    :goto_2
    invoke-interface {v8}, Ljava/util/Iterator;->hasNext()Z

    .line 161
    .line 162
    .line 163
    move-result v12

    .line 164
    if-eqz v12, :cond_d

    .line 165
    .line 166
    invoke-interface {v8}, Ljava/util/Iterator;->next()Ljava/lang/Object;

    .line 167
    .line 168
    .line 169
    move-result-object v12

    .line 170
    check-cast v12, Lcom/dsh/mobile/TaskKeepAliveService$TargetConfig;

    .line 171
    .line 172
    invoke-virtual {v12}, Lcom/dsh/mobile/TaskKeepAliveService$TargetConfig;->getInstanceId()Ljava/lang/String;

    .line 173
    .line 174
    .line 175
    move-result-object v13

    .line 176
    invoke-interface {v4, v13}, Ljava/util/Set;->contains(Ljava/lang/Object;)Z

    .line 177
    .line 178
    .line 179
    move-result v13

    .line 180
    if-eqz v13, :cond_c

    .line 181
    .line 182
    invoke-virtual {v12}, Lcom/dsh/mobile/TaskKeepAliveService$TargetConfig;->getInstanceId()Ljava/lang/String;

    .line 183
    .line 184
    .line 185
    move-result-object v12

    .line 186
    invoke-interface {v7, v12}, Ljava/util/Set;->contains(Ljava/lang/Object;)Z

    .line 187
    .line 188
    .line 189
    move-result v12

    .line 190
    if-eqz v12, :cond_c

    .line 191
    .line 192
    iget-object v8, v0, Lcom/dsh/mobile/TaskKeepAliveService;->pendingCards:Ljava/util/Map;

    .line 193
    .line 194
    invoke-static {v8}, Lfp1;->l(Ljava/util/Map;)Ljava/util/LinkedHashMap;

    .line 195
    .line 196
    .line 197
    move-result-object v8

    .line 198
    invoke-interface {v8, v5}, Ljava/util/Map;->putAll(Ljava/util/Map;)V

    .line 199
    .line 200
    .line 201
    iget-object v12, v0, Lcom/dsh/mobile/TaskKeepAliveService;->configs:Ljava/util/List;

    .line 202
    .line 203
    invoke-interface {v12}, Ljava/util/List;->iterator()Ljava/util/Iterator;

    .line 204
    .line 205
    .line 206
    move-result-object v12

    .line 207
    :cond_8
    :goto_3
    invoke-interface {v12}, Ljava/util/Iterator;->hasNext()Z

    .line 208
    .line 209
    .line 210
    move-result v13

    .line 211
    if-eqz v13, :cond_b

    .line 212
    .line 213
    invoke-interface {v12}, Ljava/util/Iterator;->next()Ljava/lang/Object;

    .line 214
    .line 215
    .line 216
    move-result-object v13

    .line 217
    check-cast v13, Lcom/dsh/mobile/TaskKeepAliveService$TargetConfig;

    .line 218
    .line 219
    invoke-virtual {v13}, Lcom/dsh/mobile/TaskKeepAliveService$TargetConfig;->getInstanceId()Ljava/lang/String;

    .line 220
    .line 221
    .line 222
    move-result-object v14

    .line 223
    invoke-interface {v4, v14}, Ljava/util/Set;->contains(Ljava/lang/Object;)Z

    .line 224
    .line 225
    .line 226
    move-result v14

    .line 227
    if-eqz v14, :cond_a

    .line 228
    .line 229
    invoke-virtual {v13}, Lcom/dsh/mobile/TaskKeepAliveService$TargetConfig;->getInstanceId()Ljava/lang/String;

    .line 230
    .line 231
    .line 232
    move-result-object v14

    .line 233
    invoke-interface {v7, v14}, Ljava/util/Set;->contains(Ljava/lang/Object;)Z

    .line 234
    .line 235
    .line 236
    move-result v14

    .line 237
    if-eqz v14, :cond_8

    .line 238
    .line 239
    invoke-virtual {v13}, Lcom/dsh/mobile/TaskKeepAliveService$TargetConfig;->getScope()Ljava/lang/String;

    .line 240
    .line 241
    .line 242
    move-result-object v14

    .line 243
    invoke-static {v14, v9}, Lo50;->x(Ljava/lang/String;Ljava/lang/String;)Ljava/lang/String;

    .line 244
    .line 245
    .line 246
    move-result-object v14

    .line 247
    invoke-virtual {v8}, Ljava/util/LinkedHashMap;->keySet()Ljava/util/Set;

    .line 248
    .line 249
    .line 250
    move-result-object v15

    .line 251
    new-instance v10, Lpj;

    .line 252
    .line 253
    const/16 v6, 0x15

    .line 254
    .line 255
    invoke-direct {v10, v14, v3, v6}, Lpj;-><init>(Ljava/lang/Object;Ljava/lang/Object;B)V

    .line 256
    .line 257
    .line 258
    invoke-virtual {v15}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 259
    .line 260
    .line 261
    invoke-static {v15, v10, v11}, Lv20;->q(Ljava/util/Collection;Lkotlin/jvm/functions/Function1;Z)Z

    .line 262
    .line 263
    .line 264
    invoke-interface {v3}, Ljava/util/Map;->keySet()Ljava/util/Set;

    .line 265
    .line 266
    .line 267
    move-result-object v6

    .line 268
    invoke-interface {v6}, Ljava/util/Set;->iterator()Ljava/util/Iterator;

    .line 269
    .line 270
    .line 271
    move-result-object v6

    .line 272
    :cond_9
    :goto_4
    invoke-interface {v6}, Ljava/util/Iterator;->hasNext()Z

    .line 273
    .line 274
    .line 275
    move-result v10

    .line 276
    if-eqz v10, :cond_a

    .line 277
    .line 278
    invoke-interface {v6}, Ljava/util/Iterator;->next()Ljava/lang/Object;

    .line 279
    .line 280
    .line 281
    move-result-object v10

    .line 282
    check-cast v10, Ljava/lang/String;

    .line 283
    .line 284
    const/4 v15, 0x0

    .line 285
    invoke-static {v10, v14, v15}, Lzq2;->o(Ljava/lang/String;Ljava/lang/String;Z)Z

    .line 286
    .line 287
    .line 288
    move-result v17

    .line 289
    if-eqz v17, :cond_9

    .line 290
    .line 291
    invoke-interface {v5, v10}, Ljava/util/Map;->containsKey(Ljava/lang/Object;)Z

    .line 292
    .line 293
    .line 294
    move-result v17

    .line 295
    if-nez v17, :cond_9

    .line 296
    .line 297
    new-instance v11, Lcom/dsh/mobile/TaskKeepAliveService$PendingCard;

    .line 298
    .line 299
    invoke-virtual {v13}, Lcom/dsh/mobile/TaskKeepAliveService$TargetConfig;->getScope()Ljava/lang/String;

    .line 300
    .line 301
    .line 302
    move-result-object v15

    .line 303
    invoke-static {v10, v14}, Lrq2;->E(Ljava/lang/String;Ljava/lang/String;)Ljava/lang/String;

    .line 304
    .line 305
    .line 306
    move-result-object v3

    .line 307
    const/4 v4, 0x0

    .line 308
    invoke-direct {v11, v15, v3, v4}, Lcom/dsh/mobile/TaskKeepAliveService$PendingCard;-><init>(Ljava/lang/String;Ljava/lang/String;Ljava/lang/String;)V

    .line 309
    .line 310
    .line 311
    invoke-interface {v8, v10, v11}, Ljava/util/Map;->put(Ljava/lang/Object;Ljava/lang/Object;)Ljava/lang/Object;

    .line 312
    .line 313
    .line 314
    const/4 v11, 0x1

    .line 315
    goto :goto_4

    .line 316
    :cond_a
    move-object/from16 v3, p3

    .line 317
    .line 318
    move-object/from16 v4, p8

    .line 319
    .line 320
    goto :goto_3

    .line 321
    :cond_b
    iput-object v8, v0, Lcom/dsh/mobile/TaskKeepAliveService;->pendingCards:Ljava/util/Map;

    .line 322
    .line 323
    goto :goto_5

    .line 324
    :cond_c
    move-object/from16 v3, p3

    .line 325
    .line 326
    move-object/from16 v4, p8

    .line 327
    .line 328
    const/4 v11, 0x1

    .line 329
    goto/16 :goto_2

    .line 330
    .line 331
    :cond_d
    :goto_5
    iput-object v7, v0, Lcom/dsh/mobile/TaskKeepAliveService;->cardSources:Ljava/util/Set;

    .line 332
    .line 333
    move-object/from16 v3, p7

    .line 334
    .line 335
    iput-object v3, v0, Lcom/dsh/mobile/TaskKeepAliveService;->activeBaseIndex:Ljava/util/Map;

    .line 336
    .line 337
    move-object/from16 v3, p9

    .line 338
    .line 339
    iput-object v3, v0, Lcom/dsh/mobile/TaskKeepAliveService;->revisions:Ljava/util/Map;

    .line 340
    .line 341
    move-object/from16 v3, p10

    .line 342
    .line 343
    iput-object v3, v0, Lcom/dsh/mobile/TaskKeepAliveService;->legacyInstances:Ljava/util/Set;

    .line 344
    .line 345
    invoke-interface/range {p5 .. p5}, Ljava/util/Map;->isEmpty()Z

    .line 346
    .line 347
    .line 348
    move-result v3

    .line 349
    if-nez v3, :cond_14

    .line 350
    .line 351
    invoke-interface/range {p5 .. p5}, Ljava/util/Map;->entrySet()Ljava/util/Set;

    .line 352
    .line 353
    .line 354
    move-result-object v3

    .line 355
    invoke-interface {v3}, Ljava/util/Set;->iterator()Ljava/util/Iterator;

    .line 356
    .line 357
    .line 358
    move-result-object v3

    .line 359
    const/4 v4, 0x0

    .line 360
    :cond_e
    :goto_6
    invoke-interface {v3}, Ljava/util/Iterator;->hasNext()Z

    .line 361
    .line 362
    .line 363
    move-result v5

    .line 364
    if-eqz v5, :cond_12

    .line 365
    .line 366
    invoke-interface {v3}, Ljava/util/Iterator;->next()Ljava/lang/Object;

    .line 367
    .line 368
    .line 369
    move-result-object v5

    .line 370
    check-cast v5, Ljava/util/Map$Entry;

    .line 371
    .line 372
    invoke-interface {v5}, Ljava/util/Map$Entry;->getKey()Ljava/lang/Object;

    .line 373
    .line 374
    .line 375
    move-result-object v6

    .line 376
    check-cast v6, Ljava/lang/String;

    .line 377
    .line 378
    invoke-interface {v5}, Ljava/util/Map$Entry;->getValue()Ljava/lang/Object;

    .line 379
    .line 380
    .line 381
    move-result-object v5

    .line 382
    check-cast v5, Ljava/lang/Number;

    .line 383
    .line 384
    invoke-virtual {v5}, Ljava/lang/Number;->longValue()J

    .line 385
    .line 386
    .line 387
    move-result-wide v7

    .line 388
    iget-object v5, v0, Lcom/dsh/mobile/TaskKeepAliveService;->seenTurns:Ljava/util/Map;

    .line 389
    .line 390
    invoke-interface {v5, v6}, Ljava/util/Map;->get(Ljava/lang/Object;)Ljava/lang/Object;

    .line 391
    .line 392
    .line 393
    move-result-object v5

    .line 394
    check-cast v5, Ljava/lang/Long;

    .line 395
    .line 396
    move-object/from16 v10, p6

    .line 397
    .line 398
    invoke-interface {v10, v6}, Ljava/util/Map;->get(Ljava/lang/Object;)Ljava/lang/Object;

    .line 399
    .line 400
    .line 401
    move-result-object v11

    .line 402
    check-cast v11, Ljava/lang/Long;

    .line 403
    .line 404
    const-wide/16 v12, 0x0

    .line 405
    .line 406
    if-eqz v11, :cond_f

    .line 407
    .line 408
    invoke-virtual {v11}, Ljava/lang/Long;->longValue()J

    .line 409
    .line 410
    .line 411
    move-result-wide v14

    .line 412
    goto :goto_7

    .line 413
    :cond_f
    move-wide v14, v12

    .line 414
    :goto_7
    iget-object v11, v0, Lcom/dsh/mobile/TaskKeepAliveService;->seenEndedAt:Ljava/util/Map;

    .line 415
    .line 416
    invoke-interface {v11, v6}, Ljava/util/Map;->get(Ljava/lang/Object;)Ljava/lang/Object;

    .line 417
    .line 418
    .line 419
    move-result-object v11

    .line 420
    check-cast v11, Ljava/lang/Long;

    .line 421
    .line 422
    if-eqz v5, :cond_10

    .line 423
    .line 424
    invoke-virtual {v5}, Ljava/lang/Long;->longValue()J

    .line 425
    .line 426
    .line 427
    move-result-wide v18

    .line 428
    cmp-long v5, v7, v18

    .line 429
    .line 430
    if-gtz v5, :cond_10

    .line 431
    .line 432
    cmp-long v5, v14, v12

    .line 433
    .line 434
    if-lez v5, :cond_11

    .line 435
    .line 436
    if-eqz v11, :cond_11

    .line 437
    .line 438
    invoke-virtual {v11}, Ljava/lang/Long;->longValue()J

    .line 439
    .line 440
    .line 441
    move-result-wide v18

    .line 442
    cmp-long v5, v18, v14

    .line 443
    .line 444
    if-eqz v5, :cond_11

    .line 445
    .line 446
    iget-object v4, v0, Lcom/dsh/mobile/TaskKeepAliveService;->seenTurns:Ljava/util/Map;

    .line 447
    .line 448
    invoke-static {v7, v8}, Ljava/lang/Long;->valueOf(J)Ljava/lang/Long;

    .line 449
    .line 450
    .line 451
    move-result-object v5

    .line 452
    invoke-interface {v4, v6, v5}, Ljava/util/Map;->put(Ljava/lang/Object;Ljava/lang/Object;)Ljava/lang/Object;

    .line 453
    .line 454
    .line 455
    :goto_8
    const/4 v4, 0x1

    .line 456
    goto :goto_9

    .line 457
    :cond_10
    iget-object v4, v0, Lcom/dsh/mobile/TaskKeepAliveService;->seenTurns:Ljava/util/Map;

    .line 458
    .line 459
    invoke-static {v7, v8}, Ljava/lang/Long;->valueOf(J)Ljava/lang/Long;

    .line 460
    .line 461
    .line 462
    move-result-object v5

    .line 463
    invoke-interface {v4, v6, v5}, Ljava/util/Map;->put(Ljava/lang/Object;Ljava/lang/Object;)Ljava/lang/Object;

    .line 464
    .line 465
    .line 466
    goto :goto_8

    .line 467
    :cond_11
    :goto_9
    cmp-long v5, v14, v12

    .line 468
    .line 469
    if-lez v5, :cond_e

    .line 470
    .line 471
    iget-object v5, v0, Lcom/dsh/mobile/TaskKeepAliveService;->seenEndedAt:Ljava/util/Map;

    .line 472
    .line 473
    invoke-static {v14, v15}, Ljava/lang/Long;->valueOf(J)Ljava/lang/Long;

    .line 474
    .line 475
    .line 476
    move-result-object v7

    .line 477
    invoke-interface {v5, v6, v7}, Ljava/util/Map;->put(Ljava/lang/Object;Ljava/lang/Object;)Ljava/lang/Object;

    .line 478
    .line 479
    .line 480
    goto :goto_6

    .line 481
    :cond_12
    if-eqz v4, :cond_13

    .line 482
    .line 483
    invoke-direct {v0}, Lcom/dsh/mobile/TaskKeepAliveService;->persistSeenTurns()V

    .line 484
    .line 485
    .line 486
    :cond_13
    invoke-direct {v0}, Lcom/dsh/mobile/TaskKeepAliveService;->pruneSeenTurns()V

    .line 487
    .line 488
    .line 489
    :cond_14
    iget-object v3, v0, Lcom/dsh/mobile/TaskKeepAliveService;->states:Ljava/util/Map;

    .line 490
    .line 491
    invoke-interface {v3}, Ljava/util/Map;->values()Ljava/util/Collection;

    .line 492
    .line 493
    .line 494
    move-result-object v3

    .line 495
    if-eqz v3, :cond_15

    .line 496
    .line 497
    invoke-interface {v3}, Ljava/util/Collection;->isEmpty()Z

    .line 498
    .line 499
    .line 500
    move-result v4

    .line 501
    if-nez v4, :cond_18

    .line 502
    .line 503
    :cond_15
    invoke-interface {v3}, Ljava/lang/Iterable;->iterator()Ljava/util/Iterator;

    .line 504
    .line 505
    .line 506
    move-result-object v3

    .line 507
    :cond_16
    invoke-interface {v3}, Ljava/util/Iterator;->hasNext()Z

    .line 508
    .line 509
    .line 510
    move-result v4

    .line 511
    if-eqz v4, :cond_18

    .line 512
    .line 513
    invoke-interface {v3}, Ljava/util/Iterator;->next()Ljava/lang/Object;

    .line 514
    .line 515
    .line 516
    move-result-object v4

    .line 517
    check-cast v4, Lcom/dsh/mobile/TaskKeepAliveService$SessionState;

    .line 518
    .line 519
    invoke-virtual {v4}, Lcom/dsh/mobile/TaskKeepAliveService$SessionState;->getRunning()Z

    .line 520
    .line 521
    .line 522
    move-result v5

    .line 523
    if-nez v5, :cond_17

    .line 524
    .line 525
    invoke-virtual {v4}, Lcom/dsh/mobile/TaskKeepAliveService$SessionState;->getPending()Ljava/lang/String;

    .line 526
    .line 527
    .line 528
    move-result-object v4

    .line 529
    if-eqz v4, :cond_16

    .line 530
    .line 531
    :cond_17
    const/4 v11, 0x1

    .line 532
    goto :goto_a

    .line 533
    :cond_18
    const/4 v11, 0x0

    .line 534
    :goto_a
    iget-object v3, v0, Lcom/dsh/mobile/TaskKeepAliveService;->states:Ljava/util/Map;

    .line 535
    .line 536
    invoke-interface {v3}, Ljava/util/Map;->values()Ljava/util/Collection;

    .line 537
    .line 538
    .line 539
    move-result-object v3

    .line 540
    if-eqz v3, :cond_19

    .line 541
    .line 542
    invoke-interface {v3}, Ljava/util/Collection;->isEmpty()Z

    .line 543
    .line 544
    .line 545
    move-result v4

    .line 546
    if-eqz v4, :cond_19

    .line 547
    .line 548
    const/4 v4, 0x0

    .line 549
    goto :goto_b

    .line 550
    :cond_19
    invoke-interface {v3}, Ljava/lang/Iterable;->iterator()Ljava/util/Iterator;

    .line 551
    .line 552
    .line 553
    move-result-object v3

    .line 554
    const/4 v4, 0x0

    .line 555
    :cond_1a
    invoke-interface {v3}, Ljava/util/Iterator;->hasNext()Z

    .line 556
    .line 557
    .line 558
    move-result v5

    .line 559
    if-eqz v5, :cond_1b

    .line 560
    .line 561
    invoke-interface {v3}, Ljava/util/Iterator;->next()Ljava/lang/Object;

    .line 562
    .line 563
    .line 564
    move-result-object v5

    .line 565
    check-cast v5, Lcom/dsh/mobile/TaskKeepAliveService$SessionState;

    .line 566
    .line 567
    invoke-virtual {v5}, Lcom/dsh/mobile/TaskKeepAliveService$SessionState;->getRunning()Z

    .line 568
    .line 569
    .line 570
    move-result v6

    .line 571
    if-eqz v6, :cond_1a

    .line 572
    .line 573
    invoke-virtual {v5}, Lcom/dsh/mobile/TaskKeepAliveService$SessionState;->getPending()Ljava/lang/String;

    .line 574
    .line 575
    .line 576
    move-result-object v5

    .line 577
    if-nez v5, :cond_1a

    .line 578
    .line 579
    add-int/lit8 v4, v4, 0x1

    .line 580
    .line 581
    if-gez v4, :cond_1a

    .line 582
    .line 583
    invoke-static {}, Lq20;->k()V

    .line 584
    .line 585
    .line 586
    const/16 v16, 0x0

    .line 587
    .line 588
    throw v16

    .line 589
    :cond_1b
    :goto_b
    invoke-direct {v0}, Lcom/dsh/mobile/TaskKeepAliveService;->publishSnapshot()V

    .line 590
    .line 591
    .line 592
    iget-wide v5, v0, Lcom/dsh/mobile/TaskKeepAliveService;->generation:J

    .line 593
    .line 594
    sget-boolean v3, Lcom/dsh/mobile/TaskKeepAliveService;->foregroundState:Z

    .line 595
    .line 596
    invoke-interface/range {p4 .. p4}, Ljava/util/List;->size()I

    .line 597
    .line 598
    .line 599
    move-result v7

    .line 600
    new-instance v8, Ljava/lang/StringBuilder;

    .line 601
    .line 602
    const-string v10, "\u672c\u8f6e\u7ed3\u679c gen="

    .line 603
    .line 604
    invoke-direct {v8, v10}, Ljava/lang/StringBuilder;-><init>(Ljava/lang/String;)V

    .line 605
    .line 606
    .line 607
    invoke-virtual {v8, v1, v2}, Ljava/lang/StringBuilder;->append(J)Ljava/lang/StringBuilder;

    .line 608
    .line 609
    .line 610
    const-string v1, "/"

    .line 611
    .line 612
    invoke-virtual {v8, v1}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 613
    .line 614
    .line 615
    invoke-virtual {v8, v5, v6}, Ljava/lang/StringBuilder;->append(J)Ljava/lang/StringBuilder;

    .line 616
    .line 617
    .line 618
    const-string v1, " fg="

    .line 619
    .line 620
    invoke-virtual {v8, v1}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 621
    .line 622
    .line 623
    invoke-virtual {v8, v3}, Ljava/lang/StringBuilder;->append(Z)Ljava/lang/StringBuilder;

    .line 624
    .line 625
    .line 626
    const-string v1, " events="

    .line 627
    .line 628
    invoke-virtual {v8, v1}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 629
    .line 630
    .line 631
    invoke-virtual {v8, v7}, Ljava/lang/StringBuilder;->append(I)Ljava/lang/StringBuilder;

    .line 632
    .line 633
    .line 634
    const-string v1, " busy="

    .line 635
    .line 636
    invoke-virtual {v8, v1}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 637
    .line 638
    .line 639
    invoke-virtual {v8, v11}, Ljava/lang/StringBuilder;->append(Z)Ljava/lang/StringBuilder;

    .line 640
    .line 641
    .line 642
    const-string v1, " running="

    .line 643
    .line 644
    invoke-virtual {v8, v1}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 645
    .line 646
    .line 647
    invoke-virtual {v8, v4}, Ljava/lang/StringBuilder;->append(I)Ljava/lang/StringBuilder;

    .line 648
    .line 649
    .line 650
    invoke-virtual {v8}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    .line 651
    .line 652
    .line 653
    move-result-object v1

    .line 654
    invoke-static {v1}, Lcom/dsh/mobile/TaskKeepAliveServiceKt;->access$notifyDebugNote(Ljava/lang/String;)V

    .line 655
    .line 656
    .line 657
    new-instance v1, Ljava/util/HashSet;

    .line 658
    .line 659
    invoke-direct {v1}, Ljava/util/HashSet;-><init>()V

    .line 660
    .line 661
    .line 662
    new-instance v2, Ljava/util/ArrayList;

    .line 663
    .line 664
    invoke-direct {v2}, Ljava/util/ArrayList;-><init>()V

    .line 665
    .line 666
    .line 667
    invoke-interface/range {p4 .. p4}, Ljava/lang/Iterable;->iterator()Ljava/util/Iterator;

    .line 668
    .line 669
    .line 670
    move-result-object v3

    .line 671
    :cond_1c
    :goto_c
    invoke-interface {v3}, Ljava/util/Iterator;->hasNext()Z

    .line 672
    .line 673
    .line 674
    move-result v5

    .line 675
    if-eqz v5, :cond_1d

    .line 676
    .line 677
    invoke-interface {v3}, Ljava/util/Iterator;->next()Ljava/lang/Object;

    .line 678
    .line 679
    .line 680
    move-result-object v5

    .line 681
    move-object v6, v5

    .line 682
    check-cast v6, Lcom/dsh/mobile/TaskKeepAliveService$MonitorEvent;

    .line 683
    .line 684
    invoke-virtual {v6}, Lcom/dsh/mobile/TaskKeepAliveService$MonitorEvent;->getScope()Ljava/lang/String;

    .line 685
    .line 686
    .line 687
    move-result-object v7

    .line 688
    invoke-virtual {v6}, Lcom/dsh/mobile/TaskKeepAliveService$MonitorEvent;->getSessionId()Ljava/lang/String;

    .line 689
    .line 690
    .line 691
    move-result-object v8

    .line 692
    invoke-virtual {v6}, Lcom/dsh/mobile/TaskKeepAliveService$MonitorEvent;->getKind()Lcom/dsh/mobile/TaskKeepAliveService$EventKind;

    .line 693
    .line 694
    .line 695
    move-result-object v6

    .line 696
    new-instance v10, Ljava/lang/StringBuilder;

    .line 697
    .line 698
    invoke-direct {v10}, Ljava/lang/StringBuilder;-><init>()V

    .line 699
    .line 700
    .line 701
    invoke-virtual {v10, v7}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 702
    .line 703
    .line 704
    invoke-virtual {v10, v9}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 705
    .line 706
    .line 707
    invoke-virtual {v10, v8}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 708
    .line 709
    .line 710
    invoke-virtual {v10, v9}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 711
    .line 712
    .line 713
    invoke-virtual {v10, v6}, Ljava/lang/StringBuilder;->append(Ljava/lang/Object;)Ljava/lang/StringBuilder;

    .line 714
    .line 715
    .line 716
    invoke-virtual {v10}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    .line 717
    .line 718
    .line 719
    move-result-object v6

    .line 720
    invoke-virtual {v1, v6}, Ljava/util/HashSet;->add(Ljava/lang/Object;)Z

    .line 721
    .line 722
    .line 723
    move-result v6

    .line 724
    if-eqz v6, :cond_1c

    .line 725
    .line 726
    invoke-virtual {v2, v5}, Ljava/util/ArrayList;->add(Ljava/lang/Object;)Z

    .line 727
    .line 728
    .line 729
    goto :goto_c

    .line 730
    :cond_1d
    new-instance v1, Lcom/dsh/mobile/TaskKeepAliveService$applyPollResult$$inlined$sortedByDescending$1;

    .line 731
    .line 732
    invoke-direct {v1}, Lcom/dsh/mobile/TaskKeepAliveService$applyPollResult$$inlined$sortedByDescending$1;-><init>()V

    .line 733
    .line 734
    .line 735
    invoke-static {v2, v1}, Lp20;->Q(Ljava/util/Collection;Ljava/util/Comparator;)Ljava/util/List;

    .line 736
    .line 737
    .line 738
    move-result-object v1

    .line 739
    invoke-interface {v1}, Ljava/util/List;->iterator()Ljava/util/Iterator;

    .line 740
    .line 741
    .line 742
    move-result-object v1

    .line 743
    :goto_d
    invoke-interface {v1}, Ljava/util/Iterator;->hasNext()Z

    .line 744
    .line 745
    .line 746
    move-result v2

    .line 747
    if-eqz v2, :cond_1f

    .line 748
    .line 749
    invoke-interface {v1}, Ljava/util/Iterator;->next()Ljava/lang/Object;

    .line 750
    .line 751
    .line 752
    move-result-object v2

    .line 753
    check-cast v2, Lcom/dsh/mobile/TaskKeepAliveService$MonitorEvent;

    .line 754
    .line 755
    invoke-virtual {v2}, Lcom/dsh/mobile/TaskKeepAliveService$MonitorEvent;->getKind()Lcom/dsh/mobile/TaskKeepAliveService$EventKind;

    .line 756
    .line 757
    .line 758
    move-result-object v3

    .line 759
    sget-object v5, Lcom/dsh/mobile/TaskKeepAliveService$EventKind;->PENDING:Lcom/dsh/mobile/TaskKeepAliveService$EventKind;

    .line 760
    .line 761
    if-eq v3, v5, :cond_1e

    .line 762
    .line 763
    invoke-virtual {v2}, Lcom/dsh/mobile/TaskKeepAliveService$MonitorEvent;->getScope()Ljava/lang/String;

    .line 764
    .line 765
    .line 766
    move-result-object v3

    .line 767
    invoke-virtual {v2}, Lcom/dsh/mobile/TaskKeepAliveService$MonitorEvent;->getSessionId()Ljava/lang/String;

    .line 768
    .line 769
    .line 770
    move-result-object v5

    .line 771
    new-instance v6, Ljava/lang/StringBuilder;

    .line 772
    .line 773
    invoke-direct {v6}, Ljava/lang/StringBuilder;-><init>()V

    .line 774
    .line 775
    .line 776
    invoke-virtual {v6, v3}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 777
    .line 778
    .line 779
    invoke-virtual {v6, v9}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 780
    .line 781
    .line 782
    invoke-virtual {v6, v5}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 783
    .line 784
    .line 785
    invoke-virtual {v6}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    .line 786
    .line 787
    .line 788
    move-result-object v3

    .line 789
    move-object/from16 v5, p11

    .line 790
    .line 791
    invoke-interface {v5, v3}, Ljava/util/Set;->contains(Ljava/lang/Object;)Z

    .line 792
    .line 793
    .line 794
    move-result v3

    .line 795
    if-eqz v3, :cond_1e

    .line 796
    .line 797
    invoke-virtual {v2}, Lcom/dsh/mobile/TaskKeepAliveService$MonitorEvent;->getKind()Lcom/dsh/mobile/TaskKeepAliveService$EventKind;

    .line 798
    .line 799
    .line 800
    move-result-object v3

    .line 801
    invoke-virtual {v2}, Lcom/dsh/mobile/TaskKeepAliveService$MonitorEvent;->getSessionId()Ljava/lang/String;

    .line 802
    .line 803
    .line 804
    move-result-object v2

    .line 805
    const/16 v6, 0x8

    .line 806
    .line 807
    invoke-static {v6, v2}, Lrq2;->Q(ILjava/lang/String;)Ljava/lang/String;

    .line 808
    .line 809
    .line 810
    move-result-object v2

    .line 811
    new-instance v6, Ljava/lang/StringBuilder;

    .line 812
    .line 813
    const-string v7, "\u8fb9\u6cbf "

    .line 814
    .line 815
    invoke-direct {v6, v7}, Ljava/lang/StringBuilder;-><init>(Ljava/lang/String;)V

    .line 816
    .line 817
    .line 818
    invoke-virtual {v6, v3}, Ljava/lang/StringBuilder;->append(Ljava/lang/Object;)Ljava/lang/StringBuilder;

    .line 819
    .line 820
    .line 821
    const-string v3, " \u4f1a\u8bdd="

    .line 822
    .line 823
    invoke-virtual {v6, v3}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 824
    .line 825
    .line 826
    invoke-virtual {v6, v2}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 827
    .line 828
    .line 829
    const-string v2, " \u5df2\u88ab\u8bfb\u8fc7\uff0c\u4e0d\u518d\u63d0\u9192"

    .line 830
    .line 831
    invoke-virtual {v6, v2}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 832
    .line 833
    .line 834
    invoke-virtual {v6}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    .line 835
    .line 836
    .line 837
    move-result-object v2

    .line 838
    invoke-static {v2}, Lcom/dsh/mobile/TaskKeepAliveServiceKt;->access$notifyDebugNote(Ljava/lang/String;)V

    .line 839
    .line 840
    .line 841
    goto :goto_d

    .line 842
    :cond_1e
    invoke-direct {v0, v2}, Lcom/dsh/mobile/TaskKeepAliveService;->deliver(Lcom/dsh/mobile/TaskKeepAliveService$MonitorEvent;)V

    .line 843
    .line 844
    .line 845
    goto :goto_d

    .line 846
    :cond_1f
    sget-object v1, Lcom/dsh/mobile/TaskKeepAliveService;->Companion:Lcom/dsh/mobile/TaskKeepAliveService$Companion;

    .line 847
    .line 848
    move-object/from16 v2, p12

    .line 849
    .line 850
    invoke-virtual {v1, v0, v2}, Lcom/dsh/mobile/TaskKeepAliveService$Companion;->clearStaleTaskNotifications(Landroid/content/Context;Ljava/util/Set;)V

    .line 851
    .line 852
    .line 853
    iget-object v1, v0, Lcom/dsh/mobile/TaskKeepAliveService;->states:Ljava/util/Map;

    .line 854
    .line 855
    invoke-interface {v1}, Ljava/util/Map;->values()Ljava/util/Collection;

    .line 856
    .line 857
    .line 858
    move-result-object v1

    .line 859
    if-eqz v1, :cond_20

    .line 860
    .line 861
    invoke-interface {v1}, Ljava/util/Collection;->isEmpty()Z

    .line 862
    .line 863
    .line 864
    move-result v2

    .line 865
    if-eqz v2, :cond_20

    .line 866
    .line 867
    const/4 v2, 0x0

    .line 868
    goto :goto_e

    .line 869
    :cond_20
    invoke-interface {v1}, Ljava/lang/Iterable;->iterator()Ljava/util/Iterator;

    .line 870
    .line 871
    .line 872
    move-result-object v1

    .line 873
    const/4 v2, 0x0

    .line 874
    :cond_21
    invoke-interface {v1}, Ljava/util/Iterator;->hasNext()Z

    .line 875
    .line 876
    .line 877
    move-result v3

    .line 878
    if-eqz v3, :cond_22

    .line 879
    .line 880
    invoke-interface {v1}, Ljava/util/Iterator;->next()Ljava/lang/Object;

    .line 881
    .line 882
    .line 883
    move-result-object v3

    .line 884
    check-cast v3, Lcom/dsh/mobile/TaskKeepAliveService$SessionState;

    .line 885
    .line 886
    invoke-virtual {v3}, Lcom/dsh/mobile/TaskKeepAliveService$SessionState;->getPending()Ljava/lang/String;

    .line 887
    .line 888
    .line 889
    move-result-object v3

    .line 890
    if-eqz v3, :cond_21

    .line 891
    .line 892
    add-int/lit8 v2, v2, 0x1

    .line 893
    .line 894
    if-gez v2, :cond_21

    .line 895
    .line 896
    invoke-static {}, Lq20;->k()V

    .line 897
    .line 898
    .line 899
    const/16 v16, 0x0

    .line 900
    .line 901
    throw v16

    .line 902
    :cond_22
    :goto_e
    const/4 v1, 0x4

    .line 903
    const/4 v3, 0x0

    .line 904
    const/4 v5, 0x0

    .line 905
    move-object/from16 p1, v0

    .line 906
    .line 907
    move/from16 p5, v1

    .line 908
    .line 909
    move/from16 p3, v2

    .line 910
    .line 911
    move-object/from16 p6, v3

    .line 912
    .line 913
    move/from16 p2, v4

    .line 914
    .line 915
    move/from16 p4, v5

    .line 916
    .line 917
    invoke-static/range {p1 .. p6}, Lcom/dsh/mobile/TaskKeepAliveService;->updateForegroundNotification$default(Lcom/dsh/mobile/TaskKeepAliveService;IIZILjava/lang/Object;)V

    .line 918
    .line 919
    .line 920
    sget-object v1, Lcom/dsh/mobile/TaskKeepAliveService;->Companion:Lcom/dsh/mobile/TaskKeepAliveService$Companion;

    .line 921
    .line 922
    invoke-static {v1, v0}, Lcom/dsh/mobile/TaskKeepAliveService$Companion;->access$reconcileGroupSummaries(Lcom/dsh/mobile/TaskKeepAliveService$Companion;Landroid/content/Context;)V

    .line 923
    .line 924
    .line 925
    iget-object v1, v0, Lcom/dsh/mobile/TaskKeepAliveService;->states:Ljava/util/Map;

    .line 926
    .line 927
    invoke-interface {v1}, Ljava/util/Map;->values()Ljava/util/Collection;

    .line 928
    .line 929
    .line 930
    move-result-object v1

    .line 931
    if-eqz v1, :cond_23

    .line 932
    .line 933
    invoke-interface {v1}, Ljava/util/Collection;->isEmpty()Z

    .line 934
    .line 935
    .line 936
    move-result v2

    .line 937
    if-eqz v2, :cond_23

    .line 938
    .line 939
    const/4 v6, 0x0

    .line 940
    goto :goto_f

    .line 941
    :cond_23
    invoke-interface {v1}, Ljava/lang/Iterable;->iterator()Ljava/util/Iterator;

    .line 942
    .line 943
    .line 944
    move-result-object v1

    .line 945
    const/4 v6, 0x0

    .line 946
    :cond_24
    invoke-interface {v1}, Ljava/util/Iterator;->hasNext()Z

    .line 947
    .line 948
    .line 949
    move-result v2

    .line 950
    if-eqz v2, :cond_25

    .line 951
    .line 952
    invoke-interface {v1}, Ljava/util/Iterator;->next()Ljava/lang/Object;

    .line 953
    .line 954
    .line 955
    move-result-object v2

    .line 956
    check-cast v2, Lcom/dsh/mobile/TaskKeepAliveService$SessionState;

    .line 957
    .line 958
    invoke-virtual {v2}, Lcom/dsh/mobile/TaskKeepAliveService$SessionState;->getPending()Ljava/lang/String;

    .line 959
    .line 960
    .line 961
    move-result-object v2

    .line 962
    if-eqz v2, :cond_24

    .line 963
    .line 964
    add-int/lit8 v6, v6, 0x1

    .line 965
    .line 966
    if-gez v6, :cond_24

    .line 967
    .line 968
    invoke-static {}, Lq20;->k()V

    .line 969
    .line 970
    .line 971
    const/16 v16, 0x0

    .line 972
    .line 973
    throw v16

    .line 974
    :cond_25
    :goto_f
    invoke-direct {v0, v4, v6}, Lcom/dsh/mobile/TaskKeepAliveService;->writeWidgetSnapshot(II)V

    .line 975
    .line 976
    .line 977
    invoke-direct {v0, v11}, Lcom/dsh/mobile/TaskKeepAliveService;->continuePolling(Z)V

    .line 978
    .line 979
    .line 980
    return-void
.end method

.method private static final applyPollResult$lambda$2(Ljava/lang/String;Ljava/util/Map;Ljava/lang/String;)Z
    .locals 1

    .line 1
    invoke-virtual {p2}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    const/4 v0, 0x0

    .line 5
    invoke-static {p2, p0, v0}, Lzq2;->o(Ljava/lang/String;Ljava/lang/String;Z)Z

    .line 6
    .line 7
    .line 8
    move-result p0

    .line 9
    if-eqz p0, :cond_0

    .line 10
    .line 11
    invoke-interface {p1, p2}, Ljava/util/Map;->containsKey(Ljava/lang/Object;)Z

    .line 12
    .line 13
    .line 14
    move-result p0

    .line 15
    if-nez p0, :cond_0

    .line 16
    .line 17
    const/4 p0, 0x1

    .line 18
    return p0

    .line 19
    :cond_0
    return v0
.end method

.method public static synthetic b(Lcom/dsh/mobile/TaskKeepAliveService;Lcom/dsh/mobile/TaskKeepAliveService$TargetConfig;)V
    .locals 0

    .line 1
    invoke-static {p0, p1}, Lcom/dsh/mobile/TaskKeepAliveService;->ensureLiveThreads$lambda$0(Lcom/dsh/mobile/TaskKeepAliveService;Lcom/dsh/mobile/TaskKeepAliveService$TargetConfig;)V

    .line 2
    .line 3
    .line 4
    return-void
.end method

.method private final bannerDetailOf(Lorg/json/JSONObject;)Ljava/lang/String;
    .locals 3

    .line 1
    const/4 p0, 0x0

    .line 2
    if-nez p1, :cond_0

    .line 3
    .line 4
    return-object p0

    .line 5
    :cond_0
    const-string v0, "role"

    .line 6
    .line 7
    invoke-virtual {p1, v0}, Lorg/json/JSONObject;->optString(Ljava/lang/String;)Ljava/lang/String;

    .line 8
    .line 9
    .line 10
    move-result-object v0

    .line 11
    const-string v1, "assistant"

    .line 12
    .line 13
    invoke-static {v0, v1}, Lag1;->b(Ljava/lang/Object;Ljava/lang/Object;)Z

    .line 14
    .line 15
    .line 16
    move-result v0

    .line 17
    if-nez v0, :cond_1

    .line 18
    .line 19
    return-object p0

    .line 20
    :cond_1
    const-string v0, "text"

    .line 21
    .line 22
    invoke-virtual {p1, v0}, Lorg/json/JSONObject;->optString(Ljava/lang/String;)Ljava/lang/String;

    .line 23
    .line 24
    .line 25
    move-result-object p1

    .line 26
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 27
    .line 28
    .line 29
    const-string v0, "```[\\s\\S]*?```"

    .line 30
    .line 31
    invoke-static {v0}, Ljava/util/regex/Pattern;->compile(Ljava/lang/String;)Ljava/util/regex/Pattern;

    .line 32
    .line 33
    .line 34
    move-result-object v0

    .line 35
    invoke-virtual {v0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 36
    .line 37
    .line 38
    invoke-virtual {v0, p1}, Ljava/util/regex/Pattern;->matcher(Ljava/lang/CharSequence;)Ljava/util/regex/Matcher;

    .line 39
    .line 40
    .line 41
    move-result-object p1

    .line 42
    const-string v0, " "

    .line 43
    .line 44
    invoke-virtual {p1, v0}, Ljava/util/regex/Matcher;->replaceAll(Ljava/lang/String;)Ljava/lang/String;

    .line 45
    .line 46
    .line 47
    move-result-object p1

    .line 48
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 49
    .line 50
    .line 51
    const-string v1, "[#>*_`~\\[\\]]"

    .line 52
    .line 53
    invoke-static {v1}, Ljava/util/regex/Pattern;->compile(Ljava/lang/String;)Ljava/util/regex/Pattern;

    .line 54
    .line 55
    .line 56
    move-result-object v1

    .line 57
    invoke-virtual {v1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 58
    .line 59
    .line 60
    const-string v2, ""

    .line 61
    .line 62
    invoke-virtual {v1, p1}, Ljava/util/regex/Pattern;->matcher(Ljava/lang/CharSequence;)Ljava/util/regex/Matcher;

    .line 63
    .line 64
    .line 65
    move-result-object p1

    .line 66
    invoke-virtual {p1, v2}, Ljava/util/regex/Matcher;->replaceAll(Ljava/lang/String;)Ljava/lang/String;

    .line 67
    .line 68
    .line 69
    move-result-object p1

    .line 70
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 71
    .line 72
    .line 73
    const-string v1, "\\s+"

    .line 74
    .line 75
    invoke-static {v1}, Ljava/util/regex/Pattern;->compile(Ljava/lang/String;)Ljava/util/regex/Pattern;

    .line 76
    .line 77
    .line 78
    move-result-object v1

    .line 79
    invoke-virtual {v1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 80
    .line 81
    .line 82
    invoke-virtual {v1, p1}, Ljava/util/regex/Pattern;->matcher(Ljava/lang/CharSequence;)Ljava/util/regex/Matcher;

    .line 83
    .line 84
    .line 85
    move-result-object p1

    .line 86
    invoke-virtual {p1, v0}, Ljava/util/regex/Matcher;->replaceAll(Ljava/lang/String;)Ljava/lang/String;

    .line 87
    .line 88
    .line 89
    move-result-object p1

    .line 90
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 91
    .line 92
    .line 93
    invoke-static {p1}, Lrq2;->R(Ljava/lang/CharSequence;)Ljava/lang/CharSequence;

    .line 94
    .line 95
    .line 96
    move-result-object p1

    .line 97
    invoke-virtual {p1}, Ljava/lang/Object;->toString()Ljava/lang/String;

    .line 98
    .line 99
    .line 100
    move-result-object p1

    .line 101
    invoke-interface {p1}, Ljava/lang/CharSequence;->length()I

    .line 102
    .line 103
    .line 104
    move-result v0

    .line 105
    if-nez v0, :cond_2

    .line 106
    .line 107
    return-object p0

    .line 108
    :cond_2
    invoke-virtual {p1}, Ljava/lang/String;->length()I

    .line 109
    .line 110
    .line 111
    move-result p0

    .line 112
    const/16 v0, 0x78

    .line 113
    .line 114
    if-le p0, v0, :cond_3

    .line 115
    .line 116
    invoke-static {v0, p1}, Lrq2;->Q(ILjava/lang/String;)Ljava/lang/String;

    .line 117
    .line 118
    .line 119
    move-result-object p0

    .line 120
    const-string p1, "\u2026"

    .line 121
    .line 122
    invoke-virtual {p0, p1}, Ljava/lang/String;->concat(Ljava/lang/String;)Ljava/lang/String;

    .line 123
    .line 124
    .line 125
    move-result-object p0

    .line 126
    return-object p0

    .line 127
    :cond_3
    return-object p1
.end method

.method private final beginMonitoring()V
    .locals 1

    .line 1
    const/4 v0, 0x1

    .line 2
    iput-boolean v0, p0, Lcom/dsh/mobile/TaskKeepAliveService;->polling:Z

    .line 3
    .line 4
    invoke-direct {p0}, Lcom/dsh/mobile/TaskKeepAliveService;->poll()V

    .line 5
    .line 6
    .line 7
    invoke-direct {p0}, Lcom/dsh/mobile/TaskKeepAliveService;->ensureLiveThreads()V

    .line 8
    .line 9
    .line 10
    return-void
.end method

.method private final buildForegroundNotification(II)Landroid/app/Notification;
    .locals 16

    .line 1
    move-object/from16 v0, p0

    .line 2
    .line 3
    move/from16 v2, p1

    .line 4
    .line 5
    move/from16 v3, p2

    .line 6
    .line 7
    sget-object v1, Lcom/dsh/mobile/TaskKeepAliveService;->Companion:Lcom/dsh/mobile/TaskKeepAliveService$Companion;

    .line 8
    .line 9
    invoke-virtual {v1, v0}, Lcom/dsh/mobile/TaskKeepAliveService$Companion;->l10n$com_dsh_mobile_app_directRelease(Landroid/content/Context;)Landroid/content/Context;

    .line 10
    .line 11
    .line 12
    move-result-object v4

    .line 13
    invoke-direct/range {p0 .. p2}, Lcom/dsh/mobile/TaskKeepAliveService;->liveUpdateUsable(II)Z

    .line 14
    .line 15
    .line 16
    move-result v7

    .line 17
    const/4 v8, 0x0

    .line 18
    const/4 v9, 0x1

    .line 19
    if-eqz v7, :cond_0

    .line 20
    .line 21
    add-int v5, v2, v3

    .line 22
    .line 23
    if-gtz v5, :cond_0

    .line 24
    .line 25
    invoke-direct {v0}, Lcom/dsh/mobile/TaskKeepAliveService;->inFinishedWindow()Z

    .line 26
    .line 27
    .line 28
    move-result v5

    .line 29
    if-eqz v5, :cond_0

    .line 30
    .line 31
    move v10, v9

    .line 32
    goto :goto_0

    .line 33
    :cond_0
    move v10, v8

    .line 34
    :goto_0
    add-int v5, v2, v3

    .line 35
    .line 36
    const-string v11, ""

    .line 37
    .line 38
    if-gtz v5, :cond_1

    .line 39
    .line 40
    invoke-static {v1, v4}, Lcom/dsh/mobile/TaskKeepAliveService$Companion;->access$disconnectLine(Lcom/dsh/mobile/TaskKeepAliveService$Companion;Landroid/content/Context;)Ljava/lang/String;

    .line 41
    .line 42
    .line 43
    move-result-object v5

    .line 44
    goto :goto_1

    .line 45
    :cond_1
    move-object v5, v11

    .line 46
    :goto_1
    if-eqz v7, :cond_2

    .line 47
    .line 48
    invoke-static {v1, v0}, Lcom/dsh/mobile/TaskKeepAliveService$Companion;->access$liveChannelId(Lcom/dsh/mobile/TaskKeepAliveService$Companion;Landroid/content/Context;)Ljava/lang/String;

    .line 49
    .line 50
    .line 51
    move-result-object v6

    .line 52
    goto :goto_2

    .line 53
    :cond_2
    invoke-static {v1, v0}, Lcom/dsh/mobile/TaskKeepAliveService$Companion;->access$keepaliveChannelId(Lcom/dsh/mobile/TaskKeepAliveService$Companion;Landroid/content/Context;)Ljava/lang/String;

    .line 54
    .line 55
    .line 56
    move-result-object v6

    .line 57
    :goto_2
    sget v12, Landroid/os/Build$VERSION;->SDK_INT:I

    .line 58
    .line 59
    const/16 v13, 0x1a

    .line 60
    .line 61
    if-lt v12, v13, :cond_3

    .line 62
    .line 63
    invoke-static {}, Lo50;->t()V

    .line 64
    .line 65
    .line 66
    invoke-static {v0, v6}, Lta2;->e(Lcom/dsh/mobile/TaskKeepAliveService;Ljava/lang/String;)Landroid/app/Notification$Builder;

    .line 67
    .line 68
    .line 69
    move-result-object v6

    .line 70
    :goto_3
    move-object v12, v6

    .line 71
    goto :goto_4

    .line 72
    :cond_3
    new-instance v6, Landroid/app/Notification$Builder;

    .line 73
    .line 74
    invoke-direct {v6, v0}, Landroid/app/Notification$Builder;-><init>(Landroid/content/Context;)V

    .line 75
    .line 76
    .line 77
    goto :goto_3

    .line 78
    :goto_4
    sget-boolean v6, Lcom/dsh/mobile/TaskKeepAliveService;->liveStatusStale:Z

    .line 79
    .line 80
    if-eqz v6, :cond_5

    .line 81
    .line 82
    sget v5, Lcom/dsh/mobile/R$string;->live_status_stale:I

    .line 83
    .line 84
    invoke-virtual {v4, v5}, Landroid/content/Context;->getString(I)Ljava/lang/String;

    .line 85
    .line 86
    .line 87
    move-result-object v5

    .line 88
    :cond_4
    :goto_5
    move-object v2, v4

    .line 89
    :goto_6
    move-object v4, v5

    .line 90
    goto :goto_7

    .line 91
    :cond_5
    if-eqz v10, :cond_7

    .line 92
    .line 93
    iget-boolean v5, v0, Lcom/dsh/mobile/TaskKeepAliveService;->liveFinishedFailed:Z

    .line 94
    .line 95
    if-eqz v5, :cond_6

    .line 96
    .line 97
    sget v5, Lcom/dsh/mobile/R$string;->notify_failed_title:I

    .line 98
    .line 99
    invoke-virtual {v4, v5}, Landroid/content/Context;->getString(I)Ljava/lang/String;

    .line 100
    .line 101
    .line 102
    move-result-object v5

    .line 103
    goto :goto_5

    .line 104
    :cond_6
    iget-wide v5, v0, Lcom/dsh/mobile/TaskKeepAliveService;->liveFinishedElapsed:J

    .line 105
    .line 106
    invoke-static {v1, v4, v5, v6}, Lcom/dsh/mobile/TaskKeepAliveService$Companion;->access$finishedText(Lcom/dsh/mobile/TaskKeepAliveService$Companion;Landroid/content/Context;J)Ljava/lang/String;

    .line 107
    .line 108
    .line 109
    move-result-object v5

    .line 110
    goto :goto_5

    .line 111
    :cond_7
    invoke-virtual {v5}, Ljava/lang/String;->length()I

    .line 112
    .line 113
    .line 114
    move-result v6

    .line 115
    if-gtz v6, :cond_4

    .line 116
    .line 117
    if-eqz v7, :cond_8

    .line 118
    .line 119
    sget-object v5, Lcom/dsh/mobile/TaskKeepAliveService;->liveIslandLine:Ljava/lang/String;

    .line 120
    .line 121
    invoke-virtual {v5}, Ljava/lang/String;->length()I

    .line 122
    .line 123
    .line 124
    move-result v5

    .line 125
    if-lez v5, :cond_8

    .line 126
    .line 127
    sget-object v5, Lcom/dsh/mobile/TaskKeepAliveService;->liveIslandLine:Ljava/lang/String;

    .line 128
    .line 129
    goto :goto_5

    .line 130
    :cond_8
    sget-boolean v5, Lcom/dsh/mobile/TaskKeepAliveService;->livePrivacy:Z

    .line 131
    .line 132
    if-eqz v5, :cond_9

    .line 133
    .line 134
    invoke-static {v1, v0}, Lcom/dsh/mobile/TaskKeepAliveService$Companion;->access$isKeyguardLocked(Lcom/dsh/mobile/TaskKeepAliveService$Companion;Landroid/content/Context;)Z

    .line 135
    .line 136
    .line 137
    move-result v5

    .line 138
    if-eqz v5, :cond_9

    .line 139
    .line 140
    invoke-static {v1, v4, v2, v3}, Lcom/dsh/mobile/TaskKeepAliveService$Companion;->access$overviewText(Lcom/dsh/mobile/TaskKeepAliveService$Companion;Landroid/content/Context;II)Ljava/lang/String;

    .line 141
    .line 142
    .line 143
    move-result-object v5

    .line 144
    goto :goto_5

    .line 145
    :cond_9
    sget-object v5, Lcom/dsh/mobile/TaskKeepAliveService;->liveRunningTitle:Ljava/lang/String;

    .line 146
    .line 147
    sget-object v6, Lcom/dsh/mobile/TaskKeepAliveService;->livePendingTitle:Ljava/lang/String;

    .line 148
    .line 149
    move v15, v3

    .line 150
    move v3, v2

    .line 151
    move-object v2, v4

    .line 152
    move v4, v15

    .line 153
    invoke-static/range {v1 .. v6}, Lcom/dsh/mobile/TaskKeepAliveService$Companion;->access$liveBodyText(Lcom/dsh/mobile/TaskKeepAliveService$Companion;Landroid/content/Context;IILjava/lang/String;Ljava/lang/String;)Ljava/lang/String;

    .line 154
    .line 155
    .line 156
    move-result-object v5

    .line 157
    goto :goto_6

    .line 158
    :goto_7
    invoke-virtual {v4}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 159
    .line 160
    .line 161
    sget-object v3, Lcom/dsh/mobile/TaskKeepAliveService;->liveTitleOverride:Ljava/lang/String;

    .line 162
    .line 163
    invoke-virtual {v3}, Ljava/lang/String;->length()I

    .line 164
    .line 165
    .line 166
    move-result v3

    .line 167
    if-lez v3, :cond_a

    .line 168
    .line 169
    sget-object v3, Lcom/dsh/mobile/TaskKeepAliveService;->liveTitleOverride:Ljava/lang/String;

    .line 170
    .line 171
    goto :goto_8

    .line 172
    :cond_a
    sget v3, Lcom/dsh/mobile/R$string;->app_name:I

    .line 173
    .line 174
    invoke-virtual {v2, v3}, Landroid/content/Context;->getString(I)Ljava/lang/String;

    .line 175
    .line 176
    .line 177
    move-result-object v3

    .line 178
    invoke-virtual {v3}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 179
    .line 180
    .line 181
    :goto_8
    iget-object v5, v0, Lcom/dsh/mobile/TaskKeepAliveService;->configs:Ljava/util/List;

    .line 182
    .line 183
    invoke-interface {v5}, Ljava/util/List;->size()I

    .line 184
    .line 185
    .line 186
    move-result v5

    .line 187
    sput v5, Lcom/dsh/mobile/TaskKeepAliveService;->liveDeviceCount:I

    .line 188
    .line 189
    sget-object v5, Lcom/dsh/mobile/TaskKeepAliveService;->liveSubText:Ljava/lang/String;

    .line 190
    .line 191
    const-string v6, "devices"

    .line 192
    .line 193
    invoke-static {v5, v6}, Lag1;->b(Ljava/lang/Object;Ljava/lang/Object;)Z

    .line 194
    .line 195
    .line 196
    move-result v5

    .line 197
    if-eqz v5, :cond_b

    .line 198
    .line 199
    iget-object v5, v0, Lcom/dsh/mobile/TaskKeepAliveService;->configs:Ljava/util/List;

    .line 200
    .line 201
    invoke-interface {v5}, Ljava/util/Collection;->isEmpty()Z

    .line 202
    .line 203
    .line 204
    move-result v5

    .line 205
    if-nez v5, :cond_b

    .line 206
    .line 207
    sget v5, Lcom/dsh/mobile/R$string;->keepalive_subtext_devices:I

    .line 208
    .line 209
    iget-object v6, v0, Lcom/dsh/mobile/TaskKeepAliveService;->configs:Ljava/util/List;

    .line 210
    .line 211
    invoke-interface {v6}, Ljava/util/List;->size()I

    .line 212
    .line 213
    .line 214
    move-result v6

    .line 215
    invoke-static {v6}, Ljava/lang/Integer;->valueOf(I)Ljava/lang/Integer;

    .line 216
    .line 217
    .line 218
    move-result-object v6

    .line 219
    filled-new-array {v6}, [Ljava/lang/Object;

    .line 220
    .line 221
    .line 222
    move-result-object v6

    .line 223
    invoke-virtual {v2, v5, v6}, Landroid/content/Context;->getString(I[Ljava/lang/Object;)Ljava/lang/String;

    .line 224
    .line 225
    .line 226
    move-result-object v5

    .line 227
    invoke-virtual {v12, v5}, Landroid/app/Notification$Builder;->setSubText(Ljava/lang/CharSequence;)Landroid/app/Notification$Builder;

    .line 228
    .line 229
    .line 230
    :cond_b
    invoke-virtual {v12, v9}, Landroid/app/Notification$Builder;->setOnlyAlertOnce(Z)Landroid/app/Notification$Builder;

    .line 231
    .line 232
    .line 233
    invoke-virtual {v12, v3}, Landroid/app/Notification$Builder;->setContentTitle(Ljava/lang/CharSequence;)Landroid/app/Notification$Builder;

    .line 234
    .line 235
    .line 236
    move-result-object v3

    .line 237
    invoke-virtual {v3, v4}, Landroid/app/Notification$Builder;->setContentText(Ljava/lang/CharSequence;)Landroid/app/Notification$Builder;

    .line 238
    .line 239
    .line 240
    move-result-object v3

    .line 241
    sget v5, Lcom/dsh/mobile/R$drawable;->ic_stat_task:I

    .line 242
    .line 243
    invoke-virtual {v3, v5}, Landroid/app/Notification$Builder;->setSmallIcon(I)Landroid/app/Notification$Builder;

    .line 244
    .line 245
    .line 246
    move-result-object v3

    .line 247
    invoke-virtual {v3, v9}, Landroid/app/Notification$Builder;->setOngoing(Z)Landroid/app/Notification$Builder;

    .line 248
    .line 249
    .line 250
    move-result-object v3

    .line 251
    invoke-direct {v0}, Lcom/dsh/mobile/TaskKeepAliveService;->contentIntent()Landroid/app/PendingIntent;

    .line 252
    .line 253
    .line 254
    move-result-object v5

    .line 255
    invoke-virtual {v3, v5}, Landroid/app/Notification$Builder;->setContentIntent(Landroid/app/PendingIntent;)Landroid/app/Notification$Builder;

    .line 256
    .line 257
    .line 258
    sget-boolean v3, Lcom/dsh/mobile/TaskKeepAliveService;->liveActions:Z

    .line 259
    .line 260
    if-eqz v3, :cond_c

    .line 261
    .line 262
    const-string v3, "com.dsh.mobile.action.LIVE_OPEN"

    .line 263
    .line 264
    invoke-direct {v0, v3, v9}, Lcom/dsh/mobile/TaskKeepAliveService;->actionIntent(Ljava/lang/String;I)Landroid/app/PendingIntent;

    .line 265
    .line 266
    .line 267
    move-result-object v3

    .line 268
    if-eqz v3, :cond_c

    .line 269
    .line 270
    new-instance v5, Landroid/app/Notification$Action$Builder;

    .line 271
    .line 272
    sget v6, Lcom/dsh/mobile/R$string;->live_action_open:I

    .line 273
    .line 274
    invoke-virtual {v2, v6}, Landroid/content/Context;->getString(I)Ljava/lang/String;

    .line 275
    .line 276
    .line 277
    move-result-object v6

    .line 278
    const/4 v13, 0x0

    .line 279
    invoke-direct {v5, v13, v6, v3}, Landroid/app/Notification$Action$Builder;-><init>(Landroid/graphics/drawable/Icon;Ljava/lang/CharSequence;Landroid/app/PendingIntent;)V

    .line 280
    .line 281
    .line 282
    invoke-virtual {v5}, Landroid/app/Notification$Action$Builder;->build()Landroid/app/Notification$Action;

    .line 283
    .line 284
    .line 285
    move-result-object v3

    .line 286
    invoke-virtual {v12, v3}, Landroid/app/Notification$Builder;->addAction(Landroid/app/Notification$Action;)Landroid/app/Notification$Builder;

    .line 287
    .line 288
    .line 289
    :cond_c
    if-eqz v7, :cond_1b

    .line 290
    .line 291
    invoke-static {v1}, Lcom/dsh/mobile/TaskKeepAliveService$Companion;->access$getPromotedSetterMethod(Lcom/dsh/mobile/TaskKeepAliveService$Companion;)Ljava/lang/reflect/Method;

    .line 292
    .line 293
    .line 294
    move-result-object v1

    .line 295
    if-eqz v1, :cond_d

    .line 296
    .line 297
    :try_start_0
    sget-object v3, Ljava/lang/Boolean;->TRUE:Ljava/lang/Boolean;

    .line 298
    .line 299
    filled-new-array {v3}, [Ljava/lang/Object;

    .line 300
    .line 301
    .line 302
    move-result-object v3

    .line 303
    invoke-virtual {v1, v12, v3}, Ljava/lang/reflect/Method;->invoke(Ljava/lang/Object;[Ljava/lang/Object;)Ljava/lang/Object;
    :try_end_0
    .catchall {:try_start_0 .. :try_end_0} :catchall_0

    .line 304
    .line 305
    .line 306
    :catchall_0
    :cond_d
    if-nez v10, :cond_e

    .line 307
    .line 308
    sget-boolean v1, Lcom/dsh/mobile/TaskKeepAliveService;->liveStatusStale:Z

    .line 309
    .line 310
    if-nez v1, :cond_e

    .line 311
    .line 312
    sget-boolean v1, Lcom/dsh/mobile/TaskKeepAliveService;->liveStyleTimer:Z

    .line 313
    .line 314
    if-eqz v1, :cond_e

    .line 315
    .line 316
    iget-wide v5, v0, Lcom/dsh/mobile/TaskKeepAliveService;->liveStartedAt:J

    .line 317
    .line 318
    const-wide/16 v13, 0x0

    .line 319
    .line 320
    cmp-long v1, v5, v13

    .line 321
    .line 322
    if-eqz v1, :cond_e

    .line 323
    .line 324
    move v1, v9

    .line 325
    goto :goto_9

    .line 326
    :cond_e
    move v1, v8

    .line 327
    :goto_9
    invoke-virtual {v12, v1}, Landroid/app/Notification$Builder;->setUsesChronometer(Z)Landroid/app/Notification$Builder;

    .line 328
    .line 329
    .line 330
    if-eqz v1, :cond_f

    .line 331
    .line 332
    iget-wide v5, v0, Lcom/dsh/mobile/TaskKeepAliveService;->liveStartedAt:J

    .line 333
    .line 334
    invoke-virtual {v12, v5, v6}, Landroid/app/Notification$Builder;->setWhen(J)Landroid/app/Notification$Builder;

    .line 335
    .line 336
    .line 337
    invoke-virtual {v12, v9}, Landroid/app/Notification$Builder;->setShowWhen(Z)Landroid/app/Notification$Builder;

    .line 338
    .line 339
    .line 340
    goto :goto_a

    .line 341
    :cond_f
    invoke-virtual {v12, v8}, Landroid/app/Notification$Builder;->setShowWhen(Z)Landroid/app/Notification$Builder;

    .line 342
    .line 343
    .line 344
    :goto_a
    sget-boolean v1, Lcom/dsh/mobile/TaskKeepAliveService;->liveStatusStale:Z

    .line 345
    .line 346
    if-nez v1, :cond_14

    .line 347
    .line 348
    if-lez p2, :cond_10

    .line 349
    .line 350
    sget-object v11, Lcom/dsh/mobile/TaskKeepAliveService;->liveStylePendingAccent:Ljava/lang/String;

    .line 351
    .line 352
    goto :goto_c

    .line 353
    :cond_10
    if-eqz v10, :cond_11

    .line 354
    .line 355
    iget-boolean v1, v0, Lcom/dsh/mobile/TaskKeepAliveService;->liveFinishedFailed:Z

    .line 356
    .line 357
    if-nez v1, :cond_12

    .line 358
    .line 359
    goto :goto_b

    .line 360
    :cond_11
    sget-object v1, Lcom/dsh/mobile/TaskKeepAliveService;->Companion:Lcom/dsh/mobile/TaskKeepAliveService$Companion;

    .line 361
    .line 362
    invoke-static {v1}, Lcom/dsh/mobile/TaskKeepAliveService$Companion;->access$failedRecently(Lcom/dsh/mobile/TaskKeepAliveService$Companion;)Z

    .line 363
    .line 364
    .line 365
    move-result v1

    .line 366
    if-eqz v1, :cond_13

    .line 367
    .line 368
    :cond_12
    sget-object v11, Lcom/dsh/mobile/TaskKeepAliveService;->liveStyleFailedAccent:Ljava/lang/String;

    .line 369
    .line 370
    goto :goto_c

    .line 371
    :cond_13
    :goto_b
    sget-object v11, Lcom/dsh/mobile/TaskKeepAliveService;->liveStyleRunningAccent:Ljava/lang/String;

    .line 372
    .line 373
    :cond_14
    :goto_c
    invoke-virtual {v11}, Ljava/lang/String;->length()I

    .line 374
    .line 375
    .line 376
    move-result v1

    .line 377
    if-lez v1, :cond_15

    .line 378
    .line 379
    :try_start_1
    invoke-static {v11}, Landroid/graphics/Color;->parseColor(Ljava/lang/String;)I

    .line 380
    .line 381
    .line 382
    move-result v1

    .line 383
    invoke-virtual {v12, v1}, Landroid/app/Notification$Builder;->setColor(I)Landroid/app/Notification$Builder;

    .line 384
    .line 385
    .line 386
    move-result-object v1

    .line 387
    invoke-virtual {v1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;
    :try_end_1
    .catch Ljava/lang/Exception; {:try_start_1 .. :try_end_1} :catch_0

    .line 388
    .line 389
    .line 390
    :catch_0
    :cond_15
    sget-object v1, Lcom/dsh/mobile/TaskKeepAliveService;->Companion:Lcom/dsh/mobile/TaskKeepAliveService$Companion;

    .line 391
    .line 392
    invoke-static {v1}, Lcom/dsh/mobile/TaskKeepAliveService$Companion;->access$liveLargeIcon(Lcom/dsh/mobile/TaskKeepAliveService$Companion;)Landroid/graphics/Bitmap;

    .line 393
    .line 394
    .line 395
    move-result-object v1

    .line 396
    if-eqz v1, :cond_16

    .line 397
    .line 398
    :try_start_2
    invoke-virtual {v12, v1}, Landroid/app/Notification$Builder;->setLargeIcon(Landroid/graphics/Bitmap;)Landroid/app/Notification$Builder;
    :try_end_2
    .catchall {:try_start_2 .. :try_end_2} :catchall_1

    .line 399
    .line 400
    .line 401
    :catchall_1
    :cond_16
    sget-object v1, Lcom/dsh/mobile/TaskKeepAliveService;->liveTextLines:Ljava/lang/String;

    .line 402
    .line 403
    const-string v3, "multi"

    .line 404
    .line 405
    invoke-static {v1, v3}, Lag1;->b(Ljava/lang/Object;Ljava/lang/Object;)Z

    .line 406
    .line 407
    .line 408
    move-result v1

    .line 409
    if-eqz v1, :cond_18

    .line 410
    .line 411
    sget-boolean v1, Lcom/dsh/mobile/TaskKeepAliveService;->livePrivacy:Z

    .line 412
    .line 413
    if-eqz v1, :cond_17

    .line 414
    .line 415
    sget-object v1, Lcom/dsh/mobile/TaskKeepAliveService;->Companion:Lcom/dsh/mobile/TaskKeepAliveService$Companion;

    .line 416
    .line 417
    invoke-static {v1, v0}, Lcom/dsh/mobile/TaskKeepAliveService$Companion;->access$isKeyguardLocked(Lcom/dsh/mobile/TaskKeepAliveService$Companion;Landroid/content/Context;)Z

    .line 418
    .line 419
    .line 420
    move-result v1

    .line 421
    if-nez v1, :cond_18

    .line 422
    .line 423
    :cond_17
    sget-object v1, Lcom/dsh/mobile/TaskKeepAliveService;->Companion:Lcom/dsh/mobile/TaskKeepAliveService$Companion;

    .line 424
    .line 425
    sget-object v3, Lcom/dsh/mobile/TaskKeepAliveService;->liveTitleList:Ljava/util/List;

    .line 426
    .line 427
    invoke-static {v1, v4, v3}, Lcom/dsh/mobile/TaskKeepAliveService$Companion;->access$liveBodyMultiline(Lcom/dsh/mobile/TaskKeepAliveService$Companion;Ljava/lang/String;Ljava/util/List;)Ljava/lang/String;

    .line 428
    .line 429
    .line 430
    move-result-object v1

    .line 431
    invoke-static {v1, v4}, Lag1;->b(Ljava/lang/Object;Ljava/lang/Object;)Z

    .line 432
    .line 433
    .line 434
    move-result v3

    .line 435
    if-nez v3, :cond_18

    .line 436
    .line 437
    new-instance v3, Landroid/app/Notification$BigTextStyle;

    .line 438
    .line 439
    invoke-direct {v3}, Landroid/app/Notification$BigTextStyle;-><init>()V

    .line 440
    .line 441
    .line 442
    invoke-virtual {v3, v1}, Landroid/app/Notification$BigTextStyle;->bigText(Ljava/lang/CharSequence;)Landroid/app/Notification$BigTextStyle;

    .line 443
    .line 444
    .line 445
    move-result-object v1

    .line 446
    invoke-virtual {v12, v1}, Landroid/app/Notification$Builder;->setStyle(Landroid/app/Notification$Style;)Landroid/app/Notification$Builder;

    .line 447
    .line 448
    .line 449
    move v8, v9

    .line 450
    :cond_18
    sget-object v1, Lcom/dsh/mobile/TaskKeepAliveService;->Companion:Lcom/dsh/mobile/TaskKeepAliveService$Companion;

    .line 451
    .line 452
    iget-boolean v6, v0, Lcom/dsh/mobile/TaskKeepAliveService;->liveFinishedFailed:Z

    .line 453
    .line 454
    move/from16 v3, p2

    .line 455
    .line 456
    move-object v0, v1

    .line 457
    move-object v1, v2

    .line 458
    move v5, v10

    .line 459
    move/from16 v2, p1

    .line 460
    .line 461
    invoke-static/range {v0 .. v6}, Lcom/dsh/mobile/TaskKeepAliveService$Companion;->access$chipTextFor(Lcom/dsh/mobile/TaskKeepAliveService$Companion;Landroid/content/Context;IILjava/lang/String;ZZ)Ljava/lang/String;

    .line 462
    .line 463
    .line 464
    move-result-object v1

    .line 465
    invoke-virtual {v1}, Ljava/lang/String;->length()I

    .line 466
    .line 467
    .line 468
    move-result v2

    .line 469
    if-lez v2, :cond_19

    .line 470
    .line 471
    invoke-static {v0}, Lcom/dsh/mobile/TaskKeepAliveService$Companion;->access$getShortCriticalSetterMethod(Lcom/dsh/mobile/TaskKeepAliveService$Companion;)Ljava/lang/reflect/Method;

    .line 472
    .line 473
    .line 474
    move-result-object v0

    .line 475
    if-eqz v0, :cond_19

    .line 476
    .line 477
    :try_start_3
    filled-new-array {v1}, [Ljava/lang/Object;

    .line 478
    .line 479
    .line 480
    move-result-object v1

    .line 481
    invoke-virtual {v0, v12, v1}, Ljava/lang/reflect/Method;->invoke(Ljava/lang/Object;[Ljava/lang/Object;)Ljava/lang/Object;
    :try_end_3
    .catchall {:try_start_3 .. :try_end_3} :catchall_2

    .line 482
    .line 483
    .line 484
    :catchall_2
    :cond_19
    if-nez v5, :cond_1b

    .line 485
    .line 486
    sget-boolean v0, Lcom/dsh/mobile/TaskKeepAliveService;->liveStatusStale:Z

    .line 487
    .line 488
    if-nez v0, :cond_1b

    .line 489
    .line 490
    if-nez v8, :cond_1b

    .line 491
    .line 492
    sget-object v0, Lcom/dsh/mobile/TaskKeepAliveService;->Companion:Lcom/dsh/mobile/TaskKeepAliveService$Companion;

    .line 493
    .line 494
    invoke-static {v0}, Lcom/dsh/mobile/TaskKeepAliveService$Companion;->access$failedRecently(Lcom/dsh/mobile/TaskKeepAliveService$Companion;)Z

    .line 495
    .line 496
    .line 497
    move-result v0

    .line 498
    if-eqz v0, :cond_1a

    .line 499
    .line 500
    sget-object v0, Lcom/dsh/mobile/TaskKeepAliveService;->liveStyleFailedAccent:Ljava/lang/String;

    .line 501
    .line 502
    goto :goto_d

    .line 503
    :cond_1a
    sget-object v0, Lcom/dsh/mobile/TaskKeepAliveService;->liveStyleRunningAccent:Ljava/lang/String;

    .line 504
    .line 505
    :goto_d
    sget-object v1, Lcom/dsh/mobile/StageProgress;->INSTANCE:Lcom/dsh/mobile/StageProgress;

    .line 506
    .line 507
    sget v2, Lcom/dsh/mobile/TaskKeepAliveService;->liveStageIndex:I

    .line 508
    .line 509
    sget v3, Lcom/dsh/mobile/TaskKeepAliveService;->liveStageTotal:I

    .line 510
    .line 511
    invoke-virtual {v1, v2, v3, v0}, Lcom/dsh/mobile/StageProgress;->style(IILjava/lang/String;)Landroid/app/Notification$Style;

    .line 512
    .line 513
    .line 514
    move-result-object v0

    .line 515
    if-eqz v0, :cond_1b

    .line 516
    .line 517
    :try_start_4
    invoke-virtual {v12, v0}, Landroid/app/Notification$Builder;->setStyle(Landroid/app/Notification$Style;)Landroid/app/Notification$Builder;
    :try_end_4
    .catchall {:try_start_4 .. :try_end_4} :catchall_3

    .line 518
    .line 519
    .line 520
    :catchall_3
    :cond_1b
    # Keep the live status and notification builder from the service's own update.
    move-object/from16 v0, p0
    iget-object v1, v0, Lcom/dsh/mobile/TaskKeepAliveService;->states:Ljava/util/Map;
    move/from16 v2, p2
    invoke-static {v0, v1, v2, v7, v12}, Lcom/dsh/mobile/QuestionIsland;->decorate(Lcom/dsh/mobile/TaskKeepAliveService;Ljava/util/Map;IZLandroid/app/Notification$Builder;)V
    invoke-virtual {v12}, Landroid/app/Notification$Builder;->build()Landroid/app/Notification;

    .line 521
    .line 522
    .line 523
    move-result-object v0

    .line 524
    invoke-virtual {v0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 525
    .line 526
    .line 527
    return-object v0
.end method

.method public static synthetic buildForegroundNotification$default(Lcom/dsh/mobile/TaskKeepAliveService;IIILjava/lang/Object;)Landroid/app/Notification;
    .locals 0

    .line 1
    and-int/lit8 p3, p3, 0x2

    .line 2
    .line 3
    if-eqz p3, :cond_0

    .line 4
    .line 5
    const/4 p2, 0x0

    .line 6
    :cond_0
    invoke-direct {p0, p1, p2}, Lcom/dsh/mobile/TaskKeepAliveService;->buildForegroundNotification(II)Landroid/app/Notification;

    .line 7
    .line 8
    .line 9
    move-result-object p0

    .line 10
    return-object p0
.end method

.method public static synthetic c(Lcom/dsh/mobile/TaskKeepAliveService;Ljava/lang/String;ILkotlin/jvm/functions/Function1;)V
    .locals 0

    .line 1
    invoke-static {p0, p1, p2, p3}, Lcom/dsh/mobile/TaskKeepAliveService;->setConfig$lambda$0(Lcom/dsh/mobile/TaskKeepAliveService;Ljava/lang/String;ILkotlin/jvm/functions/Function1;)V

    .line 2
    .line 3
    .line 4
    return-void
.end method

.method private final canonicalConfigJson(Ljava/lang/String;Ljava/util/List;)Ljava/lang/String;
    .locals 4
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "(",
            "Ljava/lang/String;",
            "Ljava/util/List<",
            "Lcom/dsh/mobile/TaskKeepAliveService$OutboxEntry;",
            ">;)",
            "Ljava/lang/String;"
        }
    .end annotation

    .line 1
    :try_start_0
    invoke-static {p1}, Lrq2;->R(Ljava/lang/CharSequence;)Ljava/lang/CharSequence;

    .line 2
    .line 3
    .line 4
    move-result-object v0

    .line 5
    invoke-virtual {v0}, Ljava/lang/Object;->toString()Ljava/lang/String;

    .line 6
    .line 7
    .line 8
    move-result-object v0

    .line 9
    const-string v1, "["

    .line 10
    .line 11
    const/4 v2, 0x0

    .line 12
    invoke-static {v0, v1, v2}, Lzq2;->o(Ljava/lang/String;Ljava/lang/String;Z)Z

    .line 13
    .line 14
    .line 15
    move-result v1

    .line 16
    if-eqz v1, :cond_0

    .line 17
    .line 18
    new-instance v1, Lorg/json/JSONObject;

    .line 19
    .line 20
    invoke-direct {v1}, Lorg/json/JSONObject;-><init>()V

    .line 21
    .line 22
    .line 23
    const-string v2, "targets"

    .line 24
    .line 25
    new-instance v3, Lorg/json/JSONArray;

    .line 26
    .line 27
    invoke-direct {v3, v0}, Lorg/json/JSONArray;-><init>(Ljava/lang/String;)V

    .line 28
    .line 29
    .line 30
    invoke-virtual {v1, v2, v3}, Lorg/json/JSONObject;->put(Ljava/lang/String;Ljava/lang/Object;)Lorg/json/JSONObject;

    .line 31
    .line 32
    .line 33
    move-result-object v0

    .line 34
    goto :goto_0

    .line 35
    :cond_0
    new-instance v1, Lorg/json/JSONObject;

    .line 36
    .line 37
    invoke-direct {v1, v0}, Lorg/json/JSONObject;-><init>(Ljava/lang/String;)V

    .line 38
    .line 39
    .line 40
    move-object v0, v1

    .line 41
    :goto_0
    const-string v1, "outbox"

    .line 42
    .line 43
    new-instance v2, Lorg/json/JSONObject;

    .line 44
    .line 45
    invoke-direct {v2}, Lorg/json/JSONObject;-><init>()V

    .line 46
    .line 47
    .line 48
    const-string v3, "entries"

    .line 49
    .line 50
    invoke-direct {p0, p2}, Lcom/dsh/mobile/TaskKeepAliveService;->outboxEntriesJson(Ljava/util/List;)Lorg/json/JSONArray;

    .line 51
    .line 52
    .line 53
    move-result-object p0

    .line 54
    invoke-virtual {v2, v3, p0}, Lorg/json/JSONObject;->put(Ljava/lang/String;Ljava/lang/Object;)Lorg/json/JSONObject;

    .line 55
    .line 56
    .line 57
    move-result-object p0

    .line 58
    invoke-virtual {v0, v1, p0}, Lorg/json/JSONObject;->put(Ljava/lang/String;Ljava/lang/Object;)Lorg/json/JSONObject;

    .line 59
    .line 60
    .line 61
    invoke-virtual {v0}, Lorg/json/JSONObject;->toString()Ljava/lang/String;

    .line 62
    .line 63
    .line 64
    move-result-object p0

    .line 65
    invoke-virtual {p0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;
    :try_end_0
    .catch Ljava/lang/Exception; {:try_start_0 .. :try_end_0} :catch_0

    .line 66
    .line 67
    .line 68
    return-object p0

    .line 69
    :catch_0
    return-object p1
.end method

.method private final clampOutboxNextAt(JJ)J
    .locals 2

    .line 1
    const-wide/32 v0, 0xf731400

    .line 2
    .line 3
    .line 4
    add-long/2addr v0, p3

    .line 5
    invoke-static {p3, p4, p1, p2}, Ljava/lang/Math;->max(JJ)J

    .line 6
    .line 7
    .line 8
    move-result-wide p0

    .line 9
    invoke-static {v0, v1, p0, p1}, Ljava/lang/Math;->min(JJ)J

    .line 10
    .line 11
    .line 12
    move-result-wide p0

    .line 13
    return-wide p0
.end method

.method private final clearConfig()V
    .locals 6

    .line 1
    iget v0, p0, Lcom/dsh/mobile/TaskKeepAliveService;->configStops:I

    .line 2
    .line 3
    add-int/lit8 v0, v0, 0x1

    .line 4
    .line 5
    iput v0, p0, Lcom/dsh/mobile/TaskKeepAliveService;->configStops:I

    .line 6
    .line 7
    sget-object v0, Lvk0;->W:Lvk0;

    .line 8
    .line 9
    iput-object v0, p0, Lcom/dsh/mobile/TaskKeepAliveService;->configs:Ljava/util/List;

    .line 10
    .line 11
    sget-object v1, Lwk0;->W:Lwk0;

    .line 12
    .line 13
    iput-object v1, p0, Lcom/dsh/mobile/TaskKeepAliveService;->states:Ljava/util/Map;

    .line 14
    .line 15
    iget-object v1, p0, Lcom/dsh/mobile/TaskKeepAliveService;->liveRevs:Ljava/util/concurrent/ConcurrentHashMap;

    .line 16
    .line 17
    invoke-virtual {v1}, Ljava/util/concurrent/ConcurrentHashMap;->clear()V

    .line 18
    .line 19
    .line 20
    const/4 v1, 0x0

    .line 21
    iput-boolean v1, p0, Lcom/dsh/mobile/TaskKeepAliveService;->pollAgainWhenDone:Z

    .line 22
    .line 23
    iput-object v0, p0, Lcom/dsh/mobile/TaskKeepAliveService;->outboxEntries:Ljava/util/List;

    .line 24
    .line 25
    iget-object v0, p0, Lcom/dsh/mobile/TaskKeepAliveService;->scheduledOutbox:Ljava/lang/Runnable;

    .line 26
    .line 27
    if-eqz v0, :cond_0

    .line 28
    .line 29
    iget-object v2, p0, Lcom/dsh/mobile/TaskKeepAliveService;->handler:Landroid/os/Handler;

    .line 30
    .line 31
    invoke-virtual {v2, v0}, Landroid/os/Handler;->removeCallbacks(Ljava/lang/Runnable;)V

    .line 32
    .line 33
    .line 34
    :cond_0
    const/4 v0, 0x0

    .line 35
    iput-object v0, p0, Lcom/dsh/mobile/TaskKeepAliveService;->scheduledOutbox:Ljava/lang/Runnable;

    .line 36
    .line 37
    iget-wide v2, p0, Lcom/dsh/mobile/TaskKeepAliveService;->generation:J

    .line 38
    .line 39
    const-wide/16 v4, 0x1

    .line 40
    .line 41
    add-long/2addr v2, v4

    .line 42
    iput-wide v2, p0, Lcom/dsh/mobile/TaskKeepAliveService;->generation:J

    .line 43
    .line 44
    invoke-direct {p0}, Lcom/dsh/mobile/TaskKeepAliveService;->publishSnapshot()V

    .line 45
    .line 46
    .line 47
    iput-boolean v1, p0, Lcom/dsh/mobile/TaskKeepAliveService;->polling:Z

    .line 48
    .line 49
    iget-object v1, p0, Lcom/dsh/mobile/TaskKeepAliveService;->outboxUpload:Li12;

    .line 50
    .line 51
    if-eqz v1, :cond_1

    .line 52
    .line 53
    iget-object v1, v1, Li12;->X:Ljava/lang/Object;

    .line 54
    .line 55
    check-cast v1, Lcom/dsh/mobile/UploadJob;

    .line 56
    .line 57
    if-eqz v1, :cond_1

    .line 58
    .line 59
    invoke-virtual {v1}, Lcom/dsh/mobile/UploadJob;->cancel()V

    .line 60
    .line 61
    .line 62
    :cond_1
    iget-object v1, p0, Lcom/dsh/mobile/TaskKeepAliveService;->outboxConnection:Li12;

    .line 63
    .line 64
    if-eqz v1, :cond_2

    .line 65
    .line 66
    iget-object v1, v1, Li12;->X:Ljava/lang/Object;

    .line 67
    .line 68
    check-cast v1, Ljava/net/HttpURLConnection;

    .line 69
    .line 70
    if-eqz v1, :cond_2

    .line 71
    .line 72
    invoke-virtual {v1}, Ljava/net/HttpURLConnection;->disconnect()V

    .line 73
    .line 74
    .line 75
    :cond_2
    iget-object v1, p0, Lcom/dsh/mobile/TaskKeepAliveService;->handler:Landroid/os/Handler;

    .line 76
    .line 77
    invoke-virtual {v1, v0}, Landroid/os/Handler;->removeCallbacksAndMessages(Ljava/lang/Object;)V

    .line 78
    .line 79
    .line 80
    invoke-direct {p0}, Lcom/dsh/mobile/TaskKeepAliveService;->stopForegroundCompat()V

    .line 81
    .line 82
    .line 83
    return-void
.end method

.method private final clearOutboxEntries()V
    .locals 3

    .line 1
    iget-object v0, p0, Lcom/dsh/mobile/TaskKeepAliveService;->handler:Landroid/os/Handler;

    .line 2
    .line 3
    new-instance v1, Lsv2;

    .line 4
    .line 5
    const/4 v2, 0x5

    .line 6
    invoke-direct {v1, p0, v2}, Lsv2;-><init>(Lcom/dsh/mobile/TaskKeepAliveService;B)V

    .line 7
    .line 8
    .line 9
    invoke-virtual {v0, v1}, Landroid/os/Handler;->post(Ljava/lang/Runnable;)Z

    .line 10
    .line 11
    .line 12
    return-void
.end method

.method private static final clearOutboxEntries$lambda$0(Lcom/dsh/mobile/TaskKeepAliveService;)V
    .locals 4

    .line 1
    sget-object v0, Lvk0;->W:Lvk0;

    .line 2
    .line 3
    iput-object v0, p0, Lcom/dsh/mobile/TaskKeepAliveService;->outboxEntries:Ljava/util/List;

    .line 4
    .line 5
    iget-object v1, p0, Lcom/dsh/mobile/TaskKeepAliveService;->outboxUpload:Li12;

    .line 6
    .line 7
    if-eqz v1, :cond_0

    .line 8
    .line 9
    iget-object v1, v1, Li12;->X:Ljava/lang/Object;

    .line 10
    .line 11
    check-cast v1, Lcom/dsh/mobile/UploadJob;

    .line 12
    .line 13
    if-eqz v1, :cond_0

    .line 14
    .line 15
    invoke-virtual {v1}, Lcom/dsh/mobile/UploadJob;->cancel()V

    .line 16
    .line 17
    .line 18
    :cond_0
    iget-object v1, p0, Lcom/dsh/mobile/TaskKeepAliveService;->outboxConnection:Li12;

    .line 19
    .line 20
    if-eqz v1, :cond_1

    .line 21
    .line 22
    iget-object v1, v1, Li12;->X:Ljava/lang/Object;

    .line 23
    .line 24
    check-cast v1, Ljava/net/HttpURLConnection;

    .line 25
    .line 26
    if-eqz v1, :cond_1

    .line 27
    .line 28
    invoke-virtual {v1}, Ljava/net/HttpURLConnection;->disconnect()V

    .line 29
    .line 30
    .line 31
    :cond_1
    invoke-direct {p0, v0}, Lcom/dsh/mobile/TaskKeepAliveService;->persistConfig(Ljava/util/List;)V

    .line 32
    .line 33
    .line 34
    iget-object v0, p0, Lcom/dsh/mobile/TaskKeepAliveService;->scheduledOutbox:Ljava/lang/Runnable;

    .line 35
    .line 36
    if-eqz v0, :cond_2

    .line 37
    .line 38
    iget-object v1, p0, Lcom/dsh/mobile/TaskKeepAliveService;->handler:Landroid/os/Handler;

    .line 39
    .line 40
    invoke-virtual {v1, v0}, Landroid/os/Handler;->removeCallbacks(Ljava/lang/Runnable;)V

    .line 41
    .line 42
    .line 43
    :cond_2
    const/4 v0, 0x0

    .line 44
    iput-object v0, p0, Lcom/dsh/mobile/TaskKeepAliveService;->scheduledOutbox:Ljava/lang/Runnable;

    .line 45
    .line 46
    iget-wide v0, p0, Lcom/dsh/mobile/TaskKeepAliveService;->generation:J

    .line 47
    .line 48
    const-wide/16 v2, 0x1

    .line 49
    .line 50
    add-long/2addr v0, v2

    .line 51
    iput-wide v0, p0, Lcom/dsh/mobile/TaskKeepAliveService;->generation:J

    .line 52
    .line 53
    invoke-direct {p0}, Lcom/dsh/mobile/TaskKeepAliveService;->publishSnapshot()V

    .line 54
    .line 55
    .line 56
    return-void
.end method

.method private final clearOutboxLease(Ljava/lang/String;)V
    .locals 27

    .line 1
    move-object/from16 v0, p0

    .line 2
    .line 3
    invoke-static {}, Ljava/lang/System;->currentTimeMillis()J

    .line 4
    .line 5
    .line 6
    move-result-wide v16

    .line 7
    iget-object v1, v0, Lcom/dsh/mobile/TaskKeepAliveService;->outboxEntries:Ljava/util/List;

    .line 8
    .line 9
    new-instance v2, Ljava/util/ArrayList;

    .line 10
    .line 11
    const/16 v3, 0xa

    .line 12
    .line 13
    invoke-static {v1, v3}, Lr20;->m(Ljava/lang/Iterable;I)I

    .line 14
    .line 15
    .line 16
    move-result v3

    .line 17
    invoke-direct {v2, v3}, Ljava/util/ArrayList;-><init>(I)V

    .line 18
    .line 19
    .line 20
    invoke-interface {v1}, Ljava/lang/Iterable;->iterator()Ljava/util/Iterator;

    .line 21
    .line 22
    .line 23
    move-result-object v25

    .line 24
    :goto_0
    invoke-interface/range {v25 .. v25}, Ljava/util/Iterator;->hasNext()Z

    .line 25
    .line 26
    .line 27
    move-result v1

    .line 28
    if-eqz v1, :cond_1

    .line 29
    .line 30
    invoke-interface/range {v25 .. v25}, Ljava/util/Iterator;->next()Ljava/lang/Object;

    .line 31
    .line 32
    .line 33
    move-result-object v1

    .line 34
    check-cast v1, Lcom/dsh/mobile/TaskKeepAliveService$OutboxEntry;

    .line 35
    .line 36
    invoke-virtual {v1}, Lcom/dsh/mobile/TaskKeepAliveService$OutboxEntry;->getId()Ljava/lang/String;

    .line 37
    .line 38
    .line 39
    move-result-object v3

    .line 40
    move-object/from16 v4, p1

    .line 41
    .line 42
    invoke-static {v3, v4}, Lag1;->b(Ljava/lang/Object;Ljava/lang/Object;)Z

    .line 43
    .line 44
    .line 45
    move-result v3

    .line 46
    if-eqz v3, :cond_0

    .line 47
    .line 48
    invoke-virtual {v1}, Lcom/dsh/mobile/TaskKeepAliveService$OutboxEntry;->getInflightSince()J

    .line 49
    .line 50
    .line 51
    move-result-wide v5

    .line 52
    const-wide/16 v7, 0x0

    .line 53
    .line 54
    cmp-long v3, v5, v7

    .line 55
    .line 56
    if-lez v3, :cond_0

    .line 57
    .line 58
    const v23, 0x1dfff

    .line 59
    .line 60
    .line 61
    const/16 v24, 0x0

    .line 62
    .line 63
    move-object v3, v2

    .line 64
    const/4 v2, 0x0

    .line 65
    move-object v5, v3

    .line 66
    const/4 v3, 0x0

    .line 67
    const/4 v4, 0x0

    .line 68
    move-object v6, v5

    .line 69
    const/4 v5, 0x0

    .line 70
    move-object v7, v6

    .line 71
    const/4 v6, 0x0

    .line 72
    move-object v8, v7

    .line 73
    const/4 v7, 0x0

    .line 74
    move-object v9, v8

    .line 75
    const/4 v8, 0x0

    .line 76
    move-object v10, v9

    .line 77
    const/4 v9, 0x0

    .line 78
    move-object v11, v10

    .line 79
    const/4 v10, 0x0

    .line 80
    move-object v12, v11

    .line 81
    const/4 v11, 0x0

    .line 82
    move-object v13, v12

    .line 83
    const/4 v12, 0x0

    .line 84
    move-object v15, v13

    .line 85
    const-wide/16 v13, 0x0

    .line 86
    .line 87
    move-object/from16 v18, v15

    .line 88
    .line 89
    const/4 v15, 0x0

    .line 90
    move-object/from16 v19, v18

    .line 91
    .line 92
    const/16 v18, 0x0

    .line 93
    .line 94
    move-object/from16 v20, v19

    .line 95
    .line 96
    const/16 v19, 0x0

    .line 97
    .line 98
    move-object/from16 v21, v20

    .line 99
    .line 100
    const/16 v20, 0x0

    .line 101
    .line 102
    move-object/from16 v26, v21

    .line 103
    .line 104
    const-wide/16 v21, 0x0

    .line 105
    .line 106
    move-object/from16 v0, v26

    .line 107
    .line 108
    invoke-static/range {v1 .. v24}, Lcom/dsh/mobile/TaskKeepAliveService$OutboxEntry;->copy$default(Lcom/dsh/mobile/TaskKeepAliveService$OutboxEntry;Ljava/lang/String;Ljava/lang/String;Ljava/lang/String;Ljava/lang/String;Ljava/lang/String;Ljava/lang/String;Ljava/lang/Long;Ljava/lang/Long;Ljava/lang/String;Ljava/lang/String;Ljava/lang/String;JIJLjava/lang/String;Ljava/lang/String;Ljava/util/List;JILjava/lang/Object;)Lcom/dsh/mobile/TaskKeepAliveService$OutboxEntry;

    .line 109
    .line 110
    .line 111
    move-result-object v1

    .line 112
    goto :goto_1

    .line 113
    :cond_0
    move-object v0, v2

    .line 114
    :goto_1
    invoke-interface {v0, v1}, Ljava/util/Collection;->add(Ljava/lang/Object;)Z

    .line 115
    .line 116
    .line 117
    move-object v2, v0

    .line 118
    move-object/from16 v0, p0

    .line 119
    .line 120
    goto :goto_0

    .line 121
    :cond_1
    move-object v1, v0

    .line 122
    move-object v0, v2

    .line 123
    iget-object v2, v1, Lcom/dsh/mobile/TaskKeepAliveService;->outboxEntries:Ljava/util/List;

    .line 124
    .line 125
    invoke-virtual {v0, v2}, Ljava/lang/Object;->equals(Ljava/lang/Object;)Z

    .line 126
    .line 127
    .line 128
    move-result v2

    .line 129
    if-nez v2, :cond_2

    .line 130
    .line 131
    invoke-direct {v1, v0}, Lcom/dsh/mobile/TaskKeepAliveService;->commitOutbox(Ljava/util/List;)V

    .line 132
    .line 133
    .line 134
    invoke-direct {v1}, Lcom/dsh/mobile/TaskKeepAliveService;->scheduleOutboxWake()V

    .line 135
    .line 136
    .line 137
    iget-object v0, v1, Lcom/dsh/mobile/TaskKeepAliveService;->configs:Ljava/util/List;

    .line 138
    .line 139
    invoke-interface {v0}, Ljava/util/Collection;->isEmpty()Z

    .line 140
    .line 141
    .line 142
    move-result v0

    .line 143
    if-nez v0, :cond_2

    .line 144
    .line 145
    invoke-direct {v1}, Lcom/dsh/mobile/TaskKeepAliveService;->pumpOutbox()V

    .line 146
    .line 147
    .line 148
    :cond_2
    return-void
.end method

.method private final clickTarget()Lcom/dsh/mobile/TaskKeepAliveService$ClickTarget;
    .locals 13

    .line 1
    iget-object v0, p0, Lcom/dsh/mobile/TaskKeepAliveService;->states:Ljava/util/Map;

    .line 2
    .line 3
    invoke-interface {v0}, Ljava/util/Map;->entrySet()Ljava/util/Set;

    .line 4
    .line 5
    .line 6
    move-result-object v0

    .line 7
    new-instance v1, Lcom/dsh/mobile/TaskKeepAliveService$clickTarget$$inlined$sortedBy$1;

    .line 8
    .line 9
    invoke-direct {v1}, Lcom/dsh/mobile/TaskKeepAliveService$clickTarget$$inlined$sortedBy$1;-><init>()V

    .line 10
    .line 11
    .line 12
    invoke-static {v0, v1}, Lp20;->Q(Ljava/util/Collection;Ljava/util/Comparator;)Ljava/util/List;

    .line 13
    .line 14
    .line 15
    move-result-object v0

    .line 16
    invoke-static {}, Ljava/lang/System;->currentTimeMillis()J

    .line 17
    .line 18
    .line 19
    move-result-wide v1

    .line 20
    invoke-interface {v0}, Ljava/lang/Iterable;->iterator()Ljava/util/Iterator;

    .line 21
    .line 22
    .line 23
    move-result-object v3

    .line 24
    :cond_0
    invoke-interface {v3}, Ljava/util/Iterator;->hasNext()Z

    .line 25
    .line 26
    .line 27
    move-result v4

    .line 28
    const/4 v5, 0x0

    .line 29
    if-eqz v4, :cond_1

    .line 30
    .line 31
    invoke-interface {v3}, Ljava/util/Iterator;->next()Ljava/lang/Object;

    .line 32
    .line 33
    .line 34
    move-result-object v4

    .line 35
    move-object v6, v4

    .line 36
    check-cast v6, Ljava/util/Map$Entry;

    .line 37
    .line 38
    invoke-interface {v6}, Ljava/util/Map$Entry;->getValue()Ljava/lang/Object;

    .line 39
    .line 40
    .line 41
    move-result-object v6

    .line 42
    check-cast v6, Lcom/dsh/mobile/TaskKeepAliveService$SessionState;

    .line 43
    .line 44
    invoke-virtual {v6}, Lcom/dsh/mobile/TaskKeepAliveService$SessionState;->getPending()Ljava/lang/String;

    .line 45
    .line 46
    .line 47
    move-result-object v6

    .line 48
    if-eqz v6, :cond_0

    .line 49
    .line 50
    goto :goto_0

    .line 51
    :cond_1
    move-object v4, v5

    .line 52
    :goto_0
    check-cast v4, Ljava/util/Map$Entry;

    .line 53
    .line 54
    if-nez v4, :cond_d

    .line 55
    .line 56
    invoke-interface {v0}, Ljava/lang/Iterable;->iterator()Ljava/util/Iterator;

    .line 57
    .line 58
    .line 59
    move-result-object v3

    .line 60
    :cond_2
    invoke-interface {v3}, Ljava/util/Iterator;->hasNext()Z

    .line 61
    .line 62
    .line 63
    move-result v4

    .line 64
    if-eqz v4, :cond_3

    .line 65
    .line 66
    invoke-interface {v3}, Ljava/util/Iterator;->next()Ljava/lang/Object;

    .line 67
    .line 68
    .line 69
    move-result-object v4

    .line 70
    move-object v6, v4

    .line 71
    check-cast v6, Ljava/util/Map$Entry;

    .line 72
    .line 73
    invoke-interface {v6}, Ljava/util/Map$Entry;->getValue()Ljava/lang/Object;

    .line 74
    .line 75
    .line 76
    move-result-object v6

    .line 77
    check-cast v6, Lcom/dsh/mobile/TaskKeepAliveService$SessionState;

    .line 78
    .line 79
    invoke-virtual {v6}, Lcom/dsh/mobile/TaskKeepAliveService$SessionState;->getRunning()Z

    .line 80
    .line 81
    .line 82
    move-result v6

    .line 83
    if-eqz v6, :cond_2

    .line 84
    .line 85
    goto :goto_1

    .line 86
    :cond_3
    move-object v4, v5

    .line 87
    :goto_1
    check-cast v4, Ljava/util/Map$Entry;

    .line 88
    .line 89
    if-nez v4, :cond_d

    .line 90
    .line 91
    new-instance v3, Ljava/util/ArrayList;

    .line 92
    .line 93
    invoke-direct {v3}, Ljava/util/ArrayList;-><init>()V

    .line 94
    .line 95
    .line 96
    invoke-interface {v0}, Ljava/lang/Iterable;->iterator()Ljava/util/Iterator;

    .line 97
    .line 98
    .line 99
    move-result-object v0

    .line 100
    :cond_4
    :goto_2
    invoke-interface {v0}, Ljava/util/Iterator;->hasNext()Z

    .line 101
    .line 102
    .line 103
    move-result v4

    .line 104
    if-eqz v4, :cond_6

    .line 105
    .line 106
    invoke-interface {v0}, Ljava/util/Iterator;->next()Ljava/lang/Object;

    .line 107
    .line 108
    .line 109
    move-result-object v4

    .line 110
    move-object v6, v4

    .line 111
    check-cast v6, Ljava/util/Map$Entry;

    .line 112
    .line 113
    invoke-interface {v6}, Ljava/util/Map$Entry;->getValue()Ljava/lang/Object;

    .line 114
    .line 115
    .line 116
    move-result-object v7

    .line 117
    check-cast v7, Lcom/dsh/mobile/TaskKeepAliveService$SessionState;

    .line 118
    .line 119
    invoke-virtual {v7}, Lcom/dsh/mobile/TaskKeepAliveService$SessionState;->getLastStatus()Ljava/lang/String;

    .line 120
    .line 121
    .line 122
    move-result-object v7

    .line 123
    const-string v8, "completed"

    .line 124
    .line 125
    invoke-static {v7, v8}, Lag1;->b(Ljava/lang/Object;Ljava/lang/Object;)Z

    .line 126
    .line 127
    .line 128
    move-result v7

    .line 129
    if-nez v7, :cond_5

    .line 130
    .line 131
    invoke-interface {v6}, Ljava/util/Map$Entry;->getValue()Ljava/lang/Object;

    .line 132
    .line 133
    .line 134
    move-result-object v6

    .line 135
    check-cast v6, Lcom/dsh/mobile/TaskKeepAliveService$SessionState;

    .line 136
    .line 137
    invoke-virtual {v6}, Lcom/dsh/mobile/TaskKeepAliveService$SessionState;->getLastStatus()Ljava/lang/String;

    .line 138
    .line 139
    .line 140
    move-result-object v6

    .line 141
    const-string v7, "failed"

    .line 142
    .line 143
    invoke-static {v6, v7}, Lag1;->b(Ljava/lang/Object;Ljava/lang/Object;)Z

    .line 144
    .line 145
    .line 146
    move-result v6

    .line 147
    if-eqz v6, :cond_4

    .line 148
    .line 149
    :cond_5
    invoke-virtual {v3, v4}, Ljava/util/ArrayList;->add(Ljava/lang/Object;)Z

    .line 150
    .line 151
    .line 152
    goto :goto_2

    .line 153
    :cond_6
    new-instance v0, Ljava/util/ArrayList;

    .line 154
    .line 155
    invoke-direct {v0}, Ljava/util/ArrayList;-><init>()V

    .line 156
    .line 157
    .line 158
    invoke-virtual {v3}, Ljava/util/ArrayList;->size()I

    .line 159
    .line 160
    .line 161
    move-result v4

    .line 162
    const/4 v6, 0x0

    .line 163
    :cond_7
    :goto_3
    if-ge v6, v4, :cond_8

    .line 164
    .line 165
    invoke-virtual {v3, v6}, Ljava/util/ArrayList;->get(I)Ljava/lang/Object;

    .line 166
    .line 167
    .line 168
    move-result-object v7

    .line 169
    add-int/lit8 v6, v6, 0x1

    .line 170
    .line 171
    move-object v8, v7

    .line 172
    check-cast v8, Ljava/util/Map$Entry;

    .line 173
    .line 174
    invoke-interface {v8}, Ljava/util/Map$Entry;->getValue()Ljava/lang/Object;

    .line 175
    .line 176
    .line 177
    move-result-object v9

    .line 178
    check-cast v9, Lcom/dsh/mobile/TaskKeepAliveService$SessionState;

    .line 179
    .line 180
    invoke-virtual {v9}, Lcom/dsh/mobile/TaskKeepAliveService$SessionState;->getLastTurnEndedAt()J

    .line 181
    .line 182
    .line 183
    move-result-wide v9

    .line 184
    const-wide/16 v11, 0x0

    .line 185
    .line 186
    cmp-long v9, v9, v11

    .line 187
    .line 188
    if-lez v9, :cond_7

    .line 189
    .line 190
    invoke-interface {v8}, Ljava/util/Map$Entry;->getValue()Ljava/lang/Object;

    .line 191
    .line 192
    .line 193
    move-result-object v8

    .line 194
    check-cast v8, Lcom/dsh/mobile/TaskKeepAliveService$SessionState;

    .line 195
    .line 196
    invoke-virtual {v8}, Lcom/dsh/mobile/TaskKeepAliveService$SessionState;->getLastTurnEndedAt()J

    .line 197
    .line 198
    .line 199
    move-result-wide v8

    .line 200
    sub-long v8, v1, v8

    .line 201
    .line 202
    const-wide/32 v10, 0x493e0

    .line 203
    .line 204
    .line 205
    cmp-long v8, v8, v10

    .line 206
    .line 207
    if-gez v8, :cond_7

    .line 208
    .line 209
    invoke-virtual {v0, v7}, Ljava/util/ArrayList;->add(Ljava/lang/Object;)Z

    .line 210
    .line 211
    .line 212
    goto :goto_3

    .line 213
    :cond_8
    invoke-virtual {v0}, Ljava/util/ArrayList;->iterator()Ljava/util/Iterator;

    .line 214
    .line 215
    .line 216
    move-result-object v0

    .line 217
    invoke-interface {v0}, Ljava/util/Iterator;->hasNext()Z

    .line 218
    .line 219
    .line 220
    move-result v1

    .line 221
    if-nez v1, :cond_9

    .line 222
    .line 223
    move-object v1, v5

    .line 224
    goto :goto_4

    .line 225
    :cond_9
    invoke-interface {v0}, Ljava/util/Iterator;->next()Ljava/lang/Object;

    .line 226
    .line 227
    .line 228
    move-result-object v1

    .line 229
    invoke-interface {v0}, Ljava/util/Iterator;->hasNext()Z

    .line 230
    .line 231
    .line 232
    move-result v2

    .line 233
    if-eqz v2, :cond_c

    .line 234
    .line 235
    move-object v2, v1

    .line 236
    check-cast v2, Ljava/util/Map$Entry;

    .line 237
    .line 238
    invoke-interface {v2}, Ljava/util/Map$Entry;->getValue()Ljava/lang/Object;

    .line 239
    .line 240
    .line 241
    move-result-object v2

    .line 242
    check-cast v2, Lcom/dsh/mobile/TaskKeepAliveService$SessionState;

    .line 243
    .line 244
    invoke-virtual {v2}, Lcom/dsh/mobile/TaskKeepAliveService$SessionState;->getLastTurnEndedAt()J

    .line 245
    .line 246
    .line 247
    move-result-wide v2

    .line 248
    :cond_a
    invoke-interface {v0}, Ljava/util/Iterator;->next()Ljava/lang/Object;

    .line 249
    .line 250
    .line 251
    move-result-object v4

    .line 252
    move-object v6, v4

    .line 253
    check-cast v6, Ljava/util/Map$Entry;

    .line 254
    .line 255
    invoke-interface {v6}, Ljava/util/Map$Entry;->getValue()Ljava/lang/Object;

    .line 256
    .line 257
    .line 258
    move-result-object v6

    .line 259
    check-cast v6, Lcom/dsh/mobile/TaskKeepAliveService$SessionState;

    .line 260
    .line 261
    invoke-virtual {v6}, Lcom/dsh/mobile/TaskKeepAliveService$SessionState;->getLastTurnEndedAt()J

    .line 262
    .line 263
    .line 264
    move-result-wide v6

    .line 265
    cmp-long v8, v2, v6

    .line 266
    .line 267
    if-gez v8, :cond_b

    .line 268
    .line 269
    move-object v1, v4

    .line 270
    move-wide v2, v6

    .line 271
    :cond_b
    invoke-interface {v0}, Ljava/util/Iterator;->hasNext()Z

    .line 272
    .line 273
    .line 274
    move-result v4

    .line 275
    if-nez v4, :cond_a

    .line 276
    .line 277
    :cond_c
    :goto_4
    move-object v4, v1

    .line 278
    check-cast v4, Ljava/util/Map$Entry;

    .line 279
    .line 280
    if-nez v4, :cond_d

    .line 281
    .line 282
    return-object v5

    .line 283
    :cond_d
    invoke-interface {v4}, Ljava/util/Map$Entry;->getKey()Ljava/lang/Object;

    .line 284
    .line 285
    .line 286
    move-result-object v0

    .line 287
    check-cast v0, Ljava/lang/String;

    .line 288
    .line 289
    invoke-interface {v4}, Ljava/util/Map$Entry;->getValue()Ljava/lang/Object;

    .line 290
    .line 291
    .line 292
    move-result-object v1

    .line 293
    check-cast v1, Lcom/dsh/mobile/TaskKeepAliveService$SessionState;

    .line 294
    .line 295
    invoke-direct {p0, v0, v1}, Lcom/dsh/mobile/TaskKeepAliveService;->targetOf(Ljava/lang/String;Lcom/dsh/mobile/TaskKeepAliveService$SessionState;)Lcom/dsh/mobile/TaskKeepAliveService$ClickTarget;

    .line 296
    .line 297
    .line 298
    move-result-object p0

    .line 299
    return-object p0
.end method

.method private final commitOutbox(Ljava/util/List;)V
    .locals 0
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "(",
            "Ljava/util/List<",
            "Lcom/dsh/mobile/TaskKeepAliveService$OutboxEntry;",
            ">;)V"
        }
    .end annotation

    .line 1
    iput-object p1, p0, Lcom/dsh/mobile/TaskKeepAliveService;->outboxEntries:Ljava/util/List;

    .line 2
    .line 3
    invoke-direct {p0, p1}, Lcom/dsh/mobile/TaskKeepAliveService;->persistConfig(Ljava/util/List;)V

    .line 4
    .line 5
    .line 6
    invoke-direct {p0}, Lcom/dsh/mobile/TaskKeepAliveService;->publishSnapshot()V

    .line 7
    .line 8
    .line 9
    return-void
.end method

.method private final configForScope(Ljava/lang/String;)Lcom/dsh/mobile/TaskKeepAliveService$TargetConfig;
    .locals 4

    .line 1
    invoke-static {p1}, Lrq2;->x(Ljava/lang/CharSequence;)Z

    .line 2
    .line 3
    .line 4
    move-result v0

    .line 5
    const/4 v1, 0x0

    .line 6
    if-eqz v0, :cond_0

    .line 7
    .line 8
    return-object v1

    .line 9
    :cond_0
    iget-object p0, p0, Lcom/dsh/mobile/TaskKeepAliveService;->pollSnapshot:Lcom/dsh/mobile/TaskKeepAliveService$PollSnapshot;

    .line 10
    .line 11
    invoke-virtual {p0}, Lcom/dsh/mobile/TaskKeepAliveService$PollSnapshot;->getConfigs()Ljava/util/List;

    .line 12
    .line 13
    .line 14
    move-result-object p0

    .line 15
    invoke-interface {p0}, Ljava/lang/Iterable;->iterator()Ljava/util/Iterator;

    .line 16
    .line 17
    .line 18
    move-result-object v0

    .line 19
    :cond_1
    invoke-interface {v0}, Ljava/util/Iterator;->hasNext()Z

    .line 20
    .line 21
    .line 22
    move-result v2

    .line 23
    if-eqz v2, :cond_2

    .line 24
    .line 25
    invoke-interface {v0}, Ljava/util/Iterator;->next()Ljava/lang/Object;

    .line 26
    .line 27
    .line 28
    move-result-object v2

    .line 29
    move-object v3, v2

    .line 30
    check-cast v3, Lcom/dsh/mobile/TaskKeepAliveService$TargetConfig;

    .line 31
    .line 32
    invoke-virtual {v3}, Lcom/dsh/mobile/TaskKeepAliveService$TargetConfig;->getScope()Ljava/lang/String;

    .line 33
    .line 34
    .line 35
    move-result-object v3

    .line 36
    invoke-static {v3, p1}, Lag1;->b(Ljava/lang/Object;Ljava/lang/Object;)Z

    .line 37
    .line 38
    .line 39
    move-result v3

    .line 40
    if-eqz v3, :cond_1

    .line 41
    .line 42
    goto :goto_0

    .line 43
    :cond_2
    move-object v2, v1

    .line 44
    :goto_0
    check-cast v2, Lcom/dsh/mobile/TaskKeepAliveService$TargetConfig;

    .line 45
    .line 46
    if-nez v2, :cond_5

    .line 47
    .line 48
    invoke-interface {p0}, Ljava/lang/Iterable;->iterator()Ljava/util/Iterator;

    .line 49
    .line 50
    .line 51
    move-result-object p0

    .line 52
    :cond_3
    invoke-interface {p0}, Ljava/util/Iterator;->hasNext()Z

    .line 53
    .line 54
    .line 55
    move-result v0

    .line 56
    if-eqz v0, :cond_4

    .line 57
    .line 58
    invoke-interface {p0}, Ljava/util/Iterator;->next()Ljava/lang/Object;

    .line 59
    .line 60
    .line 61
    move-result-object v0

    .line 62
    move-object v2, v0

    .line 63
    check-cast v2, Lcom/dsh/mobile/TaskKeepAliveService$TargetConfig;

    .line 64
    .line 65
    invoke-virtual {v2}, Lcom/dsh/mobile/TaskKeepAliveService$TargetConfig;->getInstanceId()Ljava/lang/String;

    .line 66
    .line 67
    .line 68
    move-result-object v2

    .line 69
    invoke-static {v2, p1}, Lag1;->b(Ljava/lang/Object;Ljava/lang/Object;)Z

    .line 70
    .line 71
    .line 72
    move-result v2

    .line 73
    if-eqz v2, :cond_3

    .line 74
    .line 75
    move-object v1, v0

    .line 76
    :cond_4
    check-cast v1, Lcom/dsh/mobile/TaskKeepAliveService$TargetConfig;

    .line 77
    .line 78
    return-object v1

    .line 79
    :cond_5
    return-object v2
.end method

.method private final contentIntent()Landroid/app/PendingIntent;
    .locals 12

    .line 1
    sget-object v0, Lcom/dsh/mobile/TaskKeepAliveService;->Companion:Lcom/dsh/mobile/TaskKeepAliveService$Companion;

    .line 2
    .line 3
    invoke-virtual {v0, p0}, Lcom/dsh/mobile/TaskKeepAliveService$Companion;->l10n$com_dsh_mobile_app_directRelease(Landroid/content/Context;)Landroid/content/Context;

    .line 4
    .line 5
    .line 6
    move-result-object v1

    .line 7
    invoke-static {v0, v1}, Lcom/dsh/mobile/TaskKeepAliveService$Companion;->access$disconnectFacts(Lcom/dsh/mobile/TaskKeepAliveService$Companion;Landroid/content/Context;)Li12;

    .line 8
    .line 9
    .line 10
    move-result-object v0

    .line 11
    const/4 v1, 0x0

    .line 12
    const/16 v2, 0x4b1

    .line 13
    .line 14
    const/high16 v3, 0xc000000

    .line 15
    .line 16
    if-eqz v0, :cond_0

    .line 17
    .line 18
    iget v0, p0, Lcom/dsh/mobile/TaskKeepAliveService;->lastRunningCount:I

    .line 19
    .line 20
    iget v4, p0, Lcom/dsh/mobile/TaskKeepAliveService;->lastPendingCount:I

    .line 21
    .line 22
    add-int/2addr v0, v4

    .line 23
    if-gtz v0, :cond_0

    .line 24
    .line 25
    sget-object v4, Lcom/dsh/mobile/EntryLink;->INSTANCE:Lcom/dsh/mobile/EntryLink;

    .line 26
    .line 27
    const/16 v10, 0x1c

    .line 28
    .line 29
    const/4 v11, 0x0

    .line 30
    const-string v6, "diagnostics"

    .line 31
    .line 32
    const/4 v7, 0x0

    .line 33
    const/4 v8, 0x0

    .line 34
    const/4 v9, 0x0

    .line 35
    move-object v5, p0

    .line 36
    invoke-static/range {v4 .. v11}, Lcom/dsh/mobile/EntryLink;->intent$default(Lcom/dsh/mobile/EntryLink;Landroid/content/Context;Ljava/lang/String;Ljava/lang/String;Ljava/lang/String;Ljava/lang/String;ILjava/lang/Object;)Landroid/content/Intent;

    .line 37
    .line 38
    .line 39
    move-result-object p0

    .line 40
    :try_start_0
    invoke-static {v5, v2, p0, v3}, Landroid/app/PendingIntent;->getActivity(Landroid/content/Context;ILandroid/content/Intent;I)Landroid/app/PendingIntent;

    .line 41
    .line 42
    .line 43
    move-result-object p0
    :try_end_0
    .catchall {:try_start_0 .. :try_end_0} :catchall_0

    .line 44
    return-object p0

    .line 45
    :catchall_0
    return-object v1

    .line 46
    :cond_0
    move-object v5, p0

    .line 47
    invoke-virtual {v5}, Landroid/content/Context;->getPackageManager()Landroid/content/pm/PackageManager;

    .line 48
    .line 49
    .line 50
    move-result-object p0

    .line 51
    invoke-virtual {v5}, Landroid/content/Context;->getPackageName()Ljava/lang/String;

    .line 52
    .line 53
    .line 54
    move-result-object v0

    .line 55
    invoke-virtual {p0, v0}, Landroid/content/pm/PackageManager;->getLaunchIntentForPackage(Ljava/lang/String;)Landroid/content/Intent;

    .line 56
    .line 57
    .line 58
    move-result-object p0

    .line 59
    if-nez p0, :cond_1

    .line 60
    .line 61
    return-object v1

    .line 62
    :cond_1
    invoke-direct {v5}, Lcom/dsh/mobile/TaskKeepAliveService;->clickTarget()Lcom/dsh/mobile/TaskKeepAliveService$ClickTarget;

    .line 63
    .line 64
    .line 65
    move-result-object v0

    .line 66
    if-eqz v0, :cond_2

    .line 67
    .line 68
    const-string v1, "com.dsh.mobile.extra.SESSION_ID"

    .line 69
    .line 70
    invoke-virtual {v0}, Lcom/dsh/mobile/TaskKeepAliveService$ClickTarget;->getSessionId()Ljava/lang/String;

    .line 71
    .line 72
    .line 73
    move-result-object v4

    .line 74
    invoke-virtual {p0, v1, v4}, Landroid/content/Intent;->putExtra(Ljava/lang/String;Ljava/lang/String;)Landroid/content/Intent;

    .line 75
    .line 76
    .line 77
    const-string v1, "com.dsh.mobile.extra.DEVICE_ID"

    .line 78
    .line 79
    invoke-virtual {v0}, Lcom/dsh/mobile/TaskKeepAliveService$ClickTarget;->getDeviceId()Ljava/lang/String;

    .line 80
    .line 81
    .line 82
    move-result-object v0

    .line 83
    invoke-virtual {p0, v1, v0}, Landroid/content/Intent;->putExtra(Ljava/lang/String;Ljava/lang/String;)Landroid/content/Intent;

    .line 84
    .line 85
    .line 86
    :cond_2
    invoke-static {v5, v2, p0, v3}, Landroid/app/PendingIntent;->getActivity(Landroid/content/Context;ILandroid/content/Intent;I)Landroid/app/PendingIntent;

    .line 87
    .line 88
    .line 89
    move-result-object p0

    .line 90
    return-object p0
.end method

.method private final continuePolling(Z)V
    .locals 2

    .line 1
    iget-boolean v0, p0, Lcom/dsh/mobile/TaskKeepAliveService;->pollAgainWhenDone:Z

    .line 2
    .line 3
    if-eqz v0, :cond_0

    .line 4
    .line 5
    const/4 p1, 0x0

    .line 6
    iput-boolean p1, p0, Lcom/dsh/mobile/TaskKeepAliveService;->pollAgainWhenDone:Z

    .line 7
    .line 8
    invoke-direct {p0}, Lcom/dsh/mobile/TaskKeepAliveService;->wakePoll()V

    .line 9
    .line 10
    .line 11
    return-void

    .line 12
    :cond_0
    invoke-direct {p0, p1}, Lcom/dsh/mobile/TaskKeepAliveService;->intervalFor(Z)J

    .line 13
    .line 14
    .line 15
    move-result-wide v0

    .line 16
    invoke-direct {p0, v0, v1}, Lcom/dsh/mobile/TaskKeepAliveService;->schedulePoll(J)V

    .line 17
    .line 18
    .line 19
    invoke-direct {p0}, Lcom/dsh/mobile/TaskKeepAliveService;->ensureLiveThreads()V

    .line 20
    .line 21
    .line 22
    return-void
.end method

.method public static synthetic d(Lcom/dsh/mobile/TaskKeepAliveService;)V
    .locals 0

    .line 1
    invoke-static {p0}, Lcom/dsh/mobile/TaskKeepAliveService;->registerOutboxNetwork$changed$lambda$1(Lcom/dsh/mobile/TaskKeepAliveService;)V

    .line 2
    .line 3
    .line 4
    return-void
.end method

.method private final deliver(Lcom/dsh/mobile/TaskKeepAliveService$MonitorEvent;)V
    .locals 7

    .line 1
    iget-object v0, p0, Lcom/dsh/mobile/TaskKeepAliveService;->configs:Ljava/util/List;

    .line 2
    .line 3
    invoke-interface {v0}, Ljava/lang/Iterable;->iterator()Ljava/util/Iterator;

    .line 4
    .line 5
    .line 6
    move-result-object v0

    .line 7
    :cond_0
    invoke-interface {v0}, Ljava/util/Iterator;->hasNext()Z

    .line 8
    .line 9
    .line 10
    move-result v1

    .line 11
    if-eqz v1, :cond_1

    .line 12
    .line 13
    invoke-interface {v0}, Ljava/util/Iterator;->next()Ljava/lang/Object;

    .line 14
    .line 15
    .line 16
    move-result-object v1

    .line 17
    move-object v2, v1

    .line 18
    check-cast v2, Lcom/dsh/mobile/TaskKeepAliveService$TargetConfig;

    .line 19
    .line 20
    invoke-virtual {v2}, Lcom/dsh/mobile/TaskKeepAliveService$TargetConfig;->getScope()Ljava/lang/String;

    .line 21
    .line 22
    .line 23
    move-result-object v2

    .line 24
    invoke-virtual {p1}, Lcom/dsh/mobile/TaskKeepAliveService$MonitorEvent;->getScope()Ljava/lang/String;

    .line 25
    .line 26
    .line 27
    move-result-object v3

    .line 28
    invoke-static {v2, v3}, Lag1;->b(Ljava/lang/Object;Ljava/lang/Object;)Z

    .line 29
    .line 30
    .line 31
    move-result v2

    .line 32
    if-eqz v2, :cond_0

    .line 33
    .line 34
    goto :goto_0

    .line 35
    :cond_1
    const/4 v1, 0x0

    .line 36
    :goto_0
    check-cast v1, Lcom/dsh/mobile/TaskKeepAliveService$TargetConfig;

    .line 37
    .line 38
    const-string v0, " \u4f1a\u8bdd="

    .line 39
    .line 40
    const-string v2, "\u8fb9\u6cbf "

    .line 41
    .line 42
    const/16 v3, 0x8

    .line 43
    .line 44
    if-eqz v1, :cond_2

    .line 45
    .line 46
    invoke-virtual {v1}, Lcom/dsh/mobile/TaskKeepAliveService$TargetConfig;->getNotificationPreferences()Lcom/dsh/mobile/TaskKeepAliveService$NotificationPreferences;

    .line 47
    .line 48
    .line 49
    move-result-object v1

    .line 50
    if-eqz v1, :cond_2

    .line 51
    .line 52
    invoke-virtual {p1}, Lcom/dsh/mobile/TaskKeepAliveService$MonitorEvent;->getSessionId()Ljava/lang/String;

    .line 53
    .line 54
    .line 55
    move-result-object v4

    .line 56
    invoke-virtual {p1}, Lcom/dsh/mobile/TaskKeepAliveService$MonitorEvent;->getWorkspaceId()Ljava/lang/String;

    .line 57
    .line 58
    .line 59
    move-result-object v5

    .line 60
    invoke-virtual {p1}, Lcom/dsh/mobile/TaskKeepAliveService$MonitorEvent;->getKind()Lcom/dsh/mobile/TaskKeepAliveService$EventKind;

    .line 61
    .line 62
    .line 63
    move-result-object v6

    .line 64
    invoke-virtual {v1, v4, v5, v6}, Lcom/dsh/mobile/TaskKeepAliveService$NotificationPreferences;->allows$com_dsh_mobile_app_directRelease(Ljava/lang/String;Ljava/lang/String;Lcom/dsh/mobile/TaskKeepAliveService$EventKind;)Z

    .line 65
    .line 66
    .line 67
    move-result v1

    .line 68
    if-nez v1, :cond_2

    .line 69
    .line 70
    invoke-virtual {p1}, Lcom/dsh/mobile/TaskKeepAliveService$MonitorEvent;->getKind()Lcom/dsh/mobile/TaskKeepAliveService$EventKind;

    .line 71
    .line 72
    .line 73
    move-result-object p0

    .line 74
    invoke-virtual {p1}, Lcom/dsh/mobile/TaskKeepAliveService$MonitorEvent;->getSessionId()Ljava/lang/String;

    .line 75
    .line 76
    .line 77
    move-result-object p1

    .line 78
    invoke-static {v3, p1}, Lrq2;->Q(ILjava/lang/String;)Ljava/lang/String;

    .line 79
    .line 80
    .line 81
    move-result-object p1

    .line 82
    new-instance v1, Ljava/lang/StringBuilder;

    .line 83
    .line 84
    invoke-direct {v1, v2}, Ljava/lang/StringBuilder;-><init>(Ljava/lang/String;)V

    .line 85
    .line 86
    .line 87
    invoke-virtual {v1, p0}, Ljava/lang/StringBuilder;->append(Ljava/lang/Object;)Ljava/lang/StringBuilder;

    .line 88
    .line 89
    .line 90
    invoke-virtual {v1, v0}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 91
    .line 92
    .line 93
    invoke-virtual {v1, p1}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 94
    .line 95
    .line 96
    const-string p0, " \u5df2\u6309\u504f\u597d\u5173\u95ed"

    .line 97
    .line 98
    invoke-virtual {v1, p0}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 99
    .line 100
    .line 101
    invoke-virtual {v1}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    .line 102
    .line 103
    .line 104
    move-result-object p0

    .line 105
    invoke-static {p0}, Lcom/dsh/mobile/TaskKeepAliveServiceKt;->access$notifyDebugNote(Ljava/lang/String;)V

    .line 106
    .line 107
    .line 108
    return-void

    .line 109
    :cond_2
    sget-object v1, Lcom/dsh/mobile/TaskKeepAliveService;->activeSessionKey:Ljava/lang/String;

    .line 110
    .line 111
    invoke-virtual {p1}, Lcom/dsh/mobile/TaskKeepAliveService$MonitorEvent;->getScope()Ljava/lang/String;

    .line 112
    .line 113
    .line 114
    move-result-object v4

    .line 115
    invoke-virtual {p1}, Lcom/dsh/mobile/TaskKeepAliveService$MonitorEvent;->getSessionId()Ljava/lang/String;

    .line 116
    .line 117
    .line 118
    move-result-object v5

    .line 119
    new-instance v6, Ljava/lang/StringBuilder;

    .line 120
    .line 121
    invoke-direct {v6}, Ljava/lang/StringBuilder;-><init>()V

    .line 122
    .line 123
    .line 124
    invoke-virtual {v6, v4}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 125
    .line 126
    .line 127
    const-string v4, ":"

    .line 128
    .line 129
    invoke-virtual {v6, v4}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 130
    .line 131
    .line 132
    invoke-virtual {v6, v5}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 133
    .line 134
    .line 135
    invoke-virtual {v6}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    .line 136
    .line 137
    .line 138
    move-result-object v4

    .line 139
    invoke-static {v1, v4}, Lag1;->b(Ljava/lang/Object;Ljava/lang/Object;)Z

    .line 140
    .line 141
    .line 142
    move-result v1

    .line 143
    if-eqz v1, :cond_3

    .line 144
    .line 145
    invoke-virtual {p1}, Lcom/dsh/mobile/TaskKeepAliveService$MonitorEvent;->getKind()Lcom/dsh/mobile/TaskKeepAliveService$EventKind;

    .line 146
    .line 147
    .line 148
    move-result-object v4

    .line 149
    invoke-virtual {p1}, Lcom/dsh/mobile/TaskKeepAliveService$MonitorEvent;->getSessionId()Ljava/lang/String;

    .line 150
    .line 151
    .line 152
    move-result-object v5

    .line 153
    invoke-static {v3, v5}, Lrq2;->Q(ILjava/lang/String;)Ljava/lang/String;

    .line 154
    .line 155
    .line 156
    move-result-object v5

    .line 157
    new-instance v6, Ljava/lang/StringBuilder;

    .line 158
    .line 159
    invoke-direct {v6, v2}, Ljava/lang/StringBuilder;-><init>(Ljava/lang/String;)V

    .line 160
    .line 161
    .line 162
    invoke-virtual {v6, v4}, Ljava/lang/StringBuilder;->append(Ljava/lang/Object;)Ljava/lang/StringBuilder;

    .line 163
    .line 164
    .line 165
    invoke-virtual {v6, v0}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 166
    .line 167
    .line 168
    invoke-virtual {v6, v5}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 169
    .line 170
    .line 171
    const-string v4, " \u6b63\u5728\u770b\uff0c\u53ea\u54cd\u4e00\u58f0"

    .line 172
    .line 173
    invoke-virtual {v6, v4}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 174
    .line 175
    .line 176
    invoke-virtual {v6}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    .line 177
    .line 178
    .line 179
    move-result-object v4

    .line 180
    invoke-static {v4}, Lcom/dsh/mobile/TaskKeepAliveServiceKt;->access$notifyDebugNote(Ljava/lang/String;)V

    .line 181
    .line 182
    .line 183
    sget-object v4, Lcom/dsh/mobile/TaskKeepAliveService;->Companion:Lcom/dsh/mobile/TaskKeepAliveService$Companion;

    .line 184
    .line 185
    invoke-static {v4, p0}, Lcom/dsh/mobile/TaskKeepAliveService$Companion;->access$playWatchingChime(Lcom/dsh/mobile/TaskKeepAliveService$Companion;Landroid/content/Context;)V

    .line 186
    .line 187
    .line 188
    const/4 p0, 0x1

    .line 189
    goto :goto_1

    .line 190
    :cond_3
    sget-object v4, Lcom/dsh/mobile/TaskKeepAliveService;->Companion:Lcom/dsh/mobile/TaskKeepAliveService$Companion;

    .line 191
    .line 192
    invoke-static {v4, p0, p1}, Lcom/dsh/mobile/TaskKeepAliveService$Companion;->access$notifyEvent(Lcom/dsh/mobile/TaskKeepAliveService$Companion;Landroid/content/Context;Lcom/dsh/mobile/TaskKeepAliveService$MonitorEvent;)Z

    .line 193
    .line 194
    .line 195
    move-result p0

    .line 196
    :goto_1
    invoke-virtual {p1}, Lcom/dsh/mobile/TaskKeepAliveService$MonitorEvent;->getKind()Lcom/dsh/mobile/TaskKeepAliveService$EventKind;

    .line 197
    .line 198
    .line 199
    move-result-object v4

    .line 200
    invoke-virtual {p1}, Lcom/dsh/mobile/TaskKeepAliveService$MonitorEvent;->getSessionId()Ljava/lang/String;

    .line 201
    .line 202
    .line 203
    move-result-object p1

    .line 204
    invoke-static {v3, p1}, Lrq2;->Q(ILjava/lang/String;)Ljava/lang/String;

    .line 205
    .line 206
    .line 207
    move-result-object p1

    .line 208
    new-instance v3, Ljava/lang/StringBuilder;

    .line 209
    .line 210
    invoke-direct {v3, v2}, Ljava/lang/StringBuilder;-><init>(Ljava/lang/String;)V

    .line 211
    .line 212
    .line 213
    invoke-virtual {v3, v4}, Ljava/lang/StringBuilder;->append(Ljava/lang/Object;)Ljava/lang/StringBuilder;

    .line 214
    .line 215
    .line 216
    invoke-virtual {v3, v0}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 217
    .line 218
    .line 219
    invoke-virtual {v3, p1}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 220
    .line 221
    .line 222
    const-string p1, " posted="

    .line 223
    .line 224
    invoke-virtual {v3, p1}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 225
    .line 226
    .line 227
    invoke-virtual {v3, p0}, Ljava/lang/StringBuilder;->append(Z)Ljava/lang/StringBuilder;

    .line 228
    .line 229
    .line 230
    const-string p0, " watching="

    .line 231
    .line 232
    invoke-virtual {v3, p0}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 233
    .line 234
    .line 235
    invoke-virtual {v3, v1}, Ljava/lang/StringBuilder;->append(Z)Ljava/lang/StringBuilder;

    .line 236
    .line 237
    .line 238
    invoke-virtual {v3}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    .line 239
    .line 240
    .line 241
    move-result-object p0

    .line 242
    invoke-static {p0}, Lcom/dsh/mobile/TaskKeepAliveServiceKt;->access$notifyDebugNote(Ljava/lang/String;)V

    .line 243
    .line 244
    .line 245
    return-void
.end method

.method private final deliverOutboxEntry(Lcom/dsh/mobile/TaskKeepAliveService$TargetConfig;Lcom/dsh/mobile/TaskKeepAliveService$OutboxEntry;)Lcom/dsh/mobile/TaskKeepAliveService$OutboxDelivery;
    .locals 18

    .line 1
    move-object/from16 v0, p0

    .line 2
    .line 3
    move-object/from16 v7, p2

    .line 4
    .line 5
    invoke-direct/range {p0 .. p1}, Lcom/dsh/mobile/TaskKeepAliveService;->outboxCandidates(Lcom/dsh/mobile/TaskKeepAliveService$TargetConfig;)Ljava/util/List;

    .line 6
    .line 7
    .line 8
    move-result-object v1

    .line 9
    invoke-interface {v1}, Ljava/util/List;->isEmpty()Z

    .line 10
    .line 11
    .line 12
    move-result v2

    .line 13
    if-eqz v2, :cond_0

    .line 14
    .line 15
    new-instance v0, Lcom/dsh/mobile/TaskKeepAliveService$OutboxDelivery$Defer;

    .line 16
    .line 17
    const-string v1, "\u5019\u9009\u5730\u5740\u6b63\u5728\u51b7\u5374"

    .line 18
    .line 19
    invoke-direct {v0, v1}, Lcom/dsh/mobile/TaskKeepAliveService$OutboxDelivery$Defer;-><init>(Ljava/lang/String;)V

    .line 20
    .line 21
    .line 22
    return-object v0

    .line 23
    :cond_0
    invoke-static {}, Landroid/os/SystemClock;->elapsedRealtime()J

    .line 24
    .line 25
    .line 26
    move-result-wide v2

    .line 27
    const-wide/16 v4, 0x3a98

    .line 28
    .line 29
    add-long v5, v2, v4

    .line 30
    .line 31
    invoke-virtual {v7}, Lcom/dsh/mobile/TaskKeepAliveService$OutboxEntry;->getSessionId()Ljava/lang/String;

    .line 32
    .line 33
    .line 34
    move-result-object v2

    .line 35
    const-string v3, "UTF-8"

    .line 36
    .line 37
    invoke-static {v2, v3}, Ljava/net/URLEncoder;->encode(Ljava/lang/String;Ljava/lang/String;)Ljava/lang/String;

    .line 38
    .line 39
    .line 40
    move-result-object v2

    .line 41
    invoke-virtual {v7}, Lcom/dsh/mobile/TaskKeepAliveService$OutboxEntry;->getId()Ljava/lang/String;

    .line 42
    .line 43
    .line 44
    move-result-object v3

    .line 45
    const-string v4, "UTF-8"

    .line 46
    .line 47
    invoke-static {v3, v4}, Ljava/net/URLEncoder;->encode(Ljava/lang/String;Ljava/lang/String;)Ljava/lang/String;

    .line 48
    .line 49
    .line 50
    move-result-object v3

    .line 51
    const-string v4, "/api/mobile/v1/session/delivery?sessionId="

    .line 52
    .line 53
    const-string v8, "&clientMessageId="

    .line 54
    .line 55
    invoke-static {v4, v2, v8, v3}, Lc70;->m(Ljava/lang/String;Ljava/lang/String;Ljava/lang/String;Ljava/lang/String;)Ljava/lang/String;

    .line 56
    .line 57
    .line 58
    move-result-object v3

    .line 59
    const-string v2, "\u8fde\u4e0d\u4e0a"

    .line 60
    .line 61
    invoke-interface {v1}, Ljava/util/List;->iterator()Ljava/util/Iterator;

    .line 62
    .line 63
    .line 64
    move-result-object v8

    .line 65
    const/4 v1, 0x0

    .line 66
    move-object v9, v1

    .line 67
    move-object v10, v2

    .line 68
    :goto_0
    invoke-interface {v8}, Ljava/util/Iterator;->hasNext()Z

    .line 69
    .line 70
    .line 71
    move-result v1

    .line 72
    if-eqz v1, :cond_f

    .line 73
    .line 74
    invoke-interface {v8}, Ljava/util/Iterator;->next()Ljava/lang/Object;

    .line 75
    .line 76
    .line 77
    move-result-object v1

    .line 78
    move-object v11, v1

    .line 79
    check-cast v11, Ljava/lang/String;

    .line 80
    .line 81
    iget-boolean v1, v0, Lcom/dsh/mobile/TaskKeepAliveService;->polling:Z

    .line 82
    .line 83
    if-eqz v1, :cond_e

    .line 84
    .line 85
    invoke-static {}, Landroid/os/SystemClock;->elapsedRealtime()J

    .line 86
    .line 87
    .line 88
    move-result-wide v1

    .line 89
    cmp-long v1, v1, v5

    .line 90
    .line 91
    if-gez v1, :cond_e

    .line 92
    .line 93
    iget-object v1, v0, Lcom/dsh/mobile/TaskKeepAliveService;->outboxEntries:Ljava/util/List;

    .line 94
    .line 95
    if-eqz v1, :cond_1

    .line 96
    .line 97
    invoke-interface {v1}, Ljava/util/Collection;->isEmpty()Z

    .line 98
    .line 99
    .line 100
    move-result v2

    .line 101
    if-nez v2, :cond_e

    .line 102
    .line 103
    :cond_1
    invoke-interface {v1}, Ljava/lang/Iterable;->iterator()Ljava/util/Iterator;

    .line 104
    .line 105
    .line 106
    move-result-object v1

    .line 107
    :cond_2
    invoke-interface {v1}, Ljava/util/Iterator;->hasNext()Z

    .line 108
    .line 109
    .line 110
    move-result v2

    .line 111
    if-eqz v2, :cond_e

    .line 112
    .line 113
    invoke-interface {v1}, Ljava/util/Iterator;->next()Ljava/lang/Object;

    .line 114
    .line 115
    .line 116
    move-result-object v2

    .line 117
    check-cast v2, Lcom/dsh/mobile/TaskKeepAliveService$OutboxEntry;

    .line 118
    .line 119
    invoke-virtual {v2}, Lcom/dsh/mobile/TaskKeepAliveService$OutboxEntry;->getId()Ljava/lang/String;

    .line 120
    .line 121
    .line 122
    move-result-object v2

    .line 123
    invoke-virtual {v7}, Lcom/dsh/mobile/TaskKeepAliveService$OutboxEntry;->getId()Ljava/lang/String;

    .line 124
    .line 125
    .line 126
    move-result-object v4

    .line 127
    invoke-static {v2, v4}, Lag1;->b(Ljava/lang/Object;Ljava/lang/Object;)Z

    .line 128
    .line 129
    .line 130
    move-result v2

    .line 131
    if-eqz v2, :cond_2

    .line 132
    .line 133
    iget-object v1, v0, Lcom/dsh/mobile/TaskKeepAliveService;->outboxRoutes:Ljava/util/HashMap;

    .line 134
    .line 135
    monitor-enter v1

    .line 136
    :try_start_0
    iget-object v12, v0, Lcom/dsh/mobile/TaskKeepAliveService;->outboxNetwork:Ljava/lang/String;
    :try_end_0
    .catchall {:try_start_0 .. :try_end_0} :catchall_0

    .line 137
    .line 138
    monitor-exit v1

    .line 139
    const/4 v13, 0x1

    .line 140
    new-array v1, v13, [C

    .line 141
    .line 142
    const/16 v2, 0x2f

    .line 143
    .line 144
    const/4 v14, 0x0

    .line 145
    aput-char v2, v1, v14

    .line 146
    .line 147
    invoke-static {v11, v1}, Lrq2;->T(Ljava/lang/String;[C)Ljava/lang/String;

    .line 148
    .line 149
    .line 150
    move-result-object v1

    .line 151
    invoke-virtual {v7}, Lcom/dsh/mobile/TaskKeepAliveService$OutboxEntry;->getId()Ljava/lang/String;

    .line 152
    .line 153
    .line 154
    move-result-object v4

    .line 155
    move-object/from16 v2, p1

    .line 156
    .line 157
    invoke-direct/range {v0 .. v6}, Lcom/dsh/mobile/TaskKeepAliveService;->queryDelivery(Ljava/lang/String;Lcom/dsh/mobile/TaskKeepAliveService$TargetConfig;Ljava/lang/String;Ljava/lang/String;J)Lcom/dsh/mobile/TaskKeepAliveService$DeliveryVerdict;

    .line 158
    .line 159
    .line 160
    move-result-object v4

    .line 161
    move-object v15, v3

    .line 162
    if-nez v4, :cond_3

    .line 163
    .line 164
    const-string v10, "\u56de\u67e5\u5931\u8d25"

    .line 165
    .line 166
    invoke-direct {v0, v2, v11, v14, v12}, Lcom/dsh/mobile/TaskKeepAliveService;->noteOutboxRoute(Lcom/dsh/mobile/TaskKeepAliveService$TargetConfig;Ljava/lang/String;ZLjava/lang/String;)V

    .line 167
    .line 168
    .line 169
    :goto_1
    move-object v3, v15

    .line 170
    goto :goto_0

    .line 171
    :cond_3
    invoke-direct {v0, v2, v11, v13, v12}, Lcom/dsh/mobile/TaskKeepAliveService;->noteOutboxRoute(Lcom/dsh/mobile/TaskKeepAliveService$TargetConfig;Ljava/lang/String;ZLjava/lang/String;)V

    .line 172
    .line 173
    .line 174
    sget-object v3, Lcom/dsh/mobile/TaskKeepAliveService$DeliveryVerdict;->Delivered:Lcom/dsh/mobile/TaskKeepAliveService$DeliveryVerdict;

    .line 175
    .line 176
    if-ne v4, v3, :cond_4

    .line 177
    .line 178
    invoke-direct {v0, v7}, Lcom/dsh/mobile/TaskKeepAliveService;->acknowledgeOutboxUploads(Lcom/dsh/mobile/TaskKeepAliveService$OutboxEntry;)V

    .line 179
    .line 180
    .line 181
    sget-object v0, Lcom/dsh/mobile/TaskKeepAliveService$OutboxDelivery$Accepted;->INSTANCE:Lcom/dsh/mobile/TaskKeepAliveService$OutboxDelivery$Accepted;

    .line 182
    .line 183
    return-object v0

    .line 184
    :cond_4
    if-nez v9, :cond_6

    .line 185
    .line 186
    :try_start_1
    invoke-direct {v0, v2, v7, v5, v6}, Lcom/dsh/mobile/TaskKeepAliveService;->prepareOutboxContent(Lcom/dsh/mobile/TaskKeepAliveService$TargetConfig;Lcom/dsh/mobile/TaskKeepAliveService$OutboxEntry;J)Lorg/json/JSONArray;

    .line 187
    .line 188
    .line 189
    move-result-object v9
    :try_end_1
    .catch Lcom/dsh/mobile/UploadFailure; {:try_start_1 .. :try_end_1} :catch_0

    .line 190
    goto :goto_3

    .line 191
    :catch_0
    move-exception v0

    .line 192
    invoke-virtual {v0}, Lcom/dsh/mobile/UploadFailure;->getRetryable()Z

    .line 193
    .line 194
    .line 195
    move-result v1

    .line 196
    if-nez v1, :cond_5

    .line 197
    .line 198
    invoke-virtual {v0}, Lcom/dsh/mobile/UploadFailure;->getCode()Ljava/lang/String;

    .line 199
    .line 200
    .line 201
    move-result-object v1

    .line 202
    const-string v2, "cancelled"

    .line 203
    .line 204
    invoke-static {v1, v2}, Lag1;->b(Ljava/lang/Object;Ljava/lang/Object;)Z

    .line 205
    .line 206
    .line 207
    move-result v1

    .line 208
    if-nez v1, :cond_5

    .line 209
    .line 210
    invoke-virtual {v0}, Lcom/dsh/mobile/UploadFailure;->getCode()Ljava/lang/String;

    .line 211
    .line 212
    .line 213
    move-result-object v1

    .line 214
    const-string v2, "timeout"

    .line 215
    .line 216
    invoke-static {v1, v2}, Lag1;->b(Ljava/lang/Object;Ljava/lang/Object;)Z

    .line 217
    .line 218
    .line 219
    move-result v1

    .line 220
    if-nez v1, :cond_5

    .line 221
    .line 222
    new-instance v1, Lcom/dsh/mobile/TaskKeepAliveService$OutboxDelivery$Blocked;

    .line 223
    .line 224
    invoke-virtual {v0}, Ljava/lang/Throwable;->getMessage()Ljava/lang/String;

    .line 225
    .line 226
    .line 227
    move-result-object v0

    .line 228
    invoke-direct {v1, v0}, Lcom/dsh/mobile/TaskKeepAliveService$OutboxDelivery$Blocked;-><init>(Ljava/lang/String;)V

    .line 229
    .line 230
    .line 231
    goto :goto_2

    .line 232
    :cond_5
    new-instance v1, Lcom/dsh/mobile/TaskKeepAliveService$OutboxDelivery$Defer;

    .line 233
    .line 234
    invoke-virtual {v0}, Ljava/lang/Throwable;->getMessage()Ljava/lang/String;

    .line 235
    .line 236
    .line 237
    move-result-object v0

    .line 238
    invoke-direct {v1, v0}, Lcom/dsh/mobile/TaskKeepAliveService$OutboxDelivery$Defer;-><init>(Ljava/lang/String;)V

    .line 239
    .line 240
    .line 241
    :goto_2
    return-object v1

    .line 242
    :cond_6
    :goto_3
    move-object v4, v9

    .line 243
    iget-boolean v3, v0, Lcom/dsh/mobile/TaskKeepAliveService;->polling:Z

    .line 244
    .line 245
    if-eqz v3, :cond_d

    .line 246
    .line 247
    invoke-static {}, Landroid/os/SystemClock;->elapsedRealtime()J

    .line 248
    .line 249
    .line 250
    move-result-wide v16

    .line 251
    cmp-long v3, v16, v5

    .line 252
    .line 253
    if-gez v3, :cond_d

    .line 254
    .line 255
    iget-object v3, v0, Lcom/dsh/mobile/TaskKeepAliveService;->outboxEntries:Ljava/util/List;

    .line 256
    .line 257
    if-eqz v3, :cond_7

    .line 258
    .line 259
    invoke-interface {v3}, Ljava/util/Collection;->isEmpty()Z

    .line 260
    .line 261
    .line 262
    move-result v9

    .line 263
    if-nez v9, :cond_d

    .line 264
    .line 265
    :cond_7
    invoke-interface {v3}, Ljava/lang/Iterable;->iterator()Ljava/util/Iterator;

    .line 266
    .line 267
    .line 268
    move-result-object v3

    .line 269
    :cond_8
    invoke-interface {v3}, Ljava/util/Iterator;->hasNext()Z

    .line 270
    .line 271
    .line 272
    move-result v9

    .line 273
    if-eqz v9, :cond_d

    .line 274
    .line 275
    invoke-interface {v3}, Ljava/util/Iterator;->next()Ljava/lang/Object;

    .line 276
    .line 277
    .line 278
    move-result-object v9

    .line 279
    check-cast v9, Lcom/dsh/mobile/TaskKeepAliveService$OutboxEntry;

    .line 280
    .line 281
    invoke-virtual {v9}, Lcom/dsh/mobile/TaskKeepAliveService$OutboxEntry;->getId()Ljava/lang/String;

    .line 282
    .line 283
    .line 284
    move-result-object v9

    .line 285
    invoke-virtual {v7}, Lcom/dsh/mobile/TaskKeepAliveService$OutboxEntry;->getId()Ljava/lang/String;

    .line 286
    .line 287
    .line 288
    move-result-object v13

    .line 289
    invoke-static {v9, v13}, Lag1;->b(Ljava/lang/Object;Ljava/lang/Object;)Z

    .line 290
    .line 291
    .line 292
    move-result v9

    .line 293
    if-eqz v9, :cond_8

    .line 294
    .line 295
    if-nez v4, :cond_9

    .line 296
    .line 297
    new-instance v0, Lcom/dsh/mobile/TaskKeepAliveService$OutboxDelivery$Defer;

    .line 298
    .line 299
    const-string v1, "\u9644\u4ef6\u5c1a\u672a\u5c31\u7eea"

    .line 300
    .line 301
    invoke-direct {v0, v1}, Lcom/dsh/mobile/TaskKeepAliveService$OutboxDelivery$Defer;-><init>(Ljava/lang/String;)V

    .line 302
    .line 303
    .line 304
    return-object v0

    .line 305
    :cond_9
    move-object v3, v7

    .line 306
    invoke-direct/range {v0 .. v6}, Lcom/dsh/mobile/TaskKeepAliveService;->sendOutboxEntry(Ljava/lang/String;Lcom/dsh/mobile/TaskKeepAliveService$TargetConfig;Lcom/dsh/mobile/TaskKeepAliveService$OutboxEntry;Lorg/json/JSONArray;J)Lcom/dsh/mobile/TaskKeepAliveService$OutboxSendResult;

    .line 307
    .line 308
    .line 309
    move-result-object v1

    .line 310
    instance-of v3, v1, Lcom/dsh/mobile/TaskKeepAliveService$OutboxSendResult$Rejected;

    .line 311
    .line 312
    if-eqz v3, :cond_a

    .line 313
    .line 314
    new-instance v0, Lcom/dsh/mobile/TaskKeepAliveService$OutboxDelivery$Blocked;

    .line 315
    .line 316
    check-cast v1, Lcom/dsh/mobile/TaskKeepAliveService$OutboxSendResult$Rejected;

    .line 317
    .line 318
    invoke-virtual {v1}, Lcom/dsh/mobile/TaskKeepAliveService$OutboxSendResult$Rejected;->getError()Ljava/lang/String;

    .line 319
    .line 320
    .line 321
    move-result-object v1

    .line 322
    invoke-direct {v0, v1}, Lcom/dsh/mobile/TaskKeepAliveService$OutboxDelivery$Blocked;-><init>(Ljava/lang/String;)V

    .line 323
    .line 324
    .line 325
    return-object v0

    .line 326
    :cond_a
    instance-of v3, v1, Lcom/dsh/mobile/TaskKeepAliveService$OutboxSendResult$Transport;

    .line 327
    .line 328
    if-eqz v3, :cond_b

    .line 329
    .line 330
    move-object v3, v1

    .line 331
    check-cast v3, Lcom/dsh/mobile/TaskKeepAliveService$OutboxSendResult$Transport;

    .line 332
    .line 333
    invoke-virtual {v3}, Lcom/dsh/mobile/TaskKeepAliveService$OutboxSendResult$Transport;->getError()Ljava/lang/String;

    .line 334
    .line 335
    .line 336
    move-result-object v3

    .line 337
    invoke-direct {v0, v2, v11, v14, v12}, Lcom/dsh/mobile/TaskKeepAliveService;->noteOutboxRoute(Lcom/dsh/mobile/TaskKeepAliveService$TargetConfig;Ljava/lang/String;ZLjava/lang/String;)V

    .line 338
    .line 339
    .line 340
    move-object v10, v3

    .line 341
    :cond_b
    instance-of v1, v1, Lcom/dsh/mobile/TaskKeepAliveService$OutboxSendResult$Accepted;

    .line 342
    .line 343
    if-eqz v1, :cond_c

    .line 344
    .line 345
    invoke-direct {v0, v7}, Lcom/dsh/mobile/TaskKeepAliveService;->acknowledgeOutboxUploads(Lcom/dsh/mobile/TaskKeepAliveService$OutboxEntry;)V

    .line 346
    .line 347
    .line 348
    sget-object v0, Lcom/dsh/mobile/TaskKeepAliveService$OutboxDelivery$Accepted;->INSTANCE:Lcom/dsh/mobile/TaskKeepAliveService$OutboxDelivery$Accepted;

    .line 349
    .line 350
    return-object v0

    .line 351
    :cond_c
    move-object v9, v4

    .line 352
    goto/16 :goto_1

    .line 353
    .line 354
    :cond_d
    new-instance v0, Lcom/dsh/mobile/TaskKeepAliveService$OutboxDelivery$Defer;

    .line 355
    .line 356
    const-string v1, "\u672c\u8f6e\u8865\u53d1\u5df2\u7ed3\u675f"

    .line 357
    .line 358
    invoke-direct {v0, v1}, Lcom/dsh/mobile/TaskKeepAliveService$OutboxDelivery$Defer;-><init>(Ljava/lang/String;)V

    .line 359
    .line 360
    .line 361
    return-object v0

    .line 362
    :catchall_0
    move-exception v0

    .line 363
    monitor-exit v1

    .line 364
    throw v0

    .line 365
    :cond_e
    new-instance v0, Lcom/dsh/mobile/TaskKeepAliveService$OutboxDelivery$Defer;

    .line 366
    .line 367
    const-string v1, "\u672c\u8f6e\u8865\u53d1\u5df2\u7ed3\u675f"

    .line 368
    .line 369
    invoke-direct {v0, v1}, Lcom/dsh/mobile/TaskKeepAliveService$OutboxDelivery$Defer;-><init>(Ljava/lang/String;)V

    .line 370
    .line 371
    .line 372
    return-object v0

    .line 373
    :cond_f
    new-instance v0, Lcom/dsh/mobile/TaskKeepAliveService$OutboxDelivery$Defer;

    .line 374
    .line 375
    invoke-direct {v0, v10}, Lcom/dsh/mobile/TaskKeepAliveService$OutboxDelivery$Defer;-><init>(Ljava/lang/String;)V

    .line 376
    .line 377
    .line 378
    return-object v0
.end method

.method public static synthetic e(Lcom/dsh/mobile/TaskKeepAliveService$PollSnapshot;Lcom/dsh/mobile/TaskKeepAliveService;)V
    .locals 0

    .line 1
    invoke-static {p0, p1}, Lcom/dsh/mobile/TaskKeepAliveService;->poll$lambda$0(Lcom/dsh/mobile/TaskKeepAliveService$PollSnapshot;Lcom/dsh/mobile/TaskKeepAliveService;)V

    .line 2
    .line 3
    .line 4
    return-void
.end method

.method private final emitOutboxSignal(Ljava/lang/String;Ljava/lang/String;Ljava/lang/String;)V
    .locals 0

    .line 1
    sget-object p0, Lcom/dsh/mobile/OutboxEvents;->INSTANCE:Lcom/dsh/mobile/OutboxEvents;

    .line 2
    .line 3
    invoke-virtual {p0, p1, p2, p3}, Lcom/dsh/mobile/OutboxEvents;->emit(Ljava/lang/String;Ljava/lang/String;Ljava/lang/String;)V

    .line 4
    .line 5
    .line 6
    return-void
.end method

.method private final ensureLiveThreads()V
    .locals 5

    .line 1
    invoke-direct {p0}, Lcom/dsh/mobile/TaskKeepAliveService;->liveWanted()Z

    .line 2
    .line 3
    .line 4
    move-result v0

    .line 5
    if-eqz v0, :cond_1

    .line 6
    .line 7
    iget-object v0, p0, Lcom/dsh/mobile/TaskKeepAliveService;->pollSnapshot:Lcom/dsh/mobile/TaskKeepAliveService$PollSnapshot;

    .line 8
    .line 9
    invoke-virtual {v0}, Lcom/dsh/mobile/TaskKeepAliveService$PollSnapshot;->getConfigs()Ljava/util/List;

    .line 10
    .line 11
    .line 12
    move-result-object v0

    .line 13
    invoke-interface {v0}, Ljava/util/List;->iterator()Ljava/util/Iterator;

    .line 14
    .line 15
    .line 16
    move-result-object v0

    .line 17
    :cond_0
    :goto_0
    invoke-interface {v0}, Ljava/util/Iterator;->hasNext()Z

    .line 18
    .line 19
    .line 20
    move-result v1

    .line 21
    if-eqz v1, :cond_1

    .line 22
    .line 23
    invoke-interface {v0}, Ljava/util/Iterator;->next()Ljava/lang/Object;

    .line 24
    .line 25
    .line 26
    move-result-object v1

    .line 27
    check-cast v1, Lcom/dsh/mobile/TaskKeepAliveService$TargetConfig;

    .line 28
    .line 29
    iget-object v2, p0, Lcom/dsh/mobile/TaskKeepAliveService;->liveUnsupported:Ljava/util/Set;

    .line 30
    .line 31
    invoke-virtual {v1}, Lcom/dsh/mobile/TaskKeepAliveService$TargetConfig;->getInstanceId()Ljava/lang/String;

    .line 32
    .line 33
    .line 34
    move-result-object v3

    .line 35
    invoke-interface {v2, v3}, Ljava/util/Set;->contains(Ljava/lang/Object;)Z

    .line 36
    .line 37
    .line 38
    move-result v2

    .line 39
    if-nez v2, :cond_0

    .line 40
    .line 41
    iget-object v2, p0, Lcom/dsh/mobile/TaskKeepAliveService;->liveRunning:Ljava/util/Set;

    .line 42
    .line 43
    invoke-virtual {v1}, Lcom/dsh/mobile/TaskKeepAliveService$TargetConfig;->getInstanceId()Ljava/lang/String;

    .line 44
    .line 45
    .line 46
    move-result-object v3

    .line 47
    invoke-interface {v2, v3}, Ljava/util/Set;->add(Ljava/lang/Object;)Z

    .line 48
    .line 49
    .line 50
    move-result v2

    .line 51
    if-eqz v2, :cond_0

    .line 52
    .line 53
    iget-object v2, p0, Lcom/dsh/mobile/TaskKeepAliveService;->liveExec:Ljava/util/concurrent/ExecutorService;

    .line 54
    .line 55
    new-instance v3, Lsu2;

    .line 56
    .line 57
    const/4 v4, 0x5

    .line 58
    invoke-direct {v3, p0, v1, v4}, Lsu2;-><init>(Ljava/lang/Object;Ljava/lang/Object;B)V

    .line 59
    .line 60
    .line 61
    invoke-interface {v2, v3}, Ljava/util/concurrent/Executor;->execute(Ljava/lang/Runnable;)V

    .line 62
    .line 63
    .line 64
    goto :goto_0

    .line 65
    :cond_1
    return-void
.end method

.method private static final ensureLiveThreads$lambda$0(Lcom/dsh/mobile/TaskKeepAliveService;Lcom/dsh/mobile/TaskKeepAliveService$TargetConfig;)V
    .locals 5

    .line 1
    const-string v0, "live loop stopped: "

    .line 2
    .line 3
    const/16 v1, 0x9

    .line 4
    .line 5
    :try_start_0
    invoke-virtual {p1}, Lcom/dsh/mobile/TaskKeepAliveService$TargetConfig;->getInstanceId()Ljava/lang/String;

    .line 6
    .line 7
    .line 8
    move-result-object v2

    .line 9
    invoke-direct {p0, v2}, Lcom/dsh/mobile/TaskKeepAliveService;->liveLoop(Ljava/lang/String;)V
    :try_end_0
    .catchall {:try_start_0 .. :try_end_0} :catchall_0

    .line 10
    .line 11
    .line 12
    iget-object v0, p0, Lcom/dsh/mobile/TaskKeepAliveService;->liveRunning:Ljava/util/Set;

    .line 13
    .line 14
    invoke-virtual {p1}, Lcom/dsh/mobile/TaskKeepAliveService$TargetConfig;->getInstanceId()Ljava/lang/String;

    .line 15
    .line 16
    .line 17
    move-result-object p1

    .line 18
    invoke-interface {v0, p1}, Ljava/util/Set;->remove(Ljava/lang/Object;)Z

    .line 19
    .line 20
    .line 21
    iget-object p1, p0, Lcom/dsh/mobile/TaskKeepAliveService;->handler:Landroid/os/Handler;

    .line 22
    .line 23
    new-instance v0, Lsv2;

    .line 24
    .line 25
    invoke-direct {v0, p0, v1}, Lsv2;-><init>(Lcom/dsh/mobile/TaskKeepAliveService;B)V

    .line 26
    .line 27
    .line 28
    :goto_0
    invoke-virtual {p1, v0}, Landroid/os/Handler;->post(Ljava/lang/Runnable;)Z

    .line 29
    .line 30
    .line 31
    return-void

    .line 32
    :catchall_0
    move-exception v2

    .line 33
    :try_start_1
    const-string v3, "DSH-TaskMonitor"

    .line 34
    .line 35
    invoke-virtual {v2}, Ljava/lang/Throwable;->getMessage()Ljava/lang/String;

    .line 36
    .line 37
    .line 38
    move-result-object v2

    .line 39
    new-instance v4, Ljava/lang/StringBuilder;

    .line 40
    .line 41
    invoke-direct {v4, v0}, Ljava/lang/StringBuilder;-><init>(Ljava/lang/String;)V

    .line 42
    .line 43
    .line 44
    invoke-virtual {v4, v2}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 45
    .line 46
    .line 47
    invoke-virtual {v4}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    .line 48
    .line 49
    .line 50
    move-result-object v0

    .line 51
    invoke-static {v3, v0}, Landroid/util/Log;->d(Ljava/lang/String;Ljava/lang/String;)I
    :try_end_1
    .catchall {:try_start_1 .. :try_end_1} :catchall_1

    .line 52
    .line 53
    .line 54
    iget-object v0, p0, Lcom/dsh/mobile/TaskKeepAliveService;->liveRunning:Ljava/util/Set;

    .line 55
    .line 56
    invoke-virtual {p1}, Lcom/dsh/mobile/TaskKeepAliveService$TargetConfig;->getInstanceId()Ljava/lang/String;

    .line 57
    .line 58
    .line 59
    move-result-object p1

    .line 60
    invoke-interface {v0, p1}, Ljava/util/Set;->remove(Ljava/lang/Object;)Z

    .line 61
    .line 62
    .line 63
    iget-object p1, p0, Lcom/dsh/mobile/TaskKeepAliveService;->handler:Landroid/os/Handler;

    .line 64
    .line 65
    new-instance v0, Lsv2;

    .line 66
    .line 67
    invoke-direct {v0, p0, v1}, Lsv2;-><init>(Lcom/dsh/mobile/TaskKeepAliveService;B)V

    .line 68
    .line 69
    .line 70
    goto :goto_0

    .line 71
    :catchall_1
    move-exception v0

    .line 72
    iget-object v2, p0, Lcom/dsh/mobile/TaskKeepAliveService;->liveRunning:Ljava/util/Set;

    .line 73
    .line 74
    invoke-virtual {p1}, Lcom/dsh/mobile/TaskKeepAliveService$TargetConfig;->getInstanceId()Ljava/lang/String;

    .line 75
    .line 76
    .line 77
    move-result-object p1

    .line 78
    invoke-interface {v2, p1}, Ljava/util/Set;->remove(Ljava/lang/Object;)Z

    .line 79
    .line 80
    .line 81
    iget-object p1, p0, Lcom/dsh/mobile/TaskKeepAliveService;->handler:Landroid/os/Handler;

    .line 82
    .line 83
    new-instance v2, Lsv2;

    .line 84
    .line 85
    invoke-direct {v2, p0, v1}, Lsv2;-><init>(Lcom/dsh/mobile/TaskKeepAliveService;B)V

    .line 86
    .line 87
    .line 88
    invoke-virtual {p1, v2}, Landroid/os/Handler;->post(Ljava/lang/Runnable;)Z

    .line 89
    .line 90
    .line 91
    throw v0
.end method

.method private static final ensureLiveThreads$lambda$0$0(Lcom/dsh/mobile/TaskKeepAliveService;)V
    .locals 0

    .line 1
    invoke-direct {p0}, Lcom/dsh/mobile/TaskKeepAliveService;->ensureLiveThreads()V

    .line 2
    .line 3
    .line 4
    return-void
.end method

.method private final ensureP2P(Ljava/util/List;)Ljava/util/List;
    .locals 26
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "(",
            "Ljava/util/List<",
            "Lcom/dsh/mobile/TaskKeepAliveService$TargetConfig;",
            ">;)",
            "Ljava/util/List<",
            "Lcom/dsh/mobile/TaskKeepAliveService$TargetConfig;",
            ">;"
        }
    .end annotation

    .line 1
    move-object/from16 v0, p1

    .line 2
    .line 3
    invoke-interface {v0}, Ljava/util/List;->isEmpty()Z

    .line 4
    .line 5
    .line 6
    move-result v1

    .line 7
    if-eqz v1, :cond_0

    .line 8
    .line 9
    return-object v0

    .line 10
    :cond_0
    new-instance v1, Ljava/util/ArrayList;

    .line 11
    .line 12
    const/16 v2, 0xa

    .line 13
    .line 14
    invoke-static {v0, v2}, Lr20;->m(Ljava/lang/Iterable;I)I

    .line 15
    .line 16
    .line 17
    move-result v3

    .line 18
    invoke-direct {v1, v3}, Ljava/util/ArrayList;-><init>(I)V

    .line 19
    .line 20
    .line 21
    invoke-interface {v0}, Ljava/lang/Iterable;->iterator()Ljava/util/Iterator;

    .line 22
    .line 23
    .line 24
    move-result-object v3

    .line 25
    :goto_0
    invoke-interface {v3}, Ljava/util/Iterator;->hasNext()Z

    .line 26
    .line 27
    .line 28
    move-result v0

    .line 29
    if-eqz v0, :cond_7

    .line 30
    .line 31
    invoke-interface {v3}, Ljava/util/Iterator;->next()Ljava/lang/Object;

    .line 32
    .line 33
    .line 34
    move-result-object v0

    .line 35
    move-object v4, v0

    .line 36
    check-cast v4, Lcom/dsh/mobile/TaskKeepAliveService$TargetConfig;

    .line 37
    .line 38
    invoke-virtual {v4}, Lcom/dsh/mobile/TaskKeepAliveService$TargetConfig;->getP2pPeerKey()Ljava/lang/String;

    .line 39
    .line 40
    .line 41
    move-result-object v0

    .line 42
    invoke-static {v0}, Lrq2;->x(Ljava/lang/CharSequence;)Z

    .line 43
    .line 44
    .line 45
    move-result v0

    .line 46
    if-nez v0, :cond_6

    .line 47
    .line 48
    invoke-virtual {v4}, Lcom/dsh/mobile/TaskKeepAliveService$TargetConfig;->getP2pPrivateKey()Ljava/lang/String;

    .line 49
    .line 50
    .line 51
    move-result-object v0

    .line 52
    invoke-static {v0}, Lrq2;->x(Ljava/lang/CharSequence;)Z

    .line 53
    .line 54
    .line 55
    move-result v0

    .line 56
    if-nez v0, :cond_6

    .line 57
    .line 58
    invoke-virtual {v4}, Lcom/dsh/mobile/TaskKeepAliveService$TargetConfig;->getP2pPort()I

    .line 59
    .line 60
    .line 61
    move-result v0

    .line 62
    if-lez v0, :cond_6

    .line 63
    .line 64
    :try_start_0
    sget-object v5, Lcom/dsh/mobile/P2PTunnels;->INSTANCE:Lcom/dsh/mobile/P2PTunnels;

    .line 65
    .line 66
    invoke-virtual {v4}, Lcom/dsh/mobile/TaskKeepAliveService$TargetConfig;->getP2pPrivateKey()Ljava/lang/String;

    .line 67
    .line 68
    .line 69
    move-result-object v6

    .line 70
    invoke-virtual {v4}, Lcom/dsh/mobile/TaskKeepAliveService$TargetConfig;->getP2pPeerKey()Ljava/lang/String;

    .line 71
    .line 72
    .line 73
    move-result-object v7

    .line 74
    invoke-virtual {v4}, Lcom/dsh/mobile/TaskKeepAliveService$TargetConfig;->getP2pCandidates()Ljava/lang/String;

    .line 75
    .line 76
    .line 77
    move-result-object v8

    .line 78
    invoke-virtual {v4}, Lcom/dsh/mobile/TaskKeepAliveService$TargetConfig;->getP2pLocalCandidates()Ljava/lang/String;

    .line 79
    .line 80
    .line 81
    move-result-object v9

    .line 82
    invoke-virtual {v4}, Lcom/dsh/mobile/TaskKeepAliveService$TargetConfig;->getP2pPort()I

    .line 83
    .line 84
    .line 85
    move-result v10

    .line 86
    invoke-virtual/range {v5 .. v10}, Lcom/dsh/mobile/P2PTunnels;->start(Ljava/lang/String;Ljava/lang/String;Ljava/lang/String;Ljava/lang/String;I)Ljava/lang/String;

    .line 87
    .line 88
    .line 89
    move-result-object v0
    :try_end_0
    .catchall {:try_start_0 .. :try_end_0} :catchall_0

    .line 90
    invoke-virtual {v4}, Lcom/dsh/mobile/TaskKeepAliveService$TargetConfig;->getP2pPeerKey()Ljava/lang/String;

    .line 91
    .line 92
    .line 93
    move-result-object v6

    .line 94
    invoke-virtual {v5, v6}, Lcom/dsh/mobile/P2PTunnels;->url(Ljava/lang/String;)Ljava/lang/String;

    .line 95
    .line 96
    .line 97
    move-result-object v5

    .line 98
    invoke-static {v5}, Lrq2;->x(Ljava/lang/CharSequence;)Z

    .line 99
    .line 100
    .line 101
    move-result v6

    .line 102
    const/16 v7, 0x8

    .line 103
    .line 104
    if-eqz v6, :cond_1

    .line 105
    .line 106
    invoke-virtual {v4}, Lcom/dsh/mobile/TaskKeepAliveService$TargetConfig;->getInstanceId()Ljava/lang/String;

    .line 107
    .line 108
    .line 109
    move-result-object v5

    .line 110
    invoke-static {v7, v5}, Lrq2;->Q(ILjava/lang/String;)Ljava/lang/String;

    .line 111
    .line 112
    .line 113
    move-result-object v5

    .line 114
    new-instance v6, Ljava/lang/StringBuilder;

    .line 115
    .line 116
    const-string v7, "P2P \u6ca1\u8d77\u6765 \u5b9e\u4f8b="

    .line 117
    .line 118
    invoke-direct {v6, v7}, Ljava/lang/StringBuilder;-><init>(Ljava/lang/String;)V

    .line 119
    .line 120
    .line 121
    invoke-virtual {v6, v5}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 122
    .line 123
    .line 124
    const-string v5, " \u56de="

    .line 125
    .line 126
    invoke-virtual {v6, v5}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 127
    .line 128
    .line 129
    invoke-virtual {v6, v0}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 130
    .line 131
    .line 132
    invoke-virtual {v6}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    .line 133
    .line 134
    .line 135
    move-result-object v0

    .line 136
    invoke-static {v0}, Lcom/dsh/mobile/TaskKeepAliveServiceKt;->access$notifyDebugNote(Ljava/lang/String;)V

    .line 137
    .line 138
    .line 139
    goto/16 :goto_2

    .line 140
    .line 141
    :cond_1
    invoke-virtual {v4}, Lcom/dsh/mobile/TaskKeepAliveService$TargetConfig;->getBaseUrls()Ljava/util/List;

    .line 142
    .line 143
    .line 144
    move-result-object v0

    .line 145
    invoke-interface {v0, v5}, Ljava/util/List;->contains(Ljava/lang/Object;)Z

    .line 146
    .line 147
    .line 148
    move-result v0

    .line 149
    const-string v6, " \u7aef\u53e3="

    .line 150
    .line 151
    if-eqz v0, :cond_2

    .line 152
    .line 153
    invoke-virtual {v4}, Lcom/dsh/mobile/TaskKeepAliveService$TargetConfig;->getInstanceId()Ljava/lang/String;

    .line 154
    .line 155
    .line 156
    move-result-object v0

    .line 157
    invoke-static {v7, v0}, Lrq2;->Q(ILjava/lang/String;)Ljava/lang/String;

    .line 158
    .line 159
    .line 160
    move-result-object v0

    .line 161
    invoke-virtual {v4}, Lcom/dsh/mobile/TaskKeepAliveService$TargetConfig;->getP2pPort()I

    .line 162
    .line 163
    .line 164
    move-result v5

    .line 165
    new-instance v7, Ljava/lang/StringBuilder;

    .line 166
    .line 167
    const-string v8, "P2P \u5c31\u7eea \u5b9e\u4f8b="

    .line 168
    .line 169
    invoke-direct {v7, v8}, Ljava/lang/StringBuilder;-><init>(Ljava/lang/String;)V

    .line 170
    .line 171
    .line 172
    invoke-virtual {v7, v0}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 173
    .line 174
    .line 175
    invoke-virtual {v7, v6}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 176
    .line 177
    .line 178
    invoke-virtual {v7, v5}, Ljava/lang/StringBuilder;->append(I)Ljava/lang/StringBuilder;

    .line 179
    .line 180
    .line 181
    invoke-virtual {v7}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    .line 182
    .line 183
    .line 184
    move-result-object v0

    .line 185
    invoke-static {v0}, Lcom/dsh/mobile/TaskKeepAliveServiceKt;->access$notifyDebugNote(Ljava/lang/String;)V

    .line 186
    .line 187
    .line 188
    goto/16 :goto_2

    .line 189
    .line 190
    :cond_2
    invoke-virtual {v4}, Lcom/dsh/mobile/TaskKeepAliveService$TargetConfig;->getBaseUrls()Ljava/util/List;

    .line 191
    .line 192
    .line 193
    move-result-object v0

    .line 194
    new-instance v8, Ljava/util/ArrayList;

    .line 195
    .line 196
    invoke-static {v0, v2}, Lr20;->m(Ljava/lang/Iterable;I)I

    .line 197
    .line 198
    .line 199
    move-result v9

    .line 200
    invoke-direct {v8, v9}, Ljava/util/ArrayList;-><init>(I)V

    .line 201
    .line 202
    .line 203
    invoke-interface {v0}, Ljava/lang/Iterable;->iterator()Ljava/util/Iterator;

    .line 204
    .line 205
    .line 206
    move-result-object v0

    .line 207
    :goto_1
    invoke-interface {v0}, Ljava/util/Iterator;->hasNext()Z

    .line 208
    .line 209
    .line 210
    move-result v9

    .line 211
    if-eqz v9, :cond_4

    .line 212
    .line 213
    invoke-interface {v0}, Ljava/util/Iterator;->next()Ljava/lang/Object;

    .line 214
    .line 215
    .line 216
    move-result-object v9

    .line 217
    check-cast v9, Ljava/lang/String;

    .line 218
    .line 219
    const-string v10, "http://127.0.0.1:"

    .line 220
    .line 221
    const/4 v11, 0x0

    .line 222
    invoke-static {v9, v10, v11}, Lzq2;->o(Ljava/lang/String;Ljava/lang/String;Z)Z

    .line 223
    .line 224
    .line 225
    move-result v10

    .line 226
    if-eqz v10, :cond_3

    .line 227
    .line 228
    move-object v9, v5

    .line 229
    :cond_3
    invoke-virtual {v8, v9}, Ljava/util/ArrayList;->add(Ljava/lang/Object;)Z

    .line 230
    .line 231
    .line 232
    goto :goto_1

    .line 233
    :cond_4
    invoke-virtual {v4}, Lcom/dsh/mobile/TaskKeepAliveService$TargetConfig;->getInstanceId()Ljava/lang/String;

    .line 234
    .line 235
    .line 236
    move-result-object v0

    .line 237
    invoke-static {v7, v0}, Lrq2;->Q(ILjava/lang/String;)Ljava/lang/String;

    .line 238
    .line 239
    .line 240
    move-result-object v0

    .line 241
    invoke-virtual {v4}, Lcom/dsh/mobile/TaskKeepAliveService$TargetConfig;->getP2pPort()I

    .line 242
    .line 243
    .line 244
    move-result v7

    .line 245
    new-instance v9, Ljava/lang/StringBuilder;

    .line 246
    .line 247
    const-string v10, "P2P \u91cd\u5efa \u5b9e\u4f8b="

    .line 248
    .line 249
    invoke-direct {v9, v10}, Ljava/lang/StringBuilder;-><init>(Ljava/lang/String;)V

    .line 250
    .line 251
    .line 252
    invoke-virtual {v9, v0}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 253
    .line 254
    .line 255
    invoke-virtual {v9, v6}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 256
    .line 257
    .line 258
    invoke-virtual {v9, v7}, Ljava/lang/StringBuilder;->append(I)Ljava/lang/StringBuilder;

    .line 259
    .line 260
    .line 261
    invoke-virtual {v9}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    .line 262
    .line 263
    .line 264
    move-result-object v0

    .line 265
    invoke-static {v0}, Lcom/dsh/mobile/TaskKeepAliveServiceKt;->access$notifyDebugNote(Ljava/lang/String;)V

    .line 266
    .line 267
    .line 268
    invoke-virtual {v8}, Ljava/util/ArrayList;->isEmpty()Z

    .line 269
    .line 270
    .line 271
    move-result v0

    .line 272
    if-eqz v0, :cond_5

    .line 273
    .line 274
    invoke-static {v5}, Lq20;->f(Ljava/lang/Object;)Ljava/util/List;

    .line 275
    .line 276
    .line 277
    move-result-object v8

    .line 278
    :cond_5
    move-object v5, v8

    .line 279
    const v24, 0x3fffe

    .line 280
    .line 281
    .line 282
    const/16 v25, 0x0

    .line 283
    .line 284
    const/4 v6, 0x0

    .line 285
    const/4 v7, 0x0

    .line 286
    const/4 v8, 0x0

    .line 287
    const/4 v9, 0x0

    .line 288
    const/4 v10, 0x0

    .line 289
    const/4 v11, 0x0

    .line 290
    const/4 v12, 0x0

    .line 291
    const-wide/16 v13, 0x0

    .line 292
    .line 293
    const/4 v15, 0x0

    .line 294
    const/16 v16, 0x0

    .line 295
    .line 296
    const/16 v17, 0x0

    .line 297
    .line 298
    const/16 v18, 0x0

    .line 299
    .line 300
    const/16 v19, 0x0

    .line 301
    .line 302
    const/16 v20, 0x0

    .line 303
    .line 304
    const/16 v21, 0x0

    .line 305
    .line 306
    const/16 v22, 0x0

    .line 307
    .line 308
    const/16 v23, 0x0

    .line 309
    .line 310
    invoke-static/range {v4 .. v25}, Lcom/dsh/mobile/TaskKeepAliveService$TargetConfig;->copy$default(Lcom/dsh/mobile/TaskKeepAliveService$TargetConfig;Ljava/util/List;Ljava/lang/String;Ljava/lang/String;Ljava/lang/String;Ljava/lang/String;Ljava/lang/String;Ljava/lang/String;Ljava/lang/String;JLcom/dsh/mobile/TaskKeepAliveService$NotificationPreferences;Ljava/lang/String;Ljava/lang/String;Ljava/lang/String;Ljava/lang/String;ILjava/lang/String;Ljava/lang/String;IILjava/lang/Object;)Lcom/dsh/mobile/TaskKeepAliveService$TargetConfig;

    .line 311
    .line 312
    .line 313
    move-result-object v4

    .line 314
    goto :goto_2

    .line 315
    :catchall_0
    move-exception v0

    .line 316
    invoke-virtual {v0}, Ljava/lang/Throwable;->getMessage()Ljava/lang/String;

    .line 317
    .line 318
    .line 319
    move-result-object v0

    .line 320
    const-string v5, "p2p start failed: "

    .line 321
    .line 322
    const-string v6, "DSH-TaskMonitor"

    .line 323
    .line 324
    invoke-static {v5, v0, v6}, Lc70;->u(Ljava/lang/String;Ljava/lang/String;Ljava/lang/String;)V

    .line 325
    .line 326
    .line 327
    :cond_6
    :goto_2
    invoke-virtual {v1, v4}, Ljava/util/ArrayList;->add(Ljava/lang/Object;)Z

    .line 328
    .line 329
    .line 330
    goto/16 :goto_0

    .line 331
    .line 332
    :cond_7
    return-object v1
.end method

.method private final ensureTunnels(Ljava/util/List;)Ljava/util/List;
    .locals 26
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "(",
            "Ljava/util/List<",
            "Lcom/dsh/mobile/TaskKeepAliveService$TargetConfig;",
            ">;)",
            "Ljava/util/List<",
            "Lcom/dsh/mobile/TaskKeepAliveService$TargetConfig;",
            ">;"
        }
    .end annotation

    .line 1
    move-object/from16 v0, p1

    .line 2
    .line 3
    invoke-interface {v0}, Ljava/util/List;->isEmpty()Z

    .line 4
    .line 5
    .line 6
    move-result v1

    .line 7
    if-eqz v1, :cond_0

    .line 8
    .line 9
    return-object v0

    .line 10
    :cond_0
    new-instance v1, Ljava/util/ArrayList;

    .line 11
    .line 12
    const/16 v2, 0xa

    .line 13
    .line 14
    invoke-static {v0, v2}, Lr20;->m(Ljava/lang/Iterable;I)I

    .line 15
    .line 16
    .line 17
    move-result v3

    .line 18
    invoke-direct {v1, v3}, Ljava/util/ArrayList;-><init>(I)V

    .line 19
    .line 20
    .line 21
    invoke-interface {v0}, Ljava/lang/Iterable;->iterator()Ljava/util/Iterator;

    .line 22
    .line 23
    .line 24
    move-result-object v3

    .line 25
    :goto_0
    invoke-interface {v3}, Ljava/util/Iterator;->hasNext()Z

    .line 26
    .line 27
    .line 28
    move-result v0

    .line 29
    if-eqz v0, :cond_7

    .line 30
    .line 31
    invoke-interface {v3}, Ljava/util/Iterator;->next()Ljava/lang/Object;

    .line 32
    .line 33
    .line 34
    move-result-object v0

    .line 35
    move-object v4, v0

    .line 36
    check-cast v4, Lcom/dsh/mobile/TaskKeepAliveService$TargetConfig;

    .line 37
    .line 38
    invoke-virtual {v4}, Lcom/dsh/mobile/TaskKeepAliveService$TargetConfig;->getTunnelAddress()Ljava/lang/String;

    .line 39
    .line 40
    .line 41
    move-result-object v0

    .line 42
    invoke-static {v0}, Lrq2;->x(Ljava/lang/CharSequence;)Z

    .line 43
    .line 44
    .line 45
    move-result v0

    .line 46
    if-nez v0, :cond_6

    .line 47
    .line 48
    invoke-virtual {v4}, Lcom/dsh/mobile/TaskKeepAliveService$TargetConfig;->getTunnelKey()Ljava/lang/String;

    .line 49
    .line 50
    .line 51
    move-result-object v0

    .line 52
    invoke-static {v0}, Lrq2;->x(Ljava/lang/CharSequence;)Z

    .line 53
    .line 54
    .line 55
    move-result v0

    .line 56
    if-nez v0, :cond_6

    .line 57
    .line 58
    invoke-virtual {v4}, Lcom/dsh/mobile/TaskKeepAliveService$TargetConfig;->getTunnelPort()I

    .line 59
    .line 60
    .line 61
    move-result v0

    .line 62
    if-lez v0, :cond_6

    .line 63
    .line 64
    :try_start_0
    sget-object v0, Lcom/dsh/mobile/TailcatTunnels;->INSTANCE:Lcom/dsh/mobile/TailcatTunnels;

    .line 65
    .line 66
    invoke-virtual {v4}, Lcom/dsh/mobile/TaskKeepAliveService$TargetConfig;->getTunnelAddress()Ljava/lang/String;

    .line 67
    .line 68
    .line 69
    move-result-object v5

    .line 70
    invoke-virtual {v4}, Lcom/dsh/mobile/TaskKeepAliveService$TargetConfig;->getTunnelKey()Ljava/lang/String;

    .line 71
    .line 72
    .line 73
    move-result-object v6

    .line 74
    invoke-virtual {v4}, Lcom/dsh/mobile/TaskKeepAliveService$TargetConfig;->getTunnelPort()I

    .line 75
    .line 76
    .line 77
    move-result v7

    .line 78
    invoke-virtual {v0, v5, v6, v7}, Lcom/dsh/mobile/TailcatTunnels;->start(Ljava/lang/String;Ljava/lang/String;I)Ljava/lang/String;

    .line 79
    .line 80
    .line 81
    move-result-object v5
    :try_end_0
    .catchall {:try_start_0 .. :try_end_0} :catchall_0

    .line 82
    invoke-virtual {v4}, Lcom/dsh/mobile/TaskKeepAliveService$TargetConfig;->getTunnelAddress()Ljava/lang/String;

    .line 83
    .line 84
    .line 85
    move-result-object v6

    .line 86
    invoke-virtual {v0, v6}, Lcom/dsh/mobile/TailcatTunnels;->baseUrl(Ljava/lang/String;)Ljava/lang/String;

    .line 87
    .line 88
    .line 89
    move-result-object v0

    .line 90
    invoke-static {v0}, Lrq2;->x(Ljava/lang/CharSequence;)Z

    .line 91
    .line 92
    .line 93
    move-result v6

    .line 94
    const/16 v7, 0x8

    .line 95
    .line 96
    if-eqz v6, :cond_1

    .line 97
    .line 98
    invoke-virtual {v4}, Lcom/dsh/mobile/TaskKeepAliveService$TargetConfig;->getInstanceId()Ljava/lang/String;

    .line 99
    .line 100
    .line 101
    move-result-object v0

    .line 102
    invoke-static {v7, v0}, Lrq2;->Q(ILjava/lang/String;)Ljava/lang/String;

    .line 103
    .line 104
    .line 105
    move-result-object v0

    .line 106
    new-instance v6, Ljava/lang/StringBuilder;

    .line 107
    .line 108
    const-string v7, "\u96a7\u9053\u6ca1\u8d77\u6765 \u5b9e\u4f8b="

    .line 109
    .line 110
    invoke-direct {v6, v7}, Ljava/lang/StringBuilder;-><init>(Ljava/lang/String;)V

    .line 111
    .line 112
    .line 113
    invoke-virtual {v6, v0}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 114
    .line 115
    .line 116
    const-string v0, " \u56de="

    .line 117
    .line 118
    invoke-virtual {v6, v0}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 119
    .line 120
    .line 121
    invoke-virtual {v6, v5}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 122
    .line 123
    .line 124
    invoke-virtual {v6}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    .line 125
    .line 126
    .line 127
    move-result-object v0

    .line 128
    invoke-static {v0}, Lcom/dsh/mobile/TaskKeepAliveServiceKt;->access$notifyDebugNote(Ljava/lang/String;)V

    .line 129
    .line 130
    .line 131
    goto/16 :goto_2

    .line 132
    .line 133
    :cond_1
    invoke-virtual {v4}, Lcom/dsh/mobile/TaskKeepAliveService$TargetConfig;->getBaseUrls()Ljava/util/List;

    .line 134
    .line 135
    .line 136
    move-result-object v5

    .line 137
    invoke-interface {v5, v0}, Ljava/util/List;->contains(Ljava/lang/Object;)Z

    .line 138
    .line 139
    .line 140
    move-result v5

    .line 141
    const-string v6, " \u7aef\u53e3="

    .line 142
    .line 143
    if-eqz v5, :cond_2

    .line 144
    .line 145
    invoke-virtual {v4}, Lcom/dsh/mobile/TaskKeepAliveService$TargetConfig;->getInstanceId()Ljava/lang/String;

    .line 146
    .line 147
    .line 148
    move-result-object v0

    .line 149
    invoke-static {v7, v0}, Lrq2;->Q(ILjava/lang/String;)Ljava/lang/String;

    .line 150
    .line 151
    .line 152
    move-result-object v0

    .line 153
    invoke-virtual {v4}, Lcom/dsh/mobile/TaskKeepAliveService$TargetConfig;->getTunnelPort()I

    .line 154
    .line 155
    .line 156
    move-result v5

    .line 157
    new-instance v7, Ljava/lang/StringBuilder;

    .line 158
    .line 159
    const-string v8, "\u96a7\u9053\u5c31\u7eea \u5b9e\u4f8b="

    .line 160
    .line 161
    invoke-direct {v7, v8}, Ljava/lang/StringBuilder;-><init>(Ljava/lang/String;)V

    .line 162
    .line 163
    .line 164
    invoke-virtual {v7, v0}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 165
    .line 166
    .line 167
    invoke-virtual {v7, v6}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 168
    .line 169
    .line 170
    invoke-virtual {v7, v5}, Ljava/lang/StringBuilder;->append(I)Ljava/lang/StringBuilder;

    .line 171
    .line 172
    .line 173
    invoke-virtual {v7}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    .line 174
    .line 175
    .line 176
    move-result-object v0

    .line 177
    invoke-static {v0}, Lcom/dsh/mobile/TaskKeepAliveServiceKt;->access$notifyDebugNote(Ljava/lang/String;)V

    .line 178
    .line 179
    .line 180
    goto/16 :goto_2

    .line 181
    .line 182
    :cond_2
    invoke-virtual {v4}, Lcom/dsh/mobile/TaskKeepAliveService$TargetConfig;->getBaseUrls()Ljava/util/List;

    .line 183
    .line 184
    .line 185
    move-result-object v5

    .line 186
    new-instance v8, Ljava/util/ArrayList;

    .line 187
    .line 188
    invoke-static {v5, v2}, Lr20;->m(Ljava/lang/Iterable;I)I

    .line 189
    .line 190
    .line 191
    move-result v9

    .line 192
    invoke-direct {v8, v9}, Ljava/util/ArrayList;-><init>(I)V

    .line 193
    .line 194
    .line 195
    invoke-interface {v5}, Ljava/lang/Iterable;->iterator()Ljava/util/Iterator;

    .line 196
    .line 197
    .line 198
    move-result-object v5

    .line 199
    :goto_1
    invoke-interface {v5}, Ljava/util/Iterator;->hasNext()Z

    .line 200
    .line 201
    .line 202
    move-result v9

    .line 203
    if-eqz v9, :cond_4

    .line 204
    .line 205
    invoke-interface {v5}, Ljava/util/Iterator;->next()Ljava/lang/Object;

    .line 206
    .line 207
    .line 208
    move-result-object v9

    .line 209
    check-cast v9, Ljava/lang/String;

    .line 210
    .line 211
    const-string v10, "http://127.0.0.1:"

    .line 212
    .line 213
    const/4 v11, 0x0

    .line 214
    invoke-static {v9, v10, v11}, Lzq2;->o(Ljava/lang/String;Ljava/lang/String;Z)Z

    .line 215
    .line 216
    .line 217
    move-result v10

    .line 218
    if-eqz v10, :cond_3

    .line 219
    .line 220
    move-object v9, v0

    .line 221
    :cond_3
    invoke-virtual {v8, v9}, Ljava/util/ArrayList;->add(Ljava/lang/Object;)Z

    .line 222
    .line 223
    .line 224
    goto :goto_1

    .line 225
    :cond_4
    invoke-virtual {v4}, Lcom/dsh/mobile/TaskKeepAliveService$TargetConfig;->getInstanceId()Ljava/lang/String;

    .line 226
    .line 227
    .line 228
    move-result-object v5

    .line 229
    invoke-static {v7, v5}, Lrq2;->Q(ILjava/lang/String;)Ljava/lang/String;

    .line 230
    .line 231
    .line 232
    move-result-object v5

    .line 233
    invoke-virtual {v4}, Lcom/dsh/mobile/TaskKeepAliveService$TargetConfig;->getTunnelPort()I

    .line 234
    .line 235
    .line 236
    move-result v7

    .line 237
    new-instance v9, Ljava/lang/StringBuilder;

    .line 238
    .line 239
    const-string v10, "\u96a7\u9053\u91cd\u5efa \u5b9e\u4f8b="

    .line 240
    .line 241
    invoke-direct {v9, v10}, Ljava/lang/StringBuilder;-><init>(Ljava/lang/String;)V

    .line 242
    .line 243
    .line 244
    invoke-virtual {v9, v5}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 245
    .line 246
    .line 247
    invoke-virtual {v9, v6}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 248
    .line 249
    .line 250
    invoke-virtual {v9, v7}, Ljava/lang/StringBuilder;->append(I)Ljava/lang/StringBuilder;

    .line 251
    .line 252
    .line 253
    invoke-virtual {v9}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    .line 254
    .line 255
    .line 256
    move-result-object v5

    .line 257
    invoke-static {v5}, Lcom/dsh/mobile/TaskKeepAliveServiceKt;->access$notifyDebugNote(Ljava/lang/String;)V

    .line 258
    .line 259
    .line 260
    invoke-virtual {v8}, Ljava/util/ArrayList;->isEmpty()Z

    .line 261
    .line 262
    .line 263
    move-result v5

    .line 264
    if-eqz v5, :cond_5

    .line 265
    .line 266
    invoke-static {v0}, Lq20;->f(Ljava/lang/Object;)Ljava/util/List;

    .line 267
    .line 268
    .line 269
    move-result-object v8

    .line 270
    :cond_5
    move-object v5, v8

    .line 271
    const v24, 0x3fffe

    .line 272
    .line 273
    .line 274
    const/16 v25, 0x0

    .line 275
    .line 276
    const/4 v6, 0x0

    .line 277
    const/4 v7, 0x0

    .line 278
    const/4 v8, 0x0

    .line 279
    const/4 v9, 0x0

    .line 280
    const/4 v10, 0x0

    .line 281
    const/4 v11, 0x0

    .line 282
    const/4 v12, 0x0

    .line 283
    const-wide/16 v13, 0x0

    .line 284
    .line 285
    const/4 v15, 0x0

    .line 286
    const/16 v16, 0x0

    .line 287
    .line 288
    const/16 v17, 0x0

    .line 289
    .line 290
    const/16 v18, 0x0

    .line 291
    .line 292
    const/16 v19, 0x0

    .line 293
    .line 294
    const/16 v20, 0x0

    .line 295
    .line 296
    const/16 v21, 0x0

    .line 297
    .line 298
    const/16 v22, 0x0

    .line 299
    .line 300
    const/16 v23, 0x0

    .line 301
    .line 302
    invoke-static/range {v4 .. v25}, Lcom/dsh/mobile/TaskKeepAliveService$TargetConfig;->copy$default(Lcom/dsh/mobile/TaskKeepAliveService$TargetConfig;Ljava/util/List;Ljava/lang/String;Ljava/lang/String;Ljava/lang/String;Ljava/lang/String;Ljava/lang/String;Ljava/lang/String;Ljava/lang/String;JLcom/dsh/mobile/TaskKeepAliveService$NotificationPreferences;Ljava/lang/String;Ljava/lang/String;Ljava/lang/String;Ljava/lang/String;ILjava/lang/String;Ljava/lang/String;IILjava/lang/Object;)Lcom/dsh/mobile/TaskKeepAliveService$TargetConfig;

    .line 303
    .line 304
    .line 305
    move-result-object v4

    .line 306
    goto :goto_2

    .line 307
    :catchall_0
    move-exception v0

    .line 308
    invoke-virtual {v0}, Ljava/lang/Throwable;->getMessage()Ljava/lang/String;

    .line 309
    .line 310
    .line 311
    move-result-object v0

    .line 312
    const-string v5, "tailcat start failed: "

    .line 313
    .line 314
    const-string v6, "DSH-TaskMonitor"

    .line 315
    .line 316
    invoke-static {v5, v0, v6}, Lc70;->u(Ljava/lang/String;Ljava/lang/String;Ljava/lang/String;)V

    .line 317
    .line 318
    .line 319
    :cond_6
    :goto_2
    invoke-virtual {v1, v4}, Ljava/util/ArrayList;->add(Ljava/lang/Object;)Z

    .line 320
    .line 321
    .line 322
    goto/16 :goto_0

    .line 323
    .line 324
    :cond_7
    return-object v1
.end method

.method public static synthetic f(Lcom/dsh/mobile/TaskKeepAliveService;Lcom/dsh/mobile/TaskKeepAliveService$PollSnapshot;Ljava/util/LinkedHashMap;Ljava/util/ArrayList;Ljava/util/LinkedHashMap;Ljava/util/LinkedHashMap;Ljava/util/LinkedHashMap;Ljava/util/LinkedHashSet;Ljava/util/LinkedHashMap;Ljava/util/Set;Ljava/util/LinkedHashSet;Ljava/util/LinkedHashSet;Ljava/util/LinkedHashMap;Ljava/util/LinkedHashSet;)V
    .locals 0

    .line 1
    invoke-static/range {p0 .. p13}, Lcom/dsh/mobile/TaskKeepAliveService;->poll$lambda$0$2(Lcom/dsh/mobile/TaskKeepAliveService;Lcom/dsh/mobile/TaskKeepAliveService$PollSnapshot;Ljava/util/Map;Ljava/util/List;Ljava/util/Map;Ljava/util/Map;Ljava/util/Map;Ljava/util/Set;Ljava/util/Map;Ljava/util/Set;Ljava/util/Set;Ljava/util/Set;Ljava/util/Map;Ljava/util/Set;)V

    .line 2
    .line 3
    .line 4
    return-void
.end method

.method private final fetchFrom(Ljava/lang/String;Lcom/dsh/mobile/TaskKeepAliveService$TargetConfig;)Lorg/json/JSONArray;
    .locals 10

    .line 1
    const-string v0, "items"

    .line 2
    .line 3
    const-string v1, "poll failed: "

    .line 4
    .line 5
    const/4 v2, 0x1

    .line 6
    const/4 v3, 0x0

    .line 7
    :try_start_0
    new-array v2, v2, [C

    .line 8
    .line 9
    const/4 v4, 0x0

    .line 10
    const/16 v5, 0x2f

    .line 11
    .line 12
    aput-char v5, v2, v4

    .line 13
    .line 14
    invoke-static {p1, v2}, Lrq2;->T(Ljava/lang/String;[C)Ljava/lang/String;

    .line 15
    .line 16
    .line 17
    move-result-object p1

    .line 18
    new-instance v2, Ljava/lang/StringBuilder;

    .line 19
    .line 20
    invoke-direct {v2}, Ljava/lang/StringBuilder;-><init>()V

    .line 21
    .line 22
    .line 23
    invoke-virtual {v2, p1}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 24
    .line 25
    .line 26
    const-string p1, "/api/mobile/v1/sessions?fresh=1"

    .line 27
    .line 28
    invoke-virtual {v2, p1}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 29
    .line 30
    .line 31
    invoke-virtual {v2}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    .line 32
    .line 33
    .line 34
    move-result-object v5

    .line 35
    const/4 v8, 0x4

    .line 36
    const/4 v9, 0x0

    .line 37
    const/4 v7, 0x0

    .line 38
    move-object v4, p0

    .line 39
    move-object v6, p2

    .line 40
    invoke-static/range {v4 .. v9}, Lcom/dsh/mobile/TaskKeepAliveService;->openJson$default(Lcom/dsh/mobile/TaskKeepAliveService;Ljava/lang/String;Lcom/dsh/mobile/TaskKeepAliveService$TargetConfig;IILjava/lang/Object;)Li12;

    .line 41
    .line 42
    .line 43
    move-result-object p0

    .line 44
    iget-object p1, p0, Li12;->W:Ljava/lang/Object;

    .line 45
    .line 46
    move-object v5, p1

    .line 47
    check-cast v5, Ljava/net/HttpURLConnection;

    .line 48
    .line 49
    iget-object p0, p0, Li12;->X:Ljava/lang/Object;

    .line 50
    .line 51
    move-object v6, p0

    .line 52
    check-cast v6, Lcom/dsh/mobile/TaskKeepAliveService$RequestSeal;
    :try_end_0
    .catch Ljava/lang/Exception; {:try_start_0 .. :try_end_0} :catch_1
    .catchall {:try_start_0 .. :try_end_0} :catchall_0

    .line 53
    .line 54
    :try_start_1
    invoke-virtual {v5}, Ljava/net/HttpURLConnection;->getResponseCode()I

    .line 55
    .line 56
    .line 57
    move-result p0

    .line 58
    const/16 p1, 0xc8

    .line 59
    .line 60
    if-gt p1, p0, :cond_1

    .line 61
    .line 62
    const/16 p1, 0x12c

    .line 63
    .line 64
    if-ge p0, p1, :cond_1

    .line 65
    .line 66
    const/4 v8, 0x4

    .line 67
    const/4 v9, 0x0

    .line 68
    const/4 v7, 0x0

    .line 69
    invoke-static/range {v4 .. v9}, Lcom/dsh/mobile/TaskKeepAliveService;->readJson$default(Lcom/dsh/mobile/TaskKeepAliveService;Ljava/net/HttpURLConnection;Lcom/dsh/mobile/TaskKeepAliveService$RequestSeal;Ljava/lang/String;ILjava/lang/Object;)Lorg/json/JSONObject;

    .line 70
    .line 71
    .line 72
    move-result-object p0

    .line 73
    invoke-virtual {p0, v0}, Lorg/json/JSONObject;->optJSONArray(Ljava/lang/String;)Lorg/json/JSONArray;

    .line 74
    .line 75
    .line 76
    move-result-object p1

    .line 77
    if-nez p1, :cond_0

    .line 78
    .line 79
    const-string p1, "data"

    .line 80
    .line 81
    invoke-virtual {p0, p1}, Lorg/json/JSONObject;->optJSONObject(Ljava/lang/String;)Lorg/json/JSONObject;

    .line 82
    .line 83
    .line 84
    move-result-object p0

    .line 85
    if-eqz p0, :cond_1

    .line 86
    .line 87
    invoke-virtual {p0, v0}, Lorg/json/JSONObject;->optJSONArray(Ljava/lang/String;)Lorg/json/JSONArray;

    .line 88
    .line 89
    .line 90
    move-result-object v3
    :try_end_1
    .catch Ljava/lang/Exception; {:try_start_1 .. :try_end_1} :catch_0
    .catchall {:try_start_1 .. :try_end_1} :catchall_1

    .line 91
    goto :goto_0

    .line 92
    :cond_0
    move-object v3, p1

    .line 93
    :cond_1
    :goto_0
    invoke-virtual {v5}, Ljava/net/HttpURLConnection;->disconnect()V

    .line 94
    .line 95
    .line 96
    return-object v3

    .line 97
    :catch_0
    move-exception v0

    .line 98
    move-object p0, v0

    .line 99
    goto :goto_1

    .line 100
    :catch_1
    move-exception v0

    .line 101
    move-object p0, v0

    .line 102
    move-object v5, v3

    .line 103
    goto :goto_1

    .line 104
    :catchall_0
    move-exception v0

    .line 105
    move-object p0, v0

    .line 106
    goto :goto_2

    .line 107
    :goto_1
    :try_start_2
    const-string p1, "DSH-TaskMonitor"

    .line 108
    .line 109
    invoke-virtual {p0}, Ljava/lang/Throwable;->getMessage()Ljava/lang/String;

    .line 110
    .line 111
    .line 112
    move-result-object p0

    .line 113
    new-instance p2, Ljava/lang/StringBuilder;

    .line 114
    .line 115
    invoke-direct {p2, v1}, Ljava/lang/StringBuilder;-><init>(Ljava/lang/String;)V

    .line 116
    .line 117
    .line 118
    invoke-virtual {p2, p0}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 119
    .line 120
    .line 121
    invoke-virtual {p2}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    .line 122
    .line 123
    .line 124
    move-result-object p0

    .line 125
    invoke-static {p1, p0}, Landroid/util/Log;->d(Ljava/lang/String;Ljava/lang/String;)I
    :try_end_2
    .catchall {:try_start_2 .. :try_end_2} :catchall_1

    .line 126
    .line 127
    .line 128
    if-eqz v5, :cond_2

    .line 129
    .line 130
    invoke-virtual {v5}, Ljava/net/HttpURLConnection;->disconnect()V

    .line 131
    .line 132
    .line 133
    :cond_2
    return-object v3

    .line 134
    :catchall_1
    move-exception v0

    .line 135
    move-object p0, v0

    .line 136
    move-object v3, v5

    .line 137
    :goto_2
    if-eqz v3, :cond_3

    .line 138
    .line 139
    invoke-virtual {v3}, Ljava/net/HttpURLConnection;->disconnect()V

    .line 140
    .line 141
    .line 142
    :cond_3
    throw p0
.end method

.method private final fetchMonitor(Lcom/dsh/mobile/TaskKeepAliveService$TargetConfig;Ljava/lang/String;IILjava/lang/String;)Lcom/dsh/mobile/TaskKeepAliveService$FetchResult;
    .locals 19

    .line 1
    move-object/from16 v1, p0

    .line 2
    .line 3
    move-object/from16 v7, p2

    .line 4
    .line 5
    move/from16 v8, p4

    .line 6
    .line 7
    move-object/from16 v9, p5

    .line 8
    .line 9
    const-string v10, "items"

    .line 10
    .line 11
    invoke-virtual/range {p1 .. p1}, Lcom/dsh/mobile/TaskKeepAliveService$TargetConfig;->getBaseUrls()Ljava/util/List;

    .line 12
    .line 13
    .line 14
    move-result-object v11

    .line 15
    invoke-interface {v11}, Ljava/util/List;->isEmpty()Z

    .line 16
    .line 17
    .line 18
    move-result v0

    .line 19
    if-eqz v0, :cond_0

    .line 20
    .line 21
    sget-object v0, Lcom/dsh/mobile/TaskKeepAliveService$FetchResult$Failed;->INSTANCE:Lcom/dsh/mobile/TaskKeepAliveService$FetchResult$Failed;

    .line 22
    .line 23
    return-object v0

    .line 24
    :cond_0
    new-instance v0, Ljava/lang/StringBuilder;

    .line 25
    .line 26
    invoke-direct {v0}, Ljava/lang/StringBuilder;-><init>()V

    .line 27
    .line 28
    .line 29
    if-eqz v7, :cond_1

    .line 30
    .line 31
    invoke-static {v7}, Lrq2;->x(Ljava/lang/CharSequence;)Z

    .line 32
    .line 33
    .line 34
    move-result v2

    .line 35
    if-nez v2, :cond_1

    .line 36
    .line 37
    const-string v2, "?rev="

    .line 38
    .line 39
    invoke-virtual {v0, v2}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 40
    .line 41
    .line 42
    const-string v2, "UTF-8"

    .line 43
    .line 44
    invoke-static {v7, v2}, Ljava/net/URLEncoder;->encode(Ljava/lang/String;Ljava/lang/String;)Ljava/lang/String;

    .line 45
    .line 46
    .line 47
    move-result-object v2

    .line 48
    invoke-virtual {v0, v2}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 49
    .line 50
    .line 51
    :cond_1
    if-lez v8, :cond_3

    .line 52
    .line 53
    if-eqz v7, :cond_2

    .line 54
    .line 55
    invoke-static {v7}, Lrq2;->x(Ljava/lang/CharSequence;)Z

    .line 56
    .line 57
    .line 58
    move-result v2

    .line 59
    if-nez v2, :cond_2

    .line 60
    .line 61
    const-string v2, "&"

    .line 62
    .line 63
    goto :goto_0

    .line 64
    :cond_2
    const-string v2, "?"

    .line 65
    .line 66
    :goto_0
    invoke-virtual {v0, v2}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 67
    .line 68
    .line 69
    const-string v2, "wait="

    .line 70
    .line 71
    invoke-virtual {v0, v2}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 72
    .line 73
    .line 74
    invoke-virtual {v0, v8}, Ljava/lang/StringBuilder;->append(I)Ljava/lang/StringBuilder;

    .line 75
    .line 76
    .line 77
    :cond_3
    invoke-virtual {v0}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    .line 78
    .line 79
    .line 80
    move-result-object v12

    .line 81
    invoke-interface {v11}, Ljava/util/Collection;->size()I

    .line 82
    .line 83
    .line 84
    move-result v13

    .line 85
    const/4 v14, 0x0

    .line 86
    move v15, v14

    .line 87
    :goto_1
    if-ge v15, v13, :cond_14

    .line 88
    .line 89
    add-int v0, p3, v15

    .line 90
    .line 91
    invoke-interface {v11}, Ljava/util/List;->size()I

    .line 92
    .line 93
    .line 94
    move-result v2

    .line 95
    rem-int/2addr v0, v2

    .line 96
    const/16 v16, 0x0

    .line 97
    .line 98
    :try_start_0
    invoke-interface {v11, v0}, Ljava/util/List;->get(I)Ljava/lang/Object;

    .line 99
    .line 100
    .line 101
    move-result-object v2

    .line 102
    check-cast v2, Ljava/lang/String;

    .line 103
    .line 104
    const/4 v3, 0x1

    .line 105
    new-array v3, v3, [C

    .line 106
    .line 107
    const/16 v4, 0x2f

    .line 108
    .line 109
    aput-char v4, v3, v14

    .line 110
    .line 111
    invoke-static {v2, v3}, Lrq2;->T(Ljava/lang/String;[C)Ljava/lang/String;

    .line 112
    .line 113
    .line 114
    move-result-object v2

    .line 115
    new-instance v3, Ljava/lang/StringBuilder;

    .line 116
    .line 117
    invoke-direct {v3}, Ljava/lang/StringBuilder;-><init>()V

    .line 118
    .line 119
    .line 120
    invoke-virtual {v3, v2}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 121
    .line 122
    .line 123
    const-string v2, "/api/mobile/v1/monitor"

    .line 124
    .line 125
    invoke-virtual {v3, v2}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 126
    .line 127
    .line 128
    invoke-virtual {v3, v12}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 129
    .line 130
    .line 131
    invoke-virtual {v3}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    .line 132
    .line 133
    .line 134
    move-result-object v2

    .line 135
    if-lez v8, :cond_4

    .line 136
    .line 137
    const/16 v3, 0x7530

    .line 138
    .line 139
    :goto_2
    move-object/from16 v4, p1

    .line 140
    .line 141
    goto :goto_3

    .line 142
    :cond_4
    const/16 v3, 0x2710

    .line 143
    .line 144
    goto :goto_2

    .line 145
    :goto_3
    invoke-direct {v1, v2, v4, v3}, Lcom/dsh/mobile/TaskKeepAliveService;->openJson(Ljava/lang/String;Lcom/dsh/mobile/TaskKeepAliveService$TargetConfig;I)Li12;

    .line 146
    .line 147
    .line 148
    move-result-object v2

    .line 149
    iget-object v3, v2, Li12;->W:Ljava/lang/Object;

    .line 150
    .line 151
    check-cast v3, Ljava/net/HttpURLConnection;

    .line 152
    .line 153
    iget-object v2, v2, Li12;->X:Ljava/lang/Object;

    .line 154
    .line 155
    check-cast v2, Lcom/dsh/mobile/TaskKeepAliveService$RequestSeal;
    :try_end_0
    .catch Ljava/lang/Exception; {:try_start_0 .. :try_end_0} :catch_3
    .catchall {:try_start_0 .. :try_end_0} :catchall_3

    .line 156
    .line 157
    :try_start_1
    invoke-virtual {v3}, Ljava/net/HttpURLConnection;->getResponseCode()I

    .line 158
    .line 159
    .line 160
    move-result v5
    :try_end_1
    .catch Ljava/lang/Exception; {:try_start_1 .. :try_end_1} :catch_2
    .catchall {:try_start_1 .. :try_end_1} :catchall_2

    .line 161
    const/16 v6, 0x12c

    .line 162
    .line 163
    const/16 v14, 0xc8

    .line 164
    .line 165
    if-eqz v9, :cond_6

    .line 166
    .line 167
    if-gt v14, v5, :cond_5

    .line 168
    .line 169
    if-lt v5, v6, :cond_6

    .line 170
    .line 171
    :cond_5
    :try_start_2
    invoke-virtual {v4}, Lcom/dsh/mobile/TaskKeepAliveService$TargetConfig;->getInstanceId()Ljava/lang/String;

    .line 172
    .line 173
    .line 174
    move-result-object v6

    .line 175
    const/16 v14, 0x8

    .line 176
    .line 177
    invoke-static {v14, v6}, Lrq2;->Q(ILjava/lang/String;)Ljava/lang/String;

    .line 178
    .line 179
    .line 180
    move-result-object v6

    .line 181
    invoke-interface {v11}, Ljava/util/List;->size()I

    .line 182
    .line 183
    .line 184
    move-result v14

    .line 185
    move-object/from16 v18, v2

    .line 186
    .line 187
    new-instance v2, Ljava/lang/StringBuilder;

    .line 188
    .line 189
    invoke-direct {v2}, Ljava/lang/StringBuilder;-><init>()V

    .line 190
    .line 191
    .line 192
    invoke-virtual {v2, v9}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 193
    .line 194
    .line 195
    const-string v4, " \u5931\u8d25 \u5b9e\u4f8b="

    .line 196
    .line 197
    invoke-virtual {v2, v4}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 198
    .line 199
    .line 200
    invoke-virtual {v2, v6}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 201
    .line 202
    .line 203
    const-string v4, " status="

    .line 204
    .line 205
    invoke-virtual {v2, v4}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 206
    .line 207
    .line 208
    invoke-virtual {v2, v5}, Ljava/lang/StringBuilder;->append(I)Ljava/lang/StringBuilder;

    .line 209
    .line 210
    .line 211
    const-string v4, " \u5730\u5740="

    .line 212
    .line 213
    invoke-virtual {v2, v4}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 214
    .line 215
    .line 216
    invoke-virtual {v2, v0}, Ljava/lang/StringBuilder;->append(I)Ljava/lang/StringBuilder;

    .line 217
    .line 218
    .line 219
    const-string v4, "/"

    .line 220
    .line 221
    invoke-virtual {v2, v4}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 222
    .line 223
    .line 224
    invoke-virtual {v2, v14}, Ljava/lang/StringBuilder;->append(I)Ljava/lang/StringBuilder;

    .line 225
    .line 226
    .line 227
    invoke-virtual {v2}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    .line 228
    .line 229
    .line 230
    move-result-object v2

    .line 231
    invoke-static {v2}, Lcom/dsh/mobile/TaskKeepAliveServiceKt;->access$notifyDebugNote(Ljava/lang/String;)V

    .line 232
    .line 233
    .line 234
    goto :goto_4

    .line 235
    :cond_6
    move-object/from16 v18, v2

    .line 236
    .line 237
    :goto_4
    const/16 v2, 0x194

    .line 238
    .line 239
    if-eq v5, v2, :cond_11

    .line 240
    .line 241
    const/16 v2, 0x190

    .line 242
    .line 243
    if-ne v5, v2, :cond_7

    .line 244
    .line 245
    if-eqz v18, :cond_11

    .line 246
    .line 247
    :cond_7
    const/16 v2, 0x1f7

    .line 248
    .line 249
    if-ne v5, v2, :cond_8

    .line 250
    .line 251
    invoke-direct {v1, v3}, Lcom/dsh/mobile/TaskKeepAliveService;->migratedTarget(Ljava/net/HttpURLConnection;)Ljava/lang/String;

    .line 252
    .line 253
    .line 254
    move-result-object v2

    .line 255
    if-eqz v2, :cond_8

    .line 256
    .line 257
    new-instance v4, Lcom/dsh/mobile/TaskKeepAliveService$FetchResult$Migrated;

    .line 258
    .line 259
    invoke-direct {v4, v0, v2}, Lcom/dsh/mobile/TaskKeepAliveService$FetchResult$Migrated;-><init>(ILjava/lang/String;)V
    :try_end_2
    .catch Ljava/lang/Exception; {:try_start_2 .. :try_end_2} :catch_0
    .catchall {:try_start_2 .. :try_end_2} :catchall_0

    .line 260
    .line 261
    .line 262
    invoke-virtual {v3}, Ljava/net/HttpURLConnection;->disconnect()V

    .line 263
    .line 264
    .line 265
    return-object v4

    .line 266
    :catchall_0
    move-exception v0

    .line 267
    move-object/from16 v16, v3

    .line 268
    .line 269
    goto/16 :goto_b

    .line 270
    .line 271
    :catch_0
    move-exception v0

    .line 272
    move-object/from16 v16, v3

    .line 273
    .line 274
    goto/16 :goto_9

    .line 275
    .line 276
    :cond_8
    const/16 v2, 0xc8

    .line 277
    .line 278
    if-gt v2, v5, :cond_f

    .line 279
    .line 280
    const/16 v2, 0x12c

    .line 281
    .line 282
    if-ge v5, v2, :cond_f

    .line 283
    .line 284
    const/4 v5, 0x4

    .line 285
    const/4 v6, 0x0

    .line 286
    const/4 v4, 0x0

    .line 287
    move-object v2, v3

    .line 288
    move-object/from16 v3, v18

    .line 289
    .line 290
    :try_start_3
    invoke-static/range {v1 .. v6}, Lcom/dsh/mobile/TaskKeepAliveService;->readJson$default(Lcom/dsh/mobile/TaskKeepAliveService;Ljava/net/HttpURLConnection;Lcom/dsh/mobile/TaskKeepAliveService$RequestSeal;Ljava/lang/String;ILjava/lang/Object;)Lorg/json/JSONObject;

    .line 291
    .line 292
    .line 293
    move-result-object v3

    .line 294
    const-string v4, "revision"

    .line 295
    .line 296
    invoke-virtual {v3, v4}, Lorg/json/JSONObject;->optString(Ljava/lang/String;)Ljava/lang/String;

    .line 297
    .line 298
    .line 299
    move-result-object v4

    .line 300
    invoke-virtual {v4}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 301
    .line 302
    .line 303
    invoke-static {v4}, Lrq2;->x(Ljava/lang/CharSequence;)Z

    .line 304
    .line 305
    .line 306
    move-result v5

    .line 307
    if-eqz v5, :cond_9

    .line 308
    .line 309
    move-object/from16 v4, v16

    .line 310
    .line 311
    :cond_9
    const-string v5, "unchanged"

    .line 312
    .line 313
    const/4 v6, 0x0

    .line 314
    invoke-virtual {v3, v5, v6}, Lorg/json/JSONObject;->optBoolean(Ljava/lang/String;Z)Z

    .line 315
    .line 316
    .line 317
    move-result v5

    .line 318
    if-eqz v5, :cond_c

    .line 319
    .line 320
    iget-object v3, v1, Lcom/dsh/mobile/TaskKeepAliveService;->liveContacts:Ljava/util/concurrent/ConcurrentHashMap;

    .line 321
    .line 322
    invoke-virtual/range {p1 .. p1}, Lcom/dsh/mobile/TaskKeepAliveService$TargetConfig;->getInstanceId()Ljava/lang/String;

    .line 323
    .line 324
    .line 325
    move-result-object v5

    .line 326
    invoke-static {}, Ljava/lang/System;->currentTimeMillis()J

    .line 327
    .line 328
    .line 329
    move-result-wide v16

    .line 330
    invoke-static/range {v16 .. v17}, Ljava/lang/Long;->valueOf(J)Ljava/lang/Long;

    .line 331
    .line 332
    .line 333
    move-result-object v14

    .line 334
    invoke-interface {v3, v5, v14}, Ljava/util/Map;->put(Ljava/lang/Object;Ljava/lang/Object;)Ljava/lang/Object;

    .line 335
    .line 336
    .line 337
    new-instance v3, Lcom/dsh/mobile/TaskKeepAliveService$FetchResult$Unchanged;

    .line 338
    .line 339
    if-nez v4, :cond_b

    .line 340
    .line 341
    if-nez v7, :cond_a

    .line 342
    .line 343
    const-string v4, ""

    .line 344
    .line 345
    goto :goto_5

    .line 346
    :cond_a
    move-object v4, v7

    .line 347
    :cond_b
    :goto_5
    invoke-direct {v3, v0, v4}, Lcom/dsh/mobile/TaskKeepAliveService$FetchResult$Unchanged;-><init>(ILjava/lang/String;)V

    .line 348
    .line 349
    .line 350
    goto :goto_6

    .line 351
    :cond_c
    invoke-virtual {v3, v10}, Lorg/json/JSONObject;->optJSONArray(Ljava/lang/String;)Lorg/json/JSONArray;

    .line 352
    .line 353
    .line 354
    move-result-object v5

    .line 355
    if-nez v5, :cond_e

    .line 356
    .line 357
    const-string v5, "data"

    .line 358
    .line 359
    invoke-virtual {v3, v5}, Lorg/json/JSONObject;->optJSONObject(Ljava/lang/String;)Lorg/json/JSONObject;

    .line 360
    .line 361
    .line 362
    move-result-object v3

    .line 363
    if-eqz v3, :cond_d

    .line 364
    .line 365
    invoke-virtual {v3, v10}, Lorg/json/JSONObject;->optJSONArray(Ljava/lang/String;)Lorg/json/JSONArray;

    .line 366
    .line 367
    .line 368
    move-result-object v16

    .line 369
    :cond_d
    move-object/from16 v5, v16

    .line 370
    .line 371
    :cond_e
    if-eqz v5, :cond_10

    .line 372
    .line 373
    iget-object v3, v1, Lcom/dsh/mobile/TaskKeepAliveService;->liveContacts:Ljava/util/concurrent/ConcurrentHashMap;

    .line 374
    .line 375
    invoke-virtual/range {p1 .. p1}, Lcom/dsh/mobile/TaskKeepAliveService$TargetConfig;->getInstanceId()Ljava/lang/String;

    .line 376
    .line 377
    .line 378
    move-result-object v14

    .line 379
    invoke-static {}, Ljava/lang/System;->currentTimeMillis()J

    .line 380
    .line 381
    .line 382
    move-result-wide v16

    .line 383
    invoke-static/range {v16 .. v17}, Ljava/lang/Long;->valueOf(J)Ljava/lang/Long;

    .line 384
    .line 385
    .line 386
    move-result-object v6

    .line 387
    invoke-interface {v3, v14, v6}, Ljava/util/Map;->put(Ljava/lang/Object;Ljava/lang/Object;)Ljava/lang/Object;

    .line 388
    .line 389
    .line 390
    new-instance v3, Lcom/dsh/mobile/TaskKeepAliveService$FetchResult$Items;

    .line 391
    .line 392
    invoke-direct {v3, v0, v5, v4}, Lcom/dsh/mobile/TaskKeepAliveService$FetchResult$Items;-><init>(ILorg/json/JSONArray;Ljava/lang/String;)V
    :try_end_3
    .catch Ljava/lang/Exception; {:try_start_3 .. :try_end_3} :catch_1
    .catchall {:try_start_3 .. :try_end_3} :catchall_1

    .line 393
    .line 394
    .line 395
    :goto_6
    invoke-virtual {v2}, Ljava/net/HttpURLConnection;->disconnect()V

    .line 396
    .line 397
    .line 398
    return-object v3

    .line 399
    :catchall_1
    move-exception v0

    .line 400
    :goto_7
    move-object/from16 v16, v2

    .line 401
    .line 402
    goto :goto_b

    .line 403
    :catch_1
    move-exception v0

    .line 404
    :goto_8
    move-object/from16 v16, v2

    .line 405
    .line 406
    goto :goto_9

    .line 407
    :cond_f
    move-object v2, v3

    .line 408
    :cond_10
    invoke-virtual {v2}, Ljava/net/HttpURLConnection;->disconnect()V

    .line 409
    .line 410
    .line 411
    goto :goto_a

    .line 412
    :cond_11
    move-object v2, v3

    .line 413
    invoke-virtual {v2}, Ljava/net/HttpURLConnection;->disconnect()V

    .line 414
    .line 415
    .line 416
    sget-object v0, Lcom/dsh/mobile/TaskKeepAliveService$FetchResult$Unsupported;->INSTANCE:Lcom/dsh/mobile/TaskKeepAliveService$FetchResult$Unsupported;

    .line 417
    .line 418
    goto :goto_c

    .line 419
    :catchall_2
    move-exception v0

    .line 420
    move-object v2, v3

    .line 421
    goto :goto_7

    .line 422
    :catch_2
    move-exception v0

    .line 423
    move-object v2, v3

    .line 424
    goto :goto_8

    .line 425
    :catch_3
    move-exception v0

    .line 426
    :goto_9
    :try_start_4
    const-string v2, "DSH-TaskMonitor"

    .line 427
    .line 428
    invoke-virtual {v0}, Ljava/lang/Throwable;->getMessage()Ljava/lang/String;

    .line 429
    .line 430
    .line 431
    move-result-object v0

    .line 432
    new-instance v3, Ljava/lang/StringBuilder;

    .line 433
    .line 434
    invoke-direct {v3}, Ljava/lang/StringBuilder;-><init>()V

    .line 435
    .line 436
    .line 437
    const-string v4, "monitor poll failed: "

    .line 438
    .line 439
    invoke-virtual {v3, v4}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 440
    .line 441
    .line 442
    invoke-virtual {v3, v0}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 443
    .line 444
    .line 445
    invoke-virtual {v3}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    .line 446
    .line 447
    .line 448
    move-result-object v0

    .line 449
    invoke-static {v2, v0}, Landroid/util/Log;->d(Ljava/lang/String;Ljava/lang/String;)I
    :try_end_4
    .catchall {:try_start_4 .. :try_end_4} :catchall_3

    .line 450
    .line 451
    .line 452
    if-eqz v16, :cond_12

    .line 453
    .line 454
    invoke-virtual/range {v16 .. v16}, Ljava/net/HttpURLConnection;->disconnect()V

    .line 455
    .line 456
    .line 457
    :cond_12
    :goto_a
    add-int/lit8 v15, v15, 0x1

    .line 458
    .line 459
    const/4 v14, 0x0

    .line 460
    goto/16 :goto_1

    .line 461
    .line 462
    :catchall_3
    move-exception v0

    .line 463
    :goto_b
    if-eqz v16, :cond_13

    .line 464
    .line 465
    invoke-virtual/range {v16 .. v16}, Ljava/net/HttpURLConnection;->disconnect()V

    .line 466
    .line 467
    .line 468
    :cond_13
    throw v0

    .line 469
    :cond_14
    sget-object v0, Lcom/dsh/mobile/TaskKeepAliveService$FetchResult$Failed;->INSTANCE:Lcom/dsh/mobile/TaskKeepAliveService$FetchResult$Failed;

    .line 470
    .line 471
    :goto_c
    return-object v0
.end method

.method public static synthetic fetchMonitor$default(Lcom/dsh/mobile/TaskKeepAliveService;Lcom/dsh/mobile/TaskKeepAliveService$TargetConfig;Ljava/lang/String;IILjava/lang/String;ILjava/lang/Object;)Lcom/dsh/mobile/TaskKeepAliveService$FetchResult;
    .locals 6

    .line 1
    and-int/lit8 p7, p6, 0x8

    .line 2
    .line 3
    if-eqz p7, :cond_0

    .line 4
    .line 5
    const/4 p4, 0x0

    .line 6
    :cond_0
    move v4, p4

    .line 7
    and-int/lit8 p6, p6, 0x10

    .line 8
    .line 9
    if-eqz p6, :cond_1

    .line 10
    .line 11
    const-string p5, "\u8f6e\u8be2"

    .line 12
    .line 13
    :cond_1
    move-object v0, p0

    .line 14
    move-object v1, p1

    .line 15
    move-object v2, p2

    .line 16
    move v3, p3

    .line 17
    move-object v5, p5

    .line 18
    invoke-direct/range {v0 .. v5}, Lcom/dsh/mobile/TaskKeepAliveService;->fetchMonitor(Lcom/dsh/mobile/TaskKeepAliveService$TargetConfig;Ljava/lang/String;IILjava/lang/String;)Lcom/dsh/mobile/TaskKeepAliveService$FetchResult;

    .line 19
    .line 20
    .line 21
    move-result-object p0

    .line 22
    return-object p0
.end method

.method private final fetchSessions(Lcom/dsh/mobile/TaskKeepAliveService$TargetConfig;I)Lcom/dsh/mobile/TaskKeepAliveService$ListFetch;
    .locals 6

    .line 1
    invoke-virtual {p1}, Lcom/dsh/mobile/TaskKeepAliveService$TargetConfig;->getBaseUrls()Ljava/util/List;

    .line 2
    .line 3
    .line 4
    move-result-object v0

    .line 5
    invoke-interface {v0}, Ljava/util/List;->isEmpty()Z

    .line 6
    .line 7
    .line 8
    move-result v1

    .line 9
    const/4 v2, 0x0

    .line 10
    if-eqz v1, :cond_0

    .line 11
    .line 12
    return-object v2

    .line 13
    :cond_0
    invoke-interface {v0}, Ljava/util/Collection;->size()I

    .line 14
    .line 15
    .line 16
    move-result v1

    .line 17
    const/4 v3, 0x0

    .line 18
    :goto_0
    if-ge v3, v1, :cond_2

    .line 19
    .line 20
    add-int v4, p2, v3

    .line 21
    .line 22
    invoke-interface {v0}, Ljava/util/List;->size()I

    .line 23
    .line 24
    .line 25
    move-result v5

    .line 26
    rem-int/2addr v4, v5

    .line 27
    invoke-interface {v0, v4}, Ljava/util/List;->get(I)Ljava/lang/Object;

    .line 28
    .line 29
    .line 30
    move-result-object v5

    .line 31
    check-cast v5, Ljava/lang/String;

    .line 32
    .line 33
    invoke-direct {p0, v5, p1}, Lcom/dsh/mobile/TaskKeepAliveService;->fetchFrom(Ljava/lang/String;Lcom/dsh/mobile/TaskKeepAliveService$TargetConfig;)Lorg/json/JSONArray;

    .line 34
    .line 35
    .line 36
    move-result-object v5

    .line 37
    if-nez v5, :cond_1

    .line 38
    .line 39
    add-int/lit8 v3, v3, 0x1

    .line 40
    .line 41
    goto :goto_0

    .line 42
    :cond_1
    iget-object p0, p0, Lcom/dsh/mobile/TaskKeepAliveService;->liveContacts:Ljava/util/concurrent/ConcurrentHashMap;

    .line 43
    .line 44
    invoke-virtual {p1}, Lcom/dsh/mobile/TaskKeepAliveService$TargetConfig;->getInstanceId()Ljava/lang/String;

    .line 45
    .line 46
    .line 47
    move-result-object p1

    .line 48
    invoke-static {}, Ljava/lang/System;->currentTimeMillis()J

    .line 49
    .line 50
    .line 51
    move-result-wide v0

    .line 52
    invoke-static {v0, v1}, Ljava/lang/Long;->valueOf(J)Ljava/lang/Long;

    .line 53
    .line 54
    .line 55
    move-result-object p2

    .line 56
    invoke-interface {p0, p1, p2}, Ljava/util/Map;->put(Ljava/lang/Object;Ljava/lang/Object;)Ljava/lang/Object;

    .line 57
    .line 58
    .line 59
    new-instance p0, Lcom/dsh/mobile/TaskKeepAliveService$ListFetch;

    .line 60
    .line 61
    invoke-direct {p0, v4, v5}, Lcom/dsh/mobile/TaskKeepAliveService$ListFetch;-><init>(ILorg/json/JSONArray;)V

    .line 62
    .line 63
    .line 64
    return-object p0

    .line 65
    :cond_2
    return-object v2
.end method

.method private final foregroundResting()Z
    .locals 0

    .line 1
    sget-boolean p0, Lcom/dsh/mobile/TaskKeepAliveService;->foregroundReported:Z

    .line 2
    .line 3
    if-eqz p0, :cond_0

    .line 4
    .line 5
    sget-boolean p0, Lcom/dsh/mobile/TaskKeepAliveService;->foregroundState:Z

    .line 6
    .line 7
    if-eqz p0, :cond_0

    .line 8
    .line 9
    const/4 p0, 0x1

    .line 10
    return p0

    .line 11
    :cond_0
    const/4 p0, 0x0

    .line 12
    return p0
.end method

.method private final forgetPending(Ljava/lang/String;Ljava/lang/String;)V
    .locals 2

    .line 1
    iget-object v0, p0, Lcom/dsh/mobile/TaskKeepAliveService;->handler:Landroid/os/Handler;

    .line 2
    .line 3
    new-instance v1, Lwv2;

    .line 4
    .line 5
    invoke-direct {v1, p1, p2, p0}, Lwv2;-><init>(Ljava/lang/String;Ljava/lang/String;Lcom/dsh/mobile/TaskKeepAliveService;)V

    .line 6
    .line 7
    .line 8
    invoke-virtual {v0, v1}, Landroid/os/Handler;->post(Ljava/lang/Runnable;)Z

    .line 9
    .line 10
    .line 11
    return-void
.end method

.method private static final forgetPending$lambda$0(Ljava/lang/String;Ljava/lang/String;Lcom/dsh/mobile/TaskKeepAliveService;)V
    .locals 22

    .line 1
    move-object/from16 v0, p0

    .line 2
    .line 3
    move-object/from16 v1, p1

    .line 4
    .line 5
    move-object/from16 v2, p2

    .line 6
    .line 7
    const-string v3, ":"

    .line 8
    .line 9
    invoke-static {v0, v3, v1}, Lo50;->p(Ljava/lang/String;Ljava/lang/String;Ljava/lang/String;)Ljava/lang/String;

    .line 10
    .line 11
    .line 12
    move-result-object v3

    .line 13
    iget-object v4, v2, Lcom/dsh/mobile/TaskKeepAliveService;->pendingCards:Ljava/util/Map;

    .line 14
    .line 15
    invoke-interface {v4, v3}, Ljava/util/Map;->containsKey(Ljava/lang/Object;)Z

    .line 16
    .line 17
    .line 18
    move-result v5

    .line 19
    const/4 v6, 0x0

    .line 20
    if-eqz v5, :cond_0

    .line 21
    .line 22
    new-instance v5, Lcom/dsh/mobile/TaskKeepAliveService$PendingCard;

    .line 23
    .line 24
    invoke-direct {v5, v0, v1, v6}, Lcom/dsh/mobile/TaskKeepAliveService$PendingCard;-><init>(Ljava/lang/String;Ljava/lang/String;Ljava/lang/String;)V

    .line 25
    .line 26
    .line 27
    new-instance v0, Li12;

    .line 28
    .line 29
    invoke-direct {v0, v3, v5}, Li12;-><init>(Ljava/lang/Object;Ljava/lang/Object;)V

    .line 30
    .line 31
    .line 32
    invoke-static {v4, v0}, Lfp1;->h(Ljava/util/Map;Li12;)Ljava/util/Map;

    .line 33
    .line 34
    .line 35
    move-result-object v0

    .line 36
    iput-object v0, v2, Lcom/dsh/mobile/TaskKeepAliveService;->pendingCards:Ljava/util/Map;

    .line 37
    .line 38
    :cond_0
    iget-object v0, v2, Lcom/dsh/mobile/TaskKeepAliveService;->states:Ljava/util/Map;

    .line 39
    .line 40
    invoke-interface {v0, v3}, Ljava/util/Map;->get(Ljava/lang/Object;)Ljava/lang/Object;

    .line 41
    .line 42
    .line 43
    move-result-object v0

    .line 44
    move-object v7, v0

    .line 45
    check-cast v7, Lcom/dsh/mobile/TaskKeepAliveService$SessionState;

    .line 46
    .line 47
    if-eqz v7, :cond_a

    .line 48
    .line 49
    invoke-virtual {v7}, Lcom/dsh/mobile/TaskKeepAliveService$SessionState;->getPending()Ljava/lang/String;

    .line 50
    .line 51
    .line 52
    move-result-object v0

    .line 53
    if-eqz v0, :cond_a

    .line 54
    .line 55
    iget-object v0, v2, Lcom/dsh/mobile/TaskKeepAliveService;->states:Ljava/util/Map;

    .line 56
    .line 57
    const/16 v20, 0x3f7

    .line 58
    .line 59
    const/16 v21, 0x0

    .line 60
    .line 61
    const/4 v8, 0x0

    .line 62
    const/4 v9, 0x0

    .line 63
    const/4 v10, 0x0

    .line 64
    const/4 v11, 0x0

    .line 65
    const/4 v12, 0x0

    .line 66
    const/4 v13, 0x0

    .line 67
    const/4 v14, 0x0

    .line 68
    const/4 v15, 0x0

    .line 69
    const-wide/16 v16, 0x0

    .line 70
    .line 71
    const-wide/16 v18, 0x0

    .line 72
    .line 73
    invoke-static/range {v7 .. v21}, Lcom/dsh/mobile/TaskKeepAliveService$SessionState;->copy$default(Lcom/dsh/mobile/TaskKeepAliveService$SessionState;ZZLjava/lang/Long;Ljava/lang/String;Ljava/lang/String;Ljava/lang/String;Ljava/lang/Long;Ljava/lang/String;JJILjava/lang/Object;)Lcom/dsh/mobile/TaskKeepAliveService$SessionState;

    .line 74
    .line 75
    .line 76
    move-result-object v1

    .line 77
    new-instance v4, Li12;

    .line 78
    .line 79
    invoke-direct {v4, v3, v1}, Li12;-><init>(Ljava/lang/Object;Ljava/lang/Object;)V

    .line 80
    .line 81
    .line 82
    invoke-static {v0, v4}, Lfp1;->h(Ljava/util/Map;Li12;)Ljava/util/Map;

    .line 83
    .line 84
    .line 85
    move-result-object v0

    .line 86
    iput-object v0, v2, Lcom/dsh/mobile/TaskKeepAliveService;->states:Ljava/util/Map;

    .line 87
    .line 88
    invoke-direct {v2}, Lcom/dsh/mobile/TaskKeepAliveService;->publishSnapshot()V

    .line 89
    .line 90
    .line 91
    iget-object v0, v2, Lcom/dsh/mobile/TaskKeepAliveService;->states:Ljava/util/Map;

    .line 92
    .line 93
    invoke-interface {v0}, Ljava/util/Map;->values()Ljava/util/Collection;

    .line 94
    .line 95
    .line 96
    move-result-object v0

    .line 97
    const/4 v7, 0x0

    .line 98
    if-eqz v0, :cond_1

    .line 99
    .line 100
    invoke-interface {v0}, Ljava/util/Collection;->isEmpty()Z

    .line 101
    .line 102
    .line 103
    move-result v1

    .line 104
    if-eqz v1, :cond_1

    .line 105
    .line 106
    move v1, v7

    .line 107
    goto :goto_0

    .line 108
    :cond_1
    invoke-interface {v0}, Ljava/lang/Iterable;->iterator()Ljava/util/Iterator;

    .line 109
    .line 110
    .line 111
    move-result-object v0

    .line 112
    move v1, v7

    .line 113
    :cond_2
    invoke-interface {v0}, Ljava/util/Iterator;->hasNext()Z

    .line 114
    .line 115
    .line 116
    move-result v3

    .line 117
    if-eqz v3, :cond_3

    .line 118
    .line 119
    invoke-interface {v0}, Ljava/util/Iterator;->next()Ljava/lang/Object;

    .line 120
    .line 121
    .line 122
    move-result-object v3

    .line 123
    check-cast v3, Lcom/dsh/mobile/TaskKeepAliveService$SessionState;

    .line 124
    .line 125
    invoke-virtual {v3}, Lcom/dsh/mobile/TaskKeepAliveService$SessionState;->getPending()Ljava/lang/String;

    .line 126
    .line 127
    .line 128
    move-result-object v3

    .line 129
    if-eqz v3, :cond_2

    .line 130
    .line 131
    add-int/lit8 v1, v1, 0x1

    .line 132
    .line 133
    if-gez v1, :cond_2

    .line 134
    .line 135
    invoke-static {}, Lq20;->k()V

    .line 136
    .line 137
    .line 138
    throw v6

    .line 139
    :cond_3
    :goto_0
    iget-object v0, v2, Lcom/dsh/mobile/TaskKeepAliveService;->states:Ljava/util/Map;

    .line 140
    .line 141
    invoke-interface {v0}, Ljava/util/Map;->values()Ljava/util/Collection;

    .line 142
    .line 143
    .line 144
    move-result-object v0

    .line 145
    if-eqz v0, :cond_4

    .line 146
    .line 147
    invoke-interface {v0}, Ljava/util/Collection;->isEmpty()Z

    .line 148
    .line 149
    .line 150
    move-result v3

    .line 151
    if-eqz v3, :cond_4

    .line 152
    .line 153
    move v3, v7

    .line 154
    goto :goto_1

    .line 155
    :cond_4
    invoke-interface {v0}, Ljava/lang/Iterable;->iterator()Ljava/util/Iterator;

    .line 156
    .line 157
    .line 158
    move-result-object v0

    .line 159
    move v3, v7

    .line 160
    :cond_5
    invoke-interface {v0}, Ljava/util/Iterator;->hasNext()Z

    .line 161
    .line 162
    .line 163
    move-result v4

    .line 164
    if-eqz v4, :cond_6

    .line 165
    .line 166
    invoke-interface {v0}, Ljava/util/Iterator;->next()Ljava/lang/Object;

    .line 167
    .line 168
    .line 169
    move-result-object v4

    .line 170
    check-cast v4, Lcom/dsh/mobile/TaskKeepAliveService$SessionState;

    .line 171
    .line 172
    invoke-virtual {v4}, Lcom/dsh/mobile/TaskKeepAliveService$SessionState;->getRunning()Z

    .line 173
    .line 174
    .line 175
    move-result v5

    .line 176
    if-eqz v5, :cond_5

    .line 177
    .line 178
    invoke-virtual {v4}, Lcom/dsh/mobile/TaskKeepAliveService$SessionState;->getPending()Ljava/lang/String;

    .line 179
    .line 180
    .line 181
    move-result-object v4

    .line 182
    if-nez v4, :cond_5

    .line 183
    .line 184
    add-int/lit8 v3, v3, 0x1

    .line 185
    .line 186
    if-gez v3, :cond_5

    .line 187
    .line 188
    invoke-static {}, Lq20;->k()V

    .line 189
    .line 190
    .line 191
    throw v6

    .line 192
    :cond_6
    :goto_1
    const/4 v4, 0x4

    .line 193
    const/4 v5, 0x0

    .line 194
    move v2, v1

    .line 195
    move v1, v3

    .line 196
    const/4 v3, 0x0

    .line 197
    move-object/from16 v0, p2

    .line 198
    .line 199
    invoke-static/range {v0 .. v5}, Lcom/dsh/mobile/TaskKeepAliveService;->updateForegroundNotification$default(Lcom/dsh/mobile/TaskKeepAliveService;IIZILjava/lang/Object;)V

    .line 200
    .line 201
    .line 202
    iget-object v1, v0, Lcom/dsh/mobile/TaskKeepAliveService;->states:Ljava/util/Map;

    .line 203
    .line 204
    invoke-interface {v1}, Ljava/util/Map;->values()Ljava/util/Collection;

    .line 205
    .line 206
    .line 207
    move-result-object v1

    .line 208
    if-eqz v1, :cond_7

    .line 209
    .line 210
    invoke-interface {v1}, Ljava/util/Collection;->isEmpty()Z

    .line 211
    .line 212
    .line 213
    move-result v3

    .line 214
    if-nez v3, :cond_9

    .line 215
    .line 216
    :cond_7
    invoke-interface {v1}, Ljava/lang/Iterable;->iterator()Ljava/util/Iterator;

    .line 217
    .line 218
    .line 219
    move-result-object v1

    .line 220
    :cond_8
    invoke-interface {v1}, Ljava/util/Iterator;->hasNext()Z

    .line 221
    .line 222
    .line 223
    move-result v3

    .line 224
    if-eqz v3, :cond_9

    .line 225
    .line 226
    invoke-interface {v1}, Ljava/util/Iterator;->next()Ljava/lang/Object;

    .line 227
    .line 228
    .line 229
    move-result-object v3

    .line 230
    check-cast v3, Lcom/dsh/mobile/TaskKeepAliveService$SessionState;

    .line 231
    .line 232
    invoke-virtual {v3}, Lcom/dsh/mobile/TaskKeepAliveService$SessionState;->getRunning()Z

    .line 233
    .line 234
    .line 235
    move-result v4

    .line 236
    if-eqz v4, :cond_8

    .line 237
    .line 238
    invoke-virtual {v3}, Lcom/dsh/mobile/TaskKeepAliveService$SessionState;->getPending()Ljava/lang/String;

    .line 239
    .line 240
    .line 241
    move-result-object v3

    .line 242
    if-nez v3, :cond_8

    .line 243
    .line 244
    add-int/lit8 v7, v7, 0x1

    .line 245
    .line 246
    if-gez v7, :cond_8

    .line 247
    .line 248
    invoke-static {}, Lq20;->k()V

    .line 249
    .line 250
    .line 251
    throw v6

    .line 252
    :cond_9
    invoke-direct {v0, v7, v2}, Lcom/dsh/mobile/TaskKeepAliveService;->writeWidgetSnapshot(II)V

    .line 253
    .line 254
    .line 255
    :cond_a
    return-void
.end method

.method public static synthetic g(Lcom/dsh/mobile/TaskKeepAliveService$TargetConfig;Lcom/dsh/mobile/TaskKeepAliveService;Ljava/lang/String;[BLjava/lang/String;Ljava/lang/String;)V
    .locals 0

    .line 1
    invoke-static/range {p0 .. p5}, Lcom/dsh/mobile/TaskKeepAliveService;->answerPendingInteraction$lambda$3(Lcom/dsh/mobile/TaskKeepAliveService$TargetConfig;Lcom/dsh/mobile/TaskKeepAliveService;Ljava/lang/String;[BLjava/lang/String;Ljava/lang/String;)V

    .line 2
    .line 3
    .line 4
    return-void
.end method

.method public static synthetic h(Lcom/dsh/mobile/TaskKeepAliveService;Ljava/util/ArrayList;)V
    .locals 0

    .line 1
    invoke-static {p0, p1}, Lcom/dsh/mobile/TaskKeepAliveService;->pumpOutbox$lambda$1$1(Lcom/dsh/mobile/TaskKeepAliveService;Ljava/util/List;)V

    .line 2
    .line 3
    .line 4
    return-void
.end method

.method public static synthetic i(Lcom/dsh/mobile/TaskKeepAliveService;)V
    .locals 0

    .line 1
    invoke-static {p0}, Lcom/dsh/mobile/TaskKeepAliveService;->verifyPromotion$lambda$0(Lcom/dsh/mobile/TaskKeepAliveService;)V

    .line 2
    .line 3
    .line 4
    return-void
.end method

.method private final inFinishedWindow()Z
    .locals 4

    .line 1
    iget-wide v0, p0, Lcom/dsh/mobile/TaskKeepAliveService;->liveFinishedAt:J

    .line 2
    .line 3
    const-wide/16 v2, 0x0

    .line 4
    .line 5
    cmp-long v0, v0, v2

    .line 6
    .line 7
    if-eqz v0, :cond_0

    .line 8
    .line 9
    invoke-static {}, Ljava/lang/System;->currentTimeMillis()J

    .line 10
    .line 11
    .line 12
    move-result-wide v0

    .line 13
    iget-wide v2, p0, Lcom/dsh/mobile/TaskKeepAliveService;->liveFinishedAt:J

    .line 14
    .line 15
    sub-long/2addr v0, v2

    .line 16
    iget-boolean v2, p0, Lcom/dsh/mobile/TaskKeepAliveService;->liveFinishedFailed:Z
    invoke-static {v2}, Lcom/dsh/mobile/QuestionIsland;->finishedWindow(Z)J
    move-result-wide v2

    .line 17
    .line 18
    .line 19
    cmp-long p0, v0, v2

    .line 20
    .line 21
    if-gez p0, :cond_0

    .line 22
    .line 23
    const/4 p0, 0x1

    .line 24
    return p0

    .line 25
    :cond_0
    const/4 p0, 0x0

    .line 26
    return p0
.end method

.method private final installConfig(Ljava/lang/String;Lcom/dsh/mobile/TaskKeepAliveService$ParsedConfig;Ljava/util/List;ILkotlin/jvm/functions/Function1;)V
    .locals 7
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "(",
            "Ljava/lang/String;",
            "Lcom/dsh/mobile/TaskKeepAliveService$ParsedConfig;",
            "Ljava/util/List<",
            "Lcom/dsh/mobile/TaskKeepAliveService$TargetConfig;",
            ">;I",
            "Lkotlin/jvm/functions/Function1;",
            ")V"
        }
    .end annotation

    .line 1
    iget v0, p0, Lcom/dsh/mobile/TaskKeepAliveService;->pendingConfigs:I

    .line 2
    .line 3
    add-int/lit8 v0, v0, -0x1

    .line 4
    .line 5
    const/4 v1, 0x0

    .line 6
    if-gez v0, :cond_0

    .line 7
    .line 8
    move v0, v1

    .line 9
    :cond_0
    iput v0, p0, Lcom/dsh/mobile/TaskKeepAliveService;->pendingConfigs:I

    .line 10
    .line 11
    iget v0, p0, Lcom/dsh/mobile/TaskKeepAliveService;->configStops:I

    .line 12
    .line 13
    if-ne p4, v0, :cond_19

    .line 14
    .line 15
    sget-object p4, Lcom/dsh/mobile/TaskKeepAliveService;->liveInstance:Lcom/dsh/mobile/TaskKeepAliveService;

    .line 16
    .line 17
    if-ne p4, p0, :cond_19

    .line 18
    .line 19
    invoke-virtual {p2}, Lcom/dsh/mobile/TaskKeepAliveService$ParsedConfig;->getOutboxSpecified()Z

    .line 20
    .line 21
    .line 22
    move-result p4

    .line 23
    if-eqz p4, :cond_a

    .line 24
    .line 25
    invoke-virtual {p2}, Lcom/dsh/mobile/TaskKeepAliveService$ParsedConfig;->getOutbox()Ljava/util/List;

    .line 26
    .line 27
    .line 28
    move-result-object p4

    .line 29
    invoke-direct {p0, p4}, Lcom/dsh/mobile/TaskKeepAliveService;->nativeTakenEntries(Ljava/util/List;)Ljava/util/List;

    .line 30
    .line 31
    .line 32
    move-result-object p4

    .line 33
    invoke-interface {p4}, Ljava/util/List;->isEmpty()Z

    .line 34
    .line 35
    .line 36
    move-result v0

    .line 37
    if-eqz v0, :cond_1

    .line 38
    .line 39
    invoke-virtual {p2}, Lcom/dsh/mobile/TaskKeepAliveService$ParsedConfig;->getOutbox()Ljava/util/List;

    .line 40
    .line 41
    .line 42
    move-result-object p4

    .line 43
    goto :goto_0

    .line 44
    :cond_1
    invoke-virtual {p2}, Lcom/dsh/mobile/TaskKeepAliveService$ParsedConfig;->getOutbox()Ljava/util/List;

    .line 45
    .line 46
    .line 47
    move-result-object v0

    .line 48
    invoke-static {v0, p4}, Lp20;->K(Ljava/util/Collection;Ljava/lang/Iterable;)Ljava/util/ArrayList;

    .line 49
    .line 50
    .line 51
    move-result-object p4

    .line 52
    :goto_0
    iput-object p4, p0, Lcom/dsh/mobile/TaskKeepAliveService;->outboxEntries:Ljava/util/List;

    .line 53
    .line 54
    iget-object p4, p0, Lcom/dsh/mobile/TaskKeepAliveService;->outboxUpload:Li12;

    .line 55
    .line 56
    if-eqz p4, :cond_5

    .line 57
    .line 58
    iget-object v0, p4, Li12;->W:Ljava/lang/Object;

    .line 59
    .line 60
    check-cast v0, Ljava/lang/String;

    .line 61
    .line 62
    iget-object p4, p4, Li12;->X:Ljava/lang/Object;

    .line 63
    .line 64
    check-cast p4, Lcom/dsh/mobile/UploadJob;

    .line 65
    .line 66
    iget-object v2, p0, Lcom/dsh/mobile/TaskKeepAliveService;->outboxEntries:Ljava/util/List;

    .line 67
    .line 68
    if-eqz v2, :cond_2

    .line 69
    .line 70
    invoke-interface {v2}, Ljava/util/Collection;->isEmpty()Z

    .line 71
    .line 72
    .line 73
    move-result v3

    .line 74
    if-nez v3, :cond_4

    .line 75
    .line 76
    :cond_2
    invoke-interface {v2}, Ljava/lang/Iterable;->iterator()Ljava/util/Iterator;

    .line 77
    .line 78
    .line 79
    move-result-object v2

    .line 80
    :cond_3
    invoke-interface {v2}, Ljava/util/Iterator;->hasNext()Z

    .line 81
    .line 82
    .line 83
    move-result v3

    .line 84
    if-eqz v3, :cond_4

    .line 85
    .line 86
    invoke-interface {v2}, Ljava/util/Iterator;->next()Ljava/lang/Object;

    .line 87
    .line 88
    .line 89
    move-result-object v3

    .line 90
    check-cast v3, Lcom/dsh/mobile/TaskKeepAliveService$OutboxEntry;

    .line 91
    .line 92
    invoke-virtual {v3}, Lcom/dsh/mobile/TaskKeepAliveService$OutboxEntry;->getId()Ljava/lang/String;

    .line 93
    .line 94
    .line 95
    move-result-object v3

    .line 96
    invoke-static {v3, v0}, Lag1;->b(Ljava/lang/Object;Ljava/lang/Object;)Z

    .line 97
    .line 98
    .line 99
    move-result v3

    .line 100
    if-eqz v3, :cond_3

    .line 101
    .line 102
    goto :goto_1

    .line 103
    :cond_4
    invoke-virtual {p4}, Lcom/dsh/mobile/UploadJob;->cancel()V

    .line 104
    .line 105
    .line 106
    :cond_5
    :goto_1
    iget-object p4, p0, Lcom/dsh/mobile/TaskKeepAliveService;->outboxConnection:Li12;

    .line 107
    .line 108
    if-eqz p4, :cond_9

    .line 109
    .line 110
    iget-object v0, p4, Li12;->W:Ljava/lang/Object;

    .line 111
    .line 112
    check-cast v0, Ljava/lang/String;

    .line 113
    .line 114
    iget-object p4, p4, Li12;->X:Ljava/lang/Object;

    .line 115
    .line 116
    check-cast p4, Ljava/net/HttpURLConnection;

    .line 117
    .line 118
    iget-object v2, p0, Lcom/dsh/mobile/TaskKeepAliveService;->outboxEntries:Ljava/util/List;

    .line 119
    .line 120
    if-eqz v2, :cond_6

    .line 121
    .line 122
    invoke-interface {v2}, Ljava/util/Collection;->isEmpty()Z

    .line 123
    .line 124
    .line 125
    move-result v3

    .line 126
    if-nez v3, :cond_8

    .line 127
    .line 128
    :cond_6
    invoke-interface {v2}, Ljava/lang/Iterable;->iterator()Ljava/util/Iterator;

    .line 129
    .line 130
    .line 131
    move-result-object v2

    .line 132
    :cond_7
    invoke-interface {v2}, Ljava/util/Iterator;->hasNext()Z

    .line 133
    .line 134
    .line 135
    move-result v3

    .line 136
    if-eqz v3, :cond_8

    .line 137
    .line 138
    invoke-interface {v2}, Ljava/util/Iterator;->next()Ljava/lang/Object;

    .line 139
    .line 140
    .line 141
    move-result-object v3

    .line 142
    check-cast v3, Lcom/dsh/mobile/TaskKeepAliveService$OutboxEntry;

    .line 143
    .line 144
    invoke-virtual {v3}, Lcom/dsh/mobile/TaskKeepAliveService$OutboxEntry;->getId()Ljava/lang/String;

    .line 145
    .line 146
    .line 147
    move-result-object v3

    .line 148
    invoke-static {v3, v0}, Lag1;->b(Ljava/lang/Object;Ljava/lang/Object;)Z

    .line 149
    .line 150
    .line 151
    move-result v3

    .line 152
    if-eqz v3, :cond_7

    .line 153
    .line 154
    goto :goto_2

    .line 155
    :cond_8
    invoke-virtual {p4}, Ljava/net/HttpURLConnection;->disconnect()V

    .line 156
    .line 157
    .line 158
    :cond_9
    :goto_2
    invoke-virtual {p2}, Lcom/dsh/mobile/TaskKeepAliveService$ParsedConfig;->getOutbox()Ljava/util/List;

    .line 159
    .line 160
    .line 161
    move-result-object p2

    .line 162
    invoke-interface {p2}, Ljava/util/List;->size()I

    .line 163
    .line 164
    .line 165
    move-result p2

    .line 166
    new-instance p4, Ljava/lang/StringBuilder;

    .line 167
    .line 168
    const-string v0, "\u53d1\u4ef6\u7bb1\u4e0b\u53d1 entries="

    .line 169
    .line 170
    invoke-direct {p4, v0}, Ljava/lang/StringBuilder;-><init>(Ljava/lang/String;)V

    .line 171
    .line 172
    .line 173
    invoke-virtual {p4, p2}, Ljava/lang/StringBuilder;->append(I)Ljava/lang/StringBuilder;

    .line 174
    .line 175
    .line 176
    invoke-virtual {p4}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    .line 177
    .line 178
    .line 179
    move-result-object p2

    .line 180
    invoke-static {p2}, Lcom/dsh/mobile/TaskKeepAliveServiceKt;->access$notifyDebugNote(Ljava/lang/String;)V

    .line 181
    .line 182
    .line 183
    :cond_a
    iget-object p2, p0, Lcom/dsh/mobile/TaskKeepAliveService;->outboxEntries:Ljava/util/List;

    .line 184
    .line 185
    invoke-direct {p0, p1, p2}, Lcom/dsh/mobile/TaskKeepAliveService;->canonicalConfigJson(Ljava/lang/String;Ljava/util/List;)Ljava/lang/String;

    .line 186
    .line 187
    .line 188
    move-result-object p1

    .line 189
    iput-object p1, p0, Lcom/dsh/mobile/TaskKeepAliveService;->configRaw:Ljava/lang/String;

    .line 190
    .line 191
    invoke-interface {p3}, Ljava/util/List;->isEmpty()Z

    .line 192
    .line 193
    .line 194
    move-result p2

    .line 195
    if-eqz p2, :cond_e

    .line 196
    .line 197
    iget-object p1, p0, Lcom/dsh/mobile/TaskKeepAliveService;->outboxEntries:Ljava/util/List;

    .line 198
    .line 199
    new-instance p2, Ljava/util/ArrayList;

    .line 200
    .line 201
    invoke-direct {p2}, Ljava/util/ArrayList;-><init>()V

    .line 202
    .line 203
    .line 204
    invoke-interface {p1}, Ljava/lang/Iterable;->iterator()Ljava/util/Iterator;

    .line 205
    .line 206
    .line 207
    move-result-object p1

    .line 208
    :cond_b
    :goto_3
    invoke-interface {p1}, Ljava/util/Iterator;->hasNext()Z

    .line 209
    .line 210
    .line 211
    move-result p4

    .line 212
    if-eqz p4, :cond_c

    .line 213
    .line 214
    invoke-interface {p1}, Ljava/util/Iterator;->next()Ljava/lang/Object;

    .line 215
    .line 216
    .line 217
    move-result-object p4

    .line 218
    move-object v0, p4

    .line 219
    check-cast v0, Lcom/dsh/mobile/TaskKeepAliveService$OutboxEntry;

    .line 220
    .line 221
    invoke-direct {p0, v0}, Lcom/dsh/mobile/TaskKeepAliveService;->nativeLeaseExpired(Lcom/dsh/mobile/TaskKeepAliveService$OutboxEntry;)Z

    .line 222
    .line 223
    .line 224
    move-result v0

    .line 225
    if-eqz v0, :cond_b

    .line 226
    .line 227
    invoke-virtual {p2, p4}, Ljava/util/ArrayList;->add(Ljava/lang/Object;)Z

    .line 228
    .line 229
    .line 230
    goto :goto_3

    .line 231
    :cond_c
    invoke-virtual {p2}, Ljava/util/ArrayList;->isEmpty()Z

    .line 232
    .line 233
    .line 234
    move-result p1

    .line 235
    if-eqz p1, :cond_d

    .line 236
    .line 237
    sget-object p1, Lcom/dsh/mobile/KeepAliveConfigStore;->INSTANCE:Lcom/dsh/mobile/KeepAliveConfigStore;

    .line 238
    .line 239
    invoke-virtual {p1, p0}, Lcom/dsh/mobile/KeepAliveConfigStore;->clear(Landroid/content/Context;)V

    .line 240
    .line 241
    .line 242
    goto :goto_4

    .line 243
    :cond_d
    sget-object p1, Lcom/dsh/mobile/KeepAliveConfigStore;->INSTANCE:Lcom/dsh/mobile/KeepAliveConfigStore;

    .line 244
    .line 245
    const-string p4, "{\"targets\":[]}"

    .line 246
    .line 247
    invoke-direct {p0, p4, p2}, Lcom/dsh/mobile/TaskKeepAliveService;->canonicalConfigJson(Ljava/lang/String;Ljava/util/List;)Ljava/lang/String;

    .line 248
    .line 249
    .line 250
    move-result-object p2

    .line 251
    invoke-virtual {p1, p0, p2}, Lcom/dsh/mobile/KeepAliveConfigStore;->save(Landroid/content/Context;Ljava/lang/String;)V

    .line 252
    .line 253
    .line 254
    goto :goto_4

    .line 255
    :cond_e
    sget-object p2, Lcom/dsh/mobile/KeepAliveConfigStore;->INSTANCE:Lcom/dsh/mobile/KeepAliveConfigStore;

    .line 256
    .line 257
    invoke-virtual {p2, p0, p1}, Lcom/dsh/mobile/KeepAliveConfigStore;->save(Landroid/content/Context;Ljava/lang/String;)V

    .line 258
    .line 259
    .line 260
    :goto_4
    sget-object p1, Lcom/dsh/mobile/TaskKeepAliveService;->Companion:Lcom/dsh/mobile/TaskKeepAliveService$Companion;

    .line 261
    .line 262
    invoke-static {p1}, Lcom/dsh/mobile/TaskKeepAliveService$Companion;->access$cancelScheduledConfigClear(Lcom/dsh/mobile/TaskKeepAliveService$Companion;)V

    .line 263
    .line 264
    .line 265
    iget-object p1, p0, Lcom/dsh/mobile/TaskKeepAliveService;->states:Ljava/util/Map;

    .line 266
    .line 267
    iput-object p3, p0, Lcom/dsh/mobile/TaskKeepAliveService;->configs:Ljava/util/List;

    .line 268
    .line 269
    invoke-interface {p3}, Ljava/util/List;->size()I

    .line 270
    .line 271
    .line 272
    move-result p2

    .line 273
    new-instance p4, Ljava/lang/StringBuilder;

    .line 274
    .line 275
    const-string v0, "\u914d\u7f6e\u4e0b\u53d1 targets="

    .line 276
    .line 277
    invoke-direct {p4, v0}, Ljava/lang/StringBuilder;-><init>(Ljava/lang/String;)V

    .line 278
    .line 279
    .line 280
    invoke-virtual {p4, p2}, Ljava/lang/StringBuilder;->append(I)Ljava/lang/StringBuilder;

    .line 281
    .line 282
    .line 283
    invoke-virtual {p4}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    .line 284
    .line 285
    .line 286
    move-result-object p2

    .line 287
    invoke-static {p2}, Lcom/dsh/mobile/TaskKeepAliveServiceKt;->access$notifyDebugNote(Ljava/lang/String;)V

    .line 288
    .line 289
    .line 290
    invoke-interface {p3}, Ljava/util/List;->iterator()Ljava/util/Iterator;

    .line 291
    .line 292
    .line 293
    move-result-object p2

    .line 294
    :goto_5
    invoke-interface {p2}, Ljava/util/Iterator;->hasNext()Z

    .line 295
    .line 296
    .line 297
    move-result p4

    .line 298
    if-eqz p4, :cond_f

    .line 299
    .line 300
    invoke-interface {p2}, Ljava/util/Iterator;->next()Ljava/lang/Object;

    .line 301
    .line 302
    .line 303
    move-result-object p4

    .line 304
    check-cast p4, Lcom/dsh/mobile/TaskKeepAliveService$TargetConfig;

    .line 305
    .line 306
    invoke-virtual {p4}, Lcom/dsh/mobile/TaskKeepAliveService$TargetConfig;->getInstanceId()Ljava/lang/String;

    .line 307
    .line 308
    .line 309
    move-result-object v0

    .line 310
    const/16 v2, 0x8

    .line 311
    .line 312
    invoke-static {v2, v0}, Lrq2;->Q(ILjava/lang/String;)Ljava/lang/String;

    .line 313
    .line 314
    .line 315
    move-result-object v0

    .line 316
    invoke-virtual {p4}, Lcom/dsh/mobile/TaskKeepAliveService$TargetConfig;->getScope()Ljava/lang/String;

    .line 317
    .line 318
    .line 319
    move-result-object v3

    .line 320
    invoke-static {v2, v3}, Lrq2;->Q(ILjava/lang/String;)Ljava/lang/String;

    .line 321
    .line 322
    .line 323
    move-result-object v2

    .line 324
    invoke-virtual {p4}, Lcom/dsh/mobile/TaskKeepAliveService$TargetConfig;->getKeyId()Ljava/lang/String;

    .line 325
    .line 326
    .line 327
    move-result-object v3

    .line 328
    invoke-static {v3}, Lrq2;->x(Ljava/lang/CharSequence;)Z

    .line 329
    .line 330
    .line 331
    move-result v3

    .line 332
    xor-int/lit8 v3, v3, 0x1

    .line 333
    .line 334
    invoke-virtual {p4}, Lcom/dsh/mobile/TaskKeepAliveService$TargetConfig;->getBaseUrls()Ljava/util/List;

    .line 335
    .line 336
    .line 337
    move-result-object p4

    .line 338
    invoke-interface {p4}, Ljava/util/List;->size()I

    .line 339
    .line 340
    .line 341
    move-result p4

    .line 342
    const-string v4, " \u8303\u56f4="

    .line 343
    .line 344
    const-string v5, " \u52a0\u5bc6="

    .line 345
    .line 346
    const-string v6, "\u76ee\u6807 \u5b9e\u4f8b="

    .line 347
    .line 348
    invoke-static {v6, v0, v4, v2, v5}, Lo50;->s(Ljava/lang/String;Ljava/lang/String;Ljava/lang/String;Ljava/lang/String;Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 349
    .line 350
    .line 351
    move-result-object v0

    .line 352
    invoke-virtual {v0, v3}, Ljava/lang/StringBuilder;->append(Z)Ljava/lang/StringBuilder;

    .line 353
    .line 354
    .line 355
    const-string v2, " \u5730\u5740="

    .line 356
    .line 357
    invoke-virtual {v0, v2}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 358
    .line 359
    .line 360
    invoke-virtual {v0, p4}, Ljava/lang/StringBuilder;->append(I)Ljava/lang/StringBuilder;

    .line 361
    .line 362
    .line 363
    invoke-virtual {v0}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    .line 364
    .line 365
    .line 366
    move-result-object p4

    .line 367
    invoke-static {p4}, Lcom/dsh/mobile/TaskKeepAliveServiceKt;->access$notifyDebugNote(Ljava/lang/String;)V

    .line 368
    .line 369
    .line 370
    goto :goto_5

    .line 371
    :cond_f
    new-instance p2, Ljava/util/LinkedHashMap;

    .line 372
    .line 373
    invoke-direct {p2}, Ljava/util/LinkedHashMap;-><init>()V

    .line 374
    .line 375
    .line 376
    invoke-interface {p1}, Ljava/util/Map;->entrySet()Ljava/util/Set;

    .line 377
    .line 378
    .line 379
    move-result-object p1

    .line 380
    invoke-interface {p1}, Ljava/util/Set;->iterator()Ljava/util/Iterator;

    .line 381
    .line 382
    .line 383
    move-result-object p1

    .line 384
    :cond_10
    :goto_6
    invoke-interface {p1}, Ljava/util/Iterator;->hasNext()Z

    .line 385
    .line 386
    .line 387
    move-result p4

    .line 388
    if-eqz p4, :cond_12

    .line 389
    .line 390
    invoke-interface {p1}, Ljava/util/Iterator;->next()Ljava/lang/Object;

    .line 391
    .line 392
    .line 393
    move-result-object p4

    .line 394
    check-cast p4, Ljava/util/Map$Entry;

    .line 395
    .line 396
    invoke-interface {p4}, Ljava/util/Map$Entry;->getKey()Ljava/lang/Object;

    .line 397
    .line 398
    .line 399
    move-result-object v0

    .line 400
    check-cast v0, Ljava/lang/String;

    .line 401
    .line 402
    invoke-interface {p3}, Ljava/util/Collection;->isEmpty()Z

    .line 403
    .line 404
    .line 405
    move-result v2

    .line 406
    if-nez v2, :cond_10

    .line 407
    .line 408
    invoke-interface {p3}, Ljava/lang/Iterable;->iterator()Ljava/util/Iterator;

    .line 409
    .line 410
    .line 411
    move-result-object v2

    .line 412
    :cond_11
    invoke-interface {v2}, Ljava/util/Iterator;->hasNext()Z

    .line 413
    .line 414
    .line 415
    move-result v3

    .line 416
    if-eqz v3, :cond_10

    .line 417
    .line 418
    invoke-interface {v2}, Ljava/util/Iterator;->next()Ljava/lang/Object;

    .line 419
    .line 420
    .line 421
    move-result-object v3

    .line 422
    check-cast v3, Lcom/dsh/mobile/TaskKeepAliveService$TargetConfig;

    .line 423
    .line 424
    invoke-virtual {v3, v0}, Lcom/dsh/mobile/TaskKeepAliveService$TargetConfig;->owns(Ljava/lang/String;)Z

    .line 425
    .line 426
    .line 427
    move-result v3

    .line 428
    if-eqz v3, :cond_11

    .line 429
    .line 430
    invoke-interface {p4}, Ljava/util/Map$Entry;->getKey()Ljava/lang/Object;

    .line 431
    .line 432
    .line 433
    move-result-object v0

    .line 434
    invoke-interface {p4}, Ljava/util/Map$Entry;->getValue()Ljava/lang/Object;

    .line 435
    .line 436
    .line 437
    move-result-object p4

    .line 438
    invoke-virtual {p2, v0, p4}, Ljava/util/AbstractMap;->put(Ljava/lang/Object;Ljava/lang/Object;)Ljava/lang/Object;

    .line 439
    .line 440
    .line 441
    goto :goto_6

    .line 442
    :cond_12
    iput-object p2, p0, Lcom/dsh/mobile/TaskKeepAliveService;->states:Ljava/util/Map;

    .line 443
    .line 444
    iget-object p1, p0, Lcom/dsh/mobile/TaskKeepAliveService;->revisions:Ljava/util/Map;

    .line 445
    .line 446
    new-instance p2, Ljava/util/LinkedHashMap;

    .line 447
    .line 448
    invoke-direct {p2}, Ljava/util/LinkedHashMap;-><init>()V

    .line 449
    .line 450
    .line 451
    invoke-interface {p1}, Ljava/util/Map;->entrySet()Ljava/util/Set;

    .line 452
    .line 453
    .line 454
    move-result-object p1

    .line 455
    invoke-interface {p1}, Ljava/util/Set;->iterator()Ljava/util/Iterator;

    .line 456
    .line 457
    .line 458
    move-result-object p1

    .line 459
    :cond_13
    :goto_7
    invoke-interface {p1}, Ljava/util/Iterator;->hasNext()Z

    .line 460
    .line 461
    .line 462
    move-result p4

    .line 463
    if-eqz p4, :cond_15

    .line 464
    .line 465
    invoke-interface {p1}, Ljava/util/Iterator;->next()Ljava/lang/Object;

    .line 466
    .line 467
    .line 468
    move-result-object p4

    .line 469
    check-cast p4, Ljava/util/Map$Entry;

    .line 470
    .line 471
    invoke-interface {p4}, Ljava/util/Map$Entry;->getKey()Ljava/lang/Object;

    .line 472
    .line 473
    .line 474
    move-result-object v0

    .line 475
    check-cast v0, Ljava/lang/String;

    .line 476
    .line 477
    invoke-interface {p3}, Ljava/util/Collection;->isEmpty()Z

    .line 478
    .line 479
    .line 480
    move-result v2

    .line 481
    if-nez v2, :cond_13

    .line 482
    .line 483
    invoke-interface {p3}, Ljava/lang/Iterable;->iterator()Ljava/util/Iterator;

    .line 484
    .line 485
    .line 486
    move-result-object v2

    .line 487
    :cond_14
    invoke-interface {v2}, Ljava/util/Iterator;->hasNext()Z

    .line 488
    .line 489
    .line 490
    move-result v3

    .line 491
    if-eqz v3, :cond_13

    .line 492
    .line 493
    invoke-interface {v2}, Ljava/util/Iterator;->next()Ljava/lang/Object;

    .line 494
    .line 495
    .line 496
    move-result-object v3

    .line 497
    check-cast v3, Lcom/dsh/mobile/TaskKeepAliveService$TargetConfig;

    .line 498
    .line 499
    invoke-virtual {v3}, Lcom/dsh/mobile/TaskKeepAliveService$TargetConfig;->getInstanceId()Ljava/lang/String;

    .line 500
    .line 501
    .line 502
    move-result-object v3

    .line 503
    invoke-static {v3, v0}, Lag1;->b(Ljava/lang/Object;Ljava/lang/Object;)Z

    .line 504
    .line 505
    .line 506
    move-result v3

    .line 507
    if-eqz v3, :cond_14

    .line 508
    .line 509
    invoke-interface {p4}, Ljava/util/Map$Entry;->getKey()Ljava/lang/Object;

    .line 510
    .line 511
    .line 512
    move-result-object v0

    .line 513
    invoke-interface {p4}, Ljava/util/Map$Entry;->getValue()Ljava/lang/Object;

    .line 514
    .line 515
    .line 516
    move-result-object p4

    .line 517
    invoke-virtual {p2, v0, p4}, Ljava/util/AbstractMap;->put(Ljava/lang/Object;Ljava/lang/Object;)Ljava/lang/Object;

    .line 518
    .line 519
    .line 520
    goto :goto_7

    .line 521
    :cond_15
    iput-object p2, p0, Lcom/dsh/mobile/TaskKeepAliveService;->revisions:Ljava/util/Map;

    .line 522
    .line 523
    sget-object p1, Lyk0;->W:Lyk0;

    .line 524
    .line 525
    iput-object p1, p0, Lcom/dsh/mobile/TaskKeepAliveService;->legacyInstances:Ljava/util/Set;

    .line 526
    .line 527
    iget-object p1, p0, Lcom/dsh/mobile/TaskKeepAliveService;->failCounts:Ljava/util/Map;

    .line 528
    .line 529
    invoke-interface {p1}, Ljava/util/Map;->clear()V

    .line 530
    .line 531
    .line 532
    iget-object p1, p0, Lcom/dsh/mobile/TaskKeepAliveService;->pausedUntil:Ljava/util/Map;

    .line 533
    .line 534
    invoke-interface {p1}, Ljava/util/Map;->clear()V

    .line 535
    .line 536
    .line 537
    iget-object p1, p0, Lcom/dsh/mobile/TaskKeepAliveService;->liveUnsupported:Ljava/util/Set;

    .line 538
    .line 539
    invoke-interface {p1}, Ljava/util/Set;->clear()V

    .line 540
    .line 541
    .line 542
    iget-object p1, p0, Lcom/dsh/mobile/TaskKeepAliveService;->liveRevs:Ljava/util/concurrent/ConcurrentHashMap;

    .line 543
    .line 544
    invoke-virtual {p1}, Ljava/util/concurrent/ConcurrentHashMap;->clear()V

    .line 545
    .line 546
    .line 547
    iput-boolean v1, p0, Lcom/dsh/mobile/TaskKeepAliveService;->pollAgainWhenDone:Z

    .line 548
    .line 549
    iget-wide p1, p0, Lcom/dsh/mobile/TaskKeepAliveService;->generation:J

    .line 550
    .line 551
    const-wide/16 p3, 0x1

    .line 552
    .line 553
    add-long/2addr p1, p3

    .line 554
    iput-wide p1, p0, Lcom/dsh/mobile/TaskKeepAliveService;->generation:J

    .line 555
    .line 556
    invoke-direct {p0}, Lcom/dsh/mobile/TaskKeepAliveService;->publishSnapshot()V

    .line 557
    .line 558
    .line 559
    iget-object p1, p0, Lcom/dsh/mobile/TaskKeepAliveService;->configs:Ljava/util/List;

    .line 560
    .line 561
    invoke-interface {p1}, Ljava/util/List;->isEmpty()Z

    .line 562
    .line 563
    .line 564
    move-result p1

    .line 565
    if-eqz p1, :cond_17

    .line 566
    .line 567
    iget p1, p0, Lcom/dsh/mobile/TaskKeepAliveService;->pendingConfigs:I

    .line 568
    .line 569
    if-lez p1, :cond_16

    .line 570
    .line 571
    if-eqz p5, :cond_1a

    .line 572
    .line 573
    sget-object p0, Ljava/lang/Boolean;->FALSE:Ljava/lang/Boolean;

    .line 574
    .line 575
    invoke-interface {p5, p0}, Lkotlin/jvm/functions/Function1;->invoke(Ljava/lang/Object;)Ljava/lang/Object;

    .line 576
    .line 577
    .line 578
    return-void

    .line 579
    :cond_16
    invoke-direct {p0}, Lcom/dsh/mobile/TaskKeepAliveService;->stopMonitor()V

    .line 580
    .line 581
    .line 582
    if-eqz p5, :cond_1a

    .line 583
    .line 584
    sget-object p0, Ljava/lang/Boolean;->FALSE:Ljava/lang/Boolean;

    .line 585
    .line 586
    invoke-interface {p5, p0}, Lkotlin/jvm/functions/Function1;->invoke(Ljava/lang/Object;)Ljava/lang/Object;

    .line 587
    .line 588
    .line 589
    return-void

    .line 590
    :cond_17
    sget-object p1, Lcom/dsh/mobile/KeepAliveConfigStore;->INSTANCE:Lcom/dsh/mobile/KeepAliveConfigStore;

    .line 591
    .line 592
    invoke-virtual {p1, p0}, Lcom/dsh/mobile/KeepAliveConfigStore;->clearQuotaStopped(Landroid/content/Context;)V

    .line 593
    .line 594
    .line 595
    invoke-direct {p0}, Lcom/dsh/mobile/TaskKeepAliveService;->beginMonitoring()V

    .line 596
    .line 597
    .line 598
    iget-object p1, p0, Lcom/dsh/mobile/TaskKeepAliveService;->outboxEntries:Ljava/util/List;

    .line 599
    .line 600
    invoke-interface {p1}, Ljava/util/Collection;->isEmpty()Z

    .line 601
    .line 602
    .line 603
    move-result p1

    .line 604
    if-nez p1, :cond_18

    .line 605
    .line 606
    iget-object p1, p0, Lcom/dsh/mobile/TaskKeepAliveService;->handler:Landroid/os/Handler;

    .line 607
    .line 608
    new-instance p2, Lsv2;

    .line 609
    .line 610
    const/4 p3, 0x7

    .line 611
    invoke-direct {p2, p0, p3}, Lsv2;-><init>(Lcom/dsh/mobile/TaskKeepAliveService;B)V

    .line 612
    .line 613
    .line 614
    invoke-virtual {p1, p2}, Landroid/os/Handler;->post(Ljava/lang/Runnable;)Z

    .line 615
    .line 616
    .line 617
    :cond_18
    if-eqz p5, :cond_1a

    .line 618
    .line 619
    sget-object p0, Ljava/lang/Boolean;->TRUE:Ljava/lang/Boolean;

    .line 620
    .line 621
    invoke-interface {p5, p0}, Lkotlin/jvm/functions/Function1;->invoke(Ljava/lang/Object;)Ljava/lang/Object;

    .line 622
    .line 623
    .line 624
    return-void

    .line 625
    :cond_19
    if-eqz p5, :cond_1a

    .line 626
    .line 627
    sget-object p0, Ljava/lang/Boolean;->FALSE:Ljava/lang/Boolean;

    .line 628
    .line 629
    invoke-interface {p5, p0}, Lkotlin/jvm/functions/Function1;->invoke(Ljava/lang/Object;)Ljava/lang/Object;

    .line 630
    .line 631
    .line 632
    :cond_1a
    return-void
.end method

.method private static final installConfig$lambda$5(Lcom/dsh/mobile/TaskKeepAliveService;)V
    .locals 0

    .line 1
    invoke-direct {p0}, Lcom/dsh/mobile/TaskKeepAliveService;->pumpOutbox()V

    .line 2
    .line 3
    .line 4
    return-void
.end method

.method private final intervalFor(Z)J
    .locals 0

    .line 1
    invoke-direct {p0}, Lcom/dsh/mobile/TaskKeepAliveService;->foregroundResting()Z

    .line 2
    .line 3
    .line 4
    move-result p0

    .line 5
    if-eqz p0, :cond_0

    .line 6
    .line 7
    invoke-static {}, Lcom/dsh/mobile/QuestionIsland;->foregroundInterval()J
    move-result-wide p0

    .line 8
    .line 9
    .line 10
    return-wide p0

    .line 11
    :cond_0
    if-eqz p1, :cond_1

    .line 12
    .line 13
    const-wide/16 p0, 0x3a98

    .line 14
    .line 15
    return-wide p0

    .line 16
    :cond_1
    const-wide/32 p0, 0xea60

    .line 17
    .line 18
    .line 19
    return-wide p0
.end method

.method public static synthetic j(Lcom/dsh/mobile/TaskKeepAliveService;Ljava/lang/String;Lcom/dsh/mobile/TaskKeepAliveService$ParsedConfig;Ljava/util/List;ILkotlin/jvm/functions/Function1;)V
    .locals 0

    .line 1
    invoke-static/range {p0 .. p5}, Lcom/dsh/mobile/TaskKeepAliveService;->setConfig$lambda$0$0(Lcom/dsh/mobile/TaskKeepAliveService;Ljava/lang/String;Lcom/dsh/mobile/TaskKeepAliveService$ParsedConfig;Ljava/util/List;ILkotlin/jvm/functions/Function1;)V

    .line 2
    .line 3
    .line 4
    return-void
.end method

.method public static synthetic k(Lcom/dsh/mobile/TaskKeepAliveService;)V
    .locals 0

    .line 1
    invoke-static {p0}, Lcom/dsh/mobile/TaskKeepAliveService;->repostForegroundNotification$lambda$0(Lcom/dsh/mobile/TaskKeepAliveService;)V

    .line 2
    .line 3
    .line 4
    return-void
.end method

.method public static synthetic l(Lcom/dsh/mobile/TaskKeepAliveService;Ljava/lang/String;)V
    .locals 0

    .line 1
    invoke-static {p0, p1}, Lcom/dsh/mobile/TaskKeepAliveService;->retryOutboxEntry$lambda$0(Lcom/dsh/mobile/TaskKeepAliveService;Ljava/lang/String;)V

    .line 2
    .line 3
    .line 4
    return-void
.end method

.method private final liveLoop(Ljava/lang/String;)V
    .locals 13

    .line 1
    const/16 v0, 0x8

    .line 2
    .line 3
    invoke-static {v0, p1}, Lrq2;->Q(ILjava/lang/String;)Ljava/lang/String;

    .line 4
    .line 5
    .line 6
    move-result-object v1

    .line 7
    const-string v2, "\u957f\u8fde \u6302\u4e0a \u5b9e\u4f8b="

    .line 8
    .line 9
    invoke-virtual {v2, v1}, Ljava/lang/String;->concat(Ljava/lang/String;)Ljava/lang/String;

    .line 10
    .line 11
    .line 12
    move-result-object v1

    .line 13
    invoke-static {v1}, Lcom/dsh/mobile/TaskKeepAliveServiceKt;->access$notifyDebugNote(Ljava/lang/String;)V

    .line 14
    .line 15
    .line 16
    const/4 v1, 0x0

    .line 17
    move v2, v1

    .line 18
    move v3, v2

    .line 19
    :goto_0
    invoke-direct {p0}, Lcom/dsh/mobile/TaskKeepAliveService;->liveWanted()Z

    .line 20
    .line 21
    .line 22
    move-result v4

    .line 23
    if-eqz v4, :cond_c

    .line 24
    .line 25
    iget-object v4, p0, Lcom/dsh/mobile/TaskKeepAliveService;->pollSnapshot:Lcom/dsh/mobile/TaskKeepAliveService$PollSnapshot;

    .line 26
    .line 27
    invoke-virtual {v4}, Lcom/dsh/mobile/TaskKeepAliveService$PollSnapshot;->getConfigs()Ljava/util/List;

    .line 28
    .line 29
    .line 30
    move-result-object v4

    .line 31
    invoke-interface {v4}, Ljava/lang/Iterable;->iterator()Ljava/util/Iterator;

    .line 32
    .line 33
    .line 34
    move-result-object v4

    .line 35
    :cond_0
    invoke-interface {v4}, Ljava/util/Iterator;->hasNext()Z

    .line 36
    .line 37
    .line 38
    move-result v5

    .line 39
    const/4 v6, 0x0

    .line 40
    if-eqz v5, :cond_1

    .line 41
    .line 42
    invoke-interface {v4}, Ljava/util/Iterator;->next()Ljava/lang/Object;

    .line 43
    .line 44
    .line 45
    move-result-object v5

    .line 46
    move-object v7, v5

    .line 47
    check-cast v7, Lcom/dsh/mobile/TaskKeepAliveService$TargetConfig;

    .line 48
    .line 49
    invoke-virtual {v7}, Lcom/dsh/mobile/TaskKeepAliveService$TargetConfig;->getInstanceId()Ljava/lang/String;

    .line 50
    .line 51
    .line 52
    move-result-object v7

    .line 53
    invoke-static {v7, p1}, Lag1;->b(Ljava/lang/Object;Ljava/lang/Object;)Z

    .line 54
    .line 55
    .line 56
    move-result v7

    .line 57
    if-eqz v7, :cond_0

    .line 58
    .line 59
    goto :goto_1

    .line 60
    :cond_1
    move-object v5, v6

    .line 61
    :goto_1
    move-object v8, v5

    .line 62
    check-cast v8, Lcom/dsh/mobile/TaskKeepAliveService$TargetConfig;

    .line 63
    .line 64
    if-eqz v8, :cond_c

    .line 65
    .line 66
    iget-object v4, p0, Lcom/dsh/mobile/TaskKeepAliveService;->pollSnapshot:Lcom/dsh/mobile/TaskKeepAliveService$PollSnapshot;

    .line 67
    .line 68
    invoke-virtual {v4}, Lcom/dsh/mobile/TaskKeepAliveService$PollSnapshot;->getActiveBaseIndex()Ljava/util/Map;

    .line 69
    .line 70
    .line 71
    move-result-object v4

    .line 72
    invoke-interface {v4, p1}, Ljava/util/Map;->get(Ljava/lang/Object;)Ljava/lang/Object;

    .line 73
    .line 74
    .line 75
    move-result-object v4

    .line 76
    check-cast v4, Ljava/lang/Integer;

    .line 77
    .line 78
    if-eqz v4, :cond_2

    .line 79
    .line 80
    invoke-virtual {v4}, Ljava/lang/Integer;->intValue()I

    .line 81
    .line 82
    .line 83
    move-result v4

    .line 84
    move v10, v4

    .line 85
    goto :goto_2

    .line 86
    :cond_2
    move v10, v1

    .line 87
    :goto_2
    invoke-static {}, Landroid/os/SystemClock;->elapsedRealtime()J

    .line 88
    .line 89
    .line 90
    move-result-wide v4

    .line 91
    iget-object v7, p0, Lcom/dsh/mobile/TaskKeepAliveService;->liveRevs:Ljava/util/concurrent/ConcurrentHashMap;

    .line 92
    .line 93
    invoke-virtual {v7, p1}, Ljava/util/concurrent/ConcurrentHashMap;->get(Ljava/lang/Object;)Ljava/lang/Object;

    .line 94
    .line 95
    .line 96
    move-result-object v7

    .line 97
    move-object v9, v7

    .line 98
    check-cast v9, Ljava/lang/String;

    .line 99
    .line 100
    const/16 v11, 0x14

    .line 101
    .line 102
    const/4 v12, 0x0

    .line 103
    move-object v7, p0

    .line 104
    invoke-direct/range {v7 .. v12}, Lcom/dsh/mobile/TaskKeepAliveService;->fetchMonitor(Lcom/dsh/mobile/TaskKeepAliveService$TargetConfig;Ljava/lang/String;IILjava/lang/String;)Lcom/dsh/mobile/TaskKeepAliveService$FetchResult;

    .line 105
    .line 106
    .line 107
    move-result-object p0

    .line 108
    instance-of v8, p0, Lcom/dsh/mobile/TaskKeepAliveService$FetchResult$Items;

    .line 109
    .line 110
    if-eqz v8, :cond_5

    .line 111
    .line 112
    iget-object v2, v7, Lcom/dsh/mobile/TaskKeepAliveService;->liveRevs:Ljava/util/concurrent/ConcurrentHashMap;

    .line 113
    .line 114
    check-cast p0, Lcom/dsh/mobile/TaskKeepAliveService$FetchResult$Items;

    .line 115
    .line 116
    invoke-virtual {p0}, Lcom/dsh/mobile/TaskKeepAliveService$FetchResult$Items;->getRevision()Ljava/lang/String;

    .line 117
    .line 118
    .line 119
    move-result-object p0

    .line 120
    if-nez p0, :cond_3

    .line 121
    .line 122
    const-string p0, ""

    .line 123
    .line 124
    :cond_3
    invoke-interface {v2, p1, p0}, Ljava/util/Map;->put(Ljava/lang/Object;Ljava/lang/Object;)Ljava/lang/Object;

    .line 125
    .line 126
    .line 127
    invoke-static {v0, p1}, Lrq2;->Q(ILjava/lang/String;)Ljava/lang/String;

    .line 128
    .line 129
    .line 130
    move-result-object p0

    .line 131
    invoke-static {}, Landroid/os/SystemClock;->elapsedRealtime()J

    .line 132
    .line 133
    .line 134
    move-result-wide v2

    .line 135
    sub-long/2addr v2, v4

    .line 136
    new-instance v4, Ljava/lang/StringBuilder;

    .line 137
    .line 138
    const-string v5, "\u957f\u8fde \u6709\u65b0\u72b6\u6001 \u5b9e\u4f8b="

    .line 139
    .line 140
    invoke-direct {v4, v5}, Ljava/lang/StringBuilder;-><init>(Ljava/lang/String;)V

    .line 141
    .line 142
    .line 143
    invoke-virtual {v4, p0}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 144
    .line 145
    .line 146
    const-string p0, " \u7528\u65f6="

    .line 147
    .line 148
    invoke-virtual {v4, p0}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 149
    .line 150
    .line 151
    invoke-virtual {v4, v2, v3}, Ljava/lang/StringBuilder;->append(J)Ljava/lang/StringBuilder;

    .line 152
    .line 153
    .line 154
    const-string p0, "ms"

    .line 155
    .line 156
    invoke-virtual {v4, p0}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 157
    .line 158
    .line 159
    invoke-virtual {v4}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    .line 160
    .line 161
    .line 162
    move-result-object p0

    .line 163
    invoke-static {p0}, Lcom/dsh/mobile/TaskKeepAliveServiceKt;->access$notifyDebugNote(Ljava/lang/String;)V

    .line 164
    .line 165
    .line 166
    iget-object p0, v7, Lcom/dsh/mobile/TaskKeepAliveService;->handler:Landroid/os/Handler;

    .line 167
    .line 168
    new-instance v2, Lsv2;

    .line 169
    .line 170
    const/4 v3, 0x2

    .line 171
    invoke-direct {v2, v7, v3}, Lsv2;-><init>(Lcom/dsh/mobile/TaskKeepAliveService;B)V

    .line 172
    .line 173
    .line 174
    invoke-virtual {p0, v2}, Landroid/os/Handler;->post(Ljava/lang/Runnable;)Z

    .line 175
    .line 176
    .line 177
    :cond_4
    move v2, v1

    .line 178
    move v3, v2

    .line 179
    :goto_3
    move-object p0, v7

    .line 180
    goto/16 :goto_0

    .line 181
    .line 182
    :cond_5
    instance-of v8, p0, Lcom/dsh/mobile/TaskKeepAliveService$FetchResult$Unchanged;

    .line 183
    .line 184
    if-eqz v8, :cond_8

    .line 185
    .line 186
    check-cast p0, Lcom/dsh/mobile/TaskKeepAliveService$FetchResult$Unchanged;

    .line 187
    .line 188
    invoke-virtual {p0}, Lcom/dsh/mobile/TaskKeepAliveService$FetchResult$Unchanged;->getRevision()Ljava/lang/String;

    .line 189
    .line 190
    .line 191
    move-result-object v3

    .line 192
    invoke-static {v3}, Lrq2;->x(Ljava/lang/CharSequence;)Z

    .line 193
    .line 194
    .line 195
    move-result v3

    .line 196
    if-nez v3, :cond_6

    .line 197
    .line 198
    iget-object v3, v7, Lcom/dsh/mobile/TaskKeepAliveService;->liveRevs:Ljava/util/concurrent/ConcurrentHashMap;

    .line 199
    .line 200
    invoke-virtual {p0}, Lcom/dsh/mobile/TaskKeepAliveService$FetchResult$Unchanged;->getRevision()Ljava/lang/String;

    .line 201
    .line 202
    .line 203
    move-result-object p0

    .line 204
    invoke-interface {v3, p1, p0}, Ljava/util/Map;->put(Ljava/lang/Object;Ljava/lang/Object;)Ljava/lang/Object;

    .line 205
    .line 206
    .line 207
    :cond_6
    invoke-static {}, Landroid/os/SystemClock;->elapsedRealtime()J

    .line 208
    .line 209
    .line 210
    move-result-wide v8

    .line 211
    sub-long/2addr v8, v4

    .line 212
    const-wide/16 v3, 0x5dc

    .line 213
    .line 214
    cmp-long p0, v8, v3

    .line 215
    .line 216
    if-gez p0, :cond_4

    .line 217
    .line 218
    add-int/lit8 v2, v2, 0x1

    .line 219
    .line 220
    const/4 p0, 0x3

    .line 221
    if-lt v2, p0, :cond_7

    .line 222
    .line 223
    iget-object p0, v7, Lcom/dsh/mobile/TaskKeepAliveService;->liveUnsupported:Ljava/util/Set;

    .line 224
    .line 225
    invoke-interface {p0, p1}, Ljava/util/Set;->add(Ljava/lang/Object;)Z

    .line 226
    .line 227
    .line 228
    invoke-static {v0, p1}, Lrq2;->Q(ILjava/lang/String;)Ljava/lang/String;

    .line 229
    .line 230
    .line 231
    move-result-object p0

    .line 232
    new-instance p1, Ljava/lang/StringBuilder;

    .line 233
    .line 234
    const-string v0, "\u957f\u8fde \u5bbf\u4e3b\u6ca1\u6302\u4f4f \u5b9e\u4f8b="

    .line 235
    .line 236
    invoke-direct {p1, v0}, Ljava/lang/StringBuilder;-><init>(Ljava/lang/String;)V

    .line 237
    .line 238
    .line 239
    invoke-virtual {p1, p0}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 240
    .line 241
    .line 242
    const-string p0, " \u9000\u56de\u5b9a\u65f6\u8f6e\u8be2"

    .line 243
    .line 244
    invoke-virtual {p1, p0}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 245
    .line 246
    .line 247
    invoke-virtual {p1}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    .line 248
    .line 249
    .line 250
    move-result-object p0

    .line 251
    invoke-static {p0}, Lcom/dsh/mobile/TaskKeepAliveServiceKt;->access$notifyDebugNote(Ljava/lang/String;)V

    .line 252
    .line 253
    .line 254
    return-void

    .line 255
    :cond_7
    const-wide/16 v3, 0x3e8

    .line 256
    .line 257
    invoke-static {v3, v4}, Ljava/lang/Thread;->sleep(J)V

    .line 258
    .line 259
    .line 260
    :goto_4
    move v3, v1

    .line 261
    goto :goto_3

    .line 262
    :cond_8
    sget-object v4, Lcom/dsh/mobile/TaskKeepAliveService$FetchResult$Unsupported;->INSTANCE:Lcom/dsh/mobile/TaskKeepAliveService$FetchResult$Unsupported;

    .line 263
    .line 264
    invoke-static {p0, v4}, Lag1;->b(Ljava/lang/Object;Ljava/lang/Object;)Z

    .line 265
    .line 266
    .line 267
    move-result v4

    .line 268
    if-eqz v4, :cond_9

    .line 269
    .line 270
    iget-object p0, v7, Lcom/dsh/mobile/TaskKeepAliveService;->liveUnsupported:Ljava/util/Set;

    .line 271
    .line 272
    invoke-interface {p0, p1}, Ljava/util/Set;->add(Ljava/lang/Object;)Z

    .line 273
    .line 274
    .line 275
    invoke-static {v0, p1}, Lrq2;->Q(ILjava/lang/String;)Ljava/lang/String;

    .line 276
    .line 277
    .line 278
    move-result-object p0

    .line 279
    const-string p1, "\u957f\u8fde \u5bbf\u4e3b\u6ca1\u6709\u76d1\u63a7\u89c6\u56fe \u5b9e\u4f8b="

    .line 280
    .line 281
    invoke-virtual {p1, p0}, Ljava/lang/String;->concat(Ljava/lang/String;)Ljava/lang/String;

    .line 282
    .line 283
    .line 284
    move-result-object p0

    .line 285
    invoke-static {p0}, Lcom/dsh/mobile/TaskKeepAliveServiceKt;->access$notifyDebugNote(Ljava/lang/String;)V

    .line 286
    .line 287
    .line 288
    return-void

    .line 289
    :cond_9
    instance-of v4, p0, Lcom/dsh/mobile/TaskKeepAliveService$FetchResult$Migrated;

    .line 290
    .line 291
    if-eqz v4, :cond_a

    .line 292
    .line 293
    iget-object v3, v7, Lcom/dsh/mobile/TaskKeepAliveService;->liveRevs:Ljava/util/concurrent/ConcurrentHashMap;

    .line 294
    .line 295
    invoke-virtual {v3, p1}, Ljava/util/concurrent/ConcurrentHashMap;->remove(Ljava/lang/Object;)Ljava/lang/Object;

    .line 296
    .line 297
    .line 298
    iget-object v3, v7, Lcom/dsh/mobile/TaskKeepAliveService;->handler:Landroid/os/Handler;

    .line 299
    .line 300
    new-instance v4, Li72;

    .line 301
    .line 302
    check-cast p0, Lcom/dsh/mobile/TaskKeepAliveService$FetchResult$Migrated;

    .line 303
    .line 304
    invoke-direct {v4, v7, p1, p0, v0}, Li72;-><init>(Ljava/lang/Object;Ljava/lang/Object;Ljava/lang/Object;B)V

    .line 305
    .line 306
    .line 307
    invoke-virtual {v3, v4}, Landroid/os/Handler;->post(Ljava/lang/Runnable;)Z

    .line 308
    .line 309
    .line 310
    invoke-static {v0, p1}, Lrq2;->Q(ILjava/lang/String;)Ljava/lang/String;

    .line 311
    .line 312
    .line 313
    move-result-object p0

    .line 314
    const-string v3, "\u957f\u8fde \u7535\u8111\u642c\u5230\u65b0\u4e2d\u8f6c \u5b9e\u4f8b="

    .line 315
    .line 316
    invoke-virtual {v3, p0}, Ljava/lang/String;->concat(Ljava/lang/String;)Ljava/lang/String;

    .line 317
    .line 318
    .line 319
    move-result-object p0

    .line 320
    invoke-static {p0}, Lcom/dsh/mobile/TaskKeepAliveServiceKt;->access$notifyDebugNote(Ljava/lang/String;)V

    .line 321
    .line 322
    .line 323
    goto :goto_4

    .line 324
    :cond_a
    sget-object v2, Lcom/dsh/mobile/TaskKeepAliveService$FetchResult$Failed;->INSTANCE:Lcom/dsh/mobile/TaskKeepAliveService$FetchResult$Failed;

    .line 325
    .line 326
    invoke-static {p0, v2}, Lag1;->b(Ljava/lang/Object;Ljava/lang/Object;)Z

    .line 327
    .line 328
    .line 329
    move-result v2

    .line 330
    if-eqz v2, :cond_b

    .line 331
    .line 332
    add-int/lit8 v3, v3, 0x1

    .line 333
    .line 334
    invoke-direct {v7, v3}, Lcom/dsh/mobile/TaskKeepAliveService;->liveRetryDelay(I)J

    .line 335
    .line 336
    .line 337
    move-result-wide v4

    .line 338
    invoke-static {v4, v5}, Ljava/lang/Thread;->sleep(J)V

    .line 339
    .line 340
    .line 341
    move v2, v1

    .line 342
    goto/16 :goto_3

    .line 343
    .line 344
    :cond_b
    invoke-static {p0}, Loy3;->c(Ljava/lang/Object;)V

    .line 345
    .line 346
    .line 347
    throw v6

    .line 348
    :cond_c
    invoke-static {v0, p1}, Lrq2;->Q(ILjava/lang/String;)Ljava/lang/String;

    .line 349
    .line 350
    .line 351
    move-result-object p0

    .line 352
    const-string p1, "\u957f\u8fde \u65ad\u5f00 \u5b9e\u4f8b="

    .line 353
    .line 354
    invoke-virtual {p1, p0}, Ljava/lang/String;->concat(Ljava/lang/String;)Ljava/lang/String;

    .line 355
    .line 356
    .line 357
    move-result-object p0

    .line 358
    invoke-static {p0}, Lcom/dsh/mobile/TaskKeepAliveServiceKt;->access$notifyDebugNote(Ljava/lang/String;)V

    .line 359
    .line 360
    .line 361
    return-void
.end method

.method private static final liveLoop$lambda$1(Lcom/dsh/mobile/TaskKeepAliveService;)V
    .locals 0

    .line 1
    invoke-direct {p0}, Lcom/dsh/mobile/TaskKeepAliveService;->wakePoll()V

    .line 2
    .line 3
    .line 4
    return-void
.end method

.method private static final liveLoop$lambda$2(Lcom/dsh/mobile/TaskKeepAliveService;Ljava/lang/String;Lcom/dsh/mobile/TaskKeepAliveService$FetchResult;)V
    .locals 1

    .line 1
    check-cast p2, Lcom/dsh/mobile/TaskKeepAliveService$FetchResult$Migrated;

    .line 2
    .line 3
    invoke-virtual {p2}, Lcom/dsh/mobile/TaskKeepAliveService$FetchResult$Migrated;->getIndex()I

    .line 4
    .line 5
    .line 6
    move-result v0

    .line 7
    invoke-virtual {p2}, Lcom/dsh/mobile/TaskKeepAliveService$FetchResult$Migrated;->getTo()Ljava/lang/String;

    .line 8
    .line 9
    .line 10
    move-result-object p2

    .line 11
    invoke-direct {p0, p1, v0, p2}, Lcom/dsh/mobile/TaskKeepAliveService;->applyMigratedBase(Ljava/lang/String;ILjava/lang/String;)V

    .line 12
    .line 13
    .line 14
    return-void
.end method

.method private final liveRetryDelay(I)J
    .locals 2

    .line 1
    add-int/lit8 p1, p1, -0x1

    .line 2
    .line 3
    const/4 p0, 0x0

    .line 4
    const/4 v0, 0x5

    .line 5
    invoke-static {p1, p0, v0}, Lhw3;->c(III)I

    .line 6
    .line 7
    .line 8
    move-result p0

    .line 9
    const-wide/16 v0, 0x7d0

    .line 10
    .line 11
    shl-long/2addr v0, p0

    .line 12
    const-wide/16 p0, 0x4e20

    .line 13
    .line 14
    .line 15
    invoke-static {v0, v1, p0, p1}, Ljava/lang/Math;->min(JJ)J

    .line 16
    .line 17
    .line 18
    move-result-wide p0

    .line 19
    return-wide p0
.end method

.method private final liveUpdateUsable(II)Z
    .locals 3

    .line 1
    sget-object v0, Lcom/dsh/mobile/TaskKeepAliveService;->Companion:Lcom/dsh/mobile/TaskKeepAliveService$Companion;

    .line 2
    .line 3
    invoke-virtual {v0}, Lcom/dsh/mobile/TaskKeepAliveService$Companion;->liveUpdateSupported()Z

    .line 4
    .line 5
    .line 6
    move-result v1

    .line 7
    const/4 v2, 0x0

    .line 8
    if-nez v1, :cond_0

    .line 9
    .line 10
    return v2

    .line 11
    :cond_0
    sget-boolean v1, Lcom/dsh/mobile/TaskKeepAliveService;->liveUpdateEnabled:Z

    .line 12
    .line 13
    if-nez v1, :cond_1

    .line 14
    .line 15
    return v2

    .line 16
    :cond_1
    invoke-virtual {v0, p0}, Lcom/dsh/mobile/TaskKeepAliveService$Companion;->canPostPromoted(Landroid/content/Context;)Z

    .line 17
    .line 18
    .line 19
    move-result v1

    .line 20
    if-nez v1, :cond_2

    .line 21
    .line 22
    return v2

    .line 23
    :cond_2
    invoke-static {v0, p0}, Lcom/dsh/mobile/TaskKeepAliveService$Companion;->access$liveChannelId(Lcom/dsh/mobile/TaskKeepAliveService$Companion;Landroid/content/Context;)Ljava/lang/String;

    .line 24
    .line 25
    .line 26
    move-result-object v1

    .line 27
    invoke-static {v0, p0, v1}, Lcom/dsh/mobile/TaskKeepAliveService$Companion;->access$isChannelSilenced(Lcom/dsh/mobile/TaskKeepAliveService$Companion;Landroid/content/Context;Ljava/lang/String;)Z

    .line 28
    .line 29
    .line 30
    move-result v0

    .line 31
    if-eqz v0, :cond_3

    .line 32
    .line 33
    return v2

    .line 34
    :cond_3
    add-int/2addr p1, p2

    .line 35
    if-gtz p1, :cond_4

    .line 36
    .line 37
    invoke-direct {p0}, Lcom/dsh/mobile/TaskKeepAliveService;->inFinishedWindow()Z

    .line 38
    .line 39
    .line 40
    move-result p0

    .line 41
    if-nez p0, :cond_4

    .line 42
    .line 43
    return v2

    .line 44
    :cond_4
    const/4 p0, 0x1

    .line 45
    return p0
.end method

.method private final liveWanted()Z
    .locals 1

    .line 1
    iget-boolean v0, p0, Lcom/dsh/mobile/TaskKeepAliveService;->polling:Z

    .line 2
    .line 3
    if-eqz v0, :cond_0

    .line 4
    .line 5
    iget-object v0, p0, Lcom/dsh/mobile/TaskKeepAliveService;->configs:Ljava/util/List;

    .line 6
    .line 7
    invoke-interface {v0}, Ljava/util/Collection;->isEmpty()Z

    .line 8
    .line 9
    .line 10
    move-result v0

    .line 11
    if-nez v0, :cond_0

    .line 12
    .line 13
    invoke-direct {p0}, Lcom/dsh/mobile/TaskKeepAliveService;->foregroundResting()Z

    .line 14
    .line 15
    .line 16
    move-result p0

    .line 17
    if-nez p0, :cond_0

    .line 18
    .line 19
    const/4 p0, 0x1

    .line 20
    return p0

    .line 21
    :cond_0
    const/4 p0, 0x0

    .line 22
    return p0
.end method

.method private final loadSeenTurns(Landroid/content/Context;)V
    .locals 7

    .line 1
    sget-object v0, Lyk0;->W:Lyk0;

    .line 2
    .line 3
    :try_start_0
    const-string v1, "dsh_keepalive"

    .line 4
    .line 5
    const/4 v2, 0x0

    .line 6
    invoke-virtual {p1, v1, v2}, Landroid/content/Context;->getSharedPreferences(Ljava/lang/String;I)Landroid/content/SharedPreferences;

    .line 7
    .line 8
    .line 9
    move-result-object p1

    .line 10
    const-string v1, "dsh.keepalive.seen_turns.v1"

    .line 11
    .line 12
    invoke-interface {p1, v1, v0}, Landroid/content/SharedPreferences;->getStringSet(Ljava/lang/String;Ljava/util/Set;)Ljava/util/Set;

    .line 13
    .line 14
    .line 15
    move-result-object v1

    .line 16
    if-nez v1, :cond_0

    .line 17
    .line 18
    move-object v1, v0

    .line 19
    :cond_0
    iget-object v3, p0, Lcom/dsh/mobile/TaskKeepAliveService;->seenTurns:Ljava/util/Map;

    .line 20
    .line 21
    invoke-interface {v3}, Ljava/util/Map;->clear()V

    .line 22
    .line 23
    .line 24
    invoke-interface {v1}, Ljava/util/Set;->iterator()Ljava/util/Iterator;

    .line 25
    .line 26
    .line 27
    move-result-object v1

    .line 28
    :cond_1
    :goto_0
    invoke-interface {v1}, Ljava/util/Iterator;->hasNext()Z

    .line 29
    .line 30
    .line 31
    move-result v3

    .line 32
    const/4 v4, 0x6

    .line 33
    const/16 v5, 0x7c

    .line 34
    .line 35
    if-eqz v3, :cond_2

    .line 36
    .line 37
    invoke-interface {v1}, Ljava/util/Iterator;->next()Ljava/lang/Object;

    .line 38
    .line 39
    .line 40
    move-result-object v3

    .line 41
    check-cast v3, Ljava/lang/String;

    .line 42
    .line 43
    invoke-virtual {v3}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 44
    .line 45
    .line 46
    invoke-static {v3, v5, v2, v4}, Lrq2;->u(Ljava/lang/CharSequence;CII)I

    .line 47
    .line 48
    .line 49
    move-result v4

    .line 50
    if-lez v4, :cond_1

    .line 51
    .line 52
    invoke-virtual {v3, v2, v4}, Ljava/lang/String;->substring(II)Ljava/lang/String;

    .line 53
    .line 54
    .line 55
    move-result-object v5

    .line 56
    invoke-static {v5}, Lyq2;->h(Ljava/lang/String;)Ljava/lang/Long;

    .line 57
    .line 58
    .line 59
    move-result-object v5

    .line 60
    if-eqz v5, :cond_1

    .line 61
    .line 62
    iget-object v6, p0, Lcom/dsh/mobile/TaskKeepAliveService;->seenTurns:Ljava/util/Map;

    .line 63
    .line 64
    add-int/lit8 v4, v4, 0x1

    .line 65
    .line 66
    invoke-virtual {v3, v4}, Ljava/lang/String;->substring(I)Ljava/lang/String;

    .line 67
    .line 68
    .line 69
    move-result-object v3

    .line 70
    invoke-interface {v6, v3, v5}, Ljava/util/Map;->put(Ljava/lang/Object;Ljava/lang/Object;)Ljava/lang/Object;

    .line 71
    .line 72
    .line 73
    goto :goto_0

    .line 74
    :cond_2
    const-string v1, "dsh.keepalive.seen_ends.v1"

    .line 75
    .line 76
    invoke-interface {p1, v1, v0}, Landroid/content/SharedPreferences;->getStringSet(Ljava/lang/String;Ljava/util/Set;)Ljava/util/Set;

    .line 77
    .line 78
    .line 79
    move-result-object p1

    .line 80
    if-eqz p1, :cond_3

    .line 81
    .line 82
    move-object v0, p1

    .line 83
    :cond_3
    iget-object p1, p0, Lcom/dsh/mobile/TaskKeepAliveService;->seenEndedAt:Ljava/util/Map;

    .line 84
    .line 85
    invoke-interface {p1}, Ljava/util/Map;->clear()V

    .line 86
    .line 87
    .line 88
    invoke-interface {v0}, Ljava/util/Set;->iterator()Ljava/util/Iterator;

    .line 89
    .line 90
    .line 91
    move-result-object p1

    .line 92
    :cond_4
    :goto_1
    invoke-interface {p1}, Ljava/util/Iterator;->hasNext()Z

    .line 93
    .line 94
    .line 95
    move-result v0

    .line 96
    if-eqz v0, :cond_5

    .line 97
    .line 98
    invoke-interface {p1}, Ljava/util/Iterator;->next()Ljava/lang/Object;

    .line 99
    .line 100
    .line 101
    move-result-object v0

    .line 102
    check-cast v0, Ljava/lang/String;

    .line 103
    .line 104
    invoke-virtual {v0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 105
    .line 106
    .line 107
    invoke-static {v0, v5, v2, v4}, Lrq2;->u(Ljava/lang/CharSequence;CII)I

    .line 108
    .line 109
    .line 110
    move-result v1

    .line 111
    if-lez v1, :cond_4

    .line 112
    .line 113
    invoke-virtual {v0, v2, v1}, Ljava/lang/String;->substring(II)Ljava/lang/String;

    .line 114
    .line 115
    .line 116
    move-result-object v3

    .line 117
    invoke-static {v3}, Lyq2;->h(Ljava/lang/String;)Ljava/lang/Long;

    .line 118
    .line 119
    .line 120
    move-result-object v3

    .line 121
    if-eqz v3, :cond_4

    .line 122
    .line 123
    iget-object v6, p0, Lcom/dsh/mobile/TaskKeepAliveService;->seenEndedAt:Ljava/util/Map;

    .line 124
    .line 125
    add-int/lit8 v1, v1, 0x1

    .line 126
    .line 127
    invoke-virtual {v0, v1}, Ljava/lang/String;->substring(I)Ljava/lang/String;

    .line 128
    .line 129
    .line 130
    move-result-object v0

    .line 131
    invoke-interface {v6, v0, v3}, Ljava/util/Map;->put(Ljava/lang/Object;Ljava/lang/Object;)Ljava/lang/Object;
    :try_end_0
    .catch Ljava/lang/Exception; {:try_start_0 .. :try_end_0} :catch_0

    .line 132
    .line 133
    .line 134
    goto :goto_1

    .line 135
    :cond_5
    return-void

    .line 136
    :catch_0
    move-exception p0

    .line 137
    invoke-virtual {p0}, Ljava/lang/Throwable;->getMessage()Ljava/lang/String;

    .line 138
    .line 139
    .line 140
    move-result-object p0

    .line 141
    const-string p1, "seen turns load failed: "

    .line 142
    .line 143
    const-string v0, "DSH-TaskMonitor"

    .line 144
    .line 145
    invoke-static {p1, p0, v0}, Lc70;->u(Ljava/lang/String;Ljava/lang/String;Ljava/lang/String;)V

    .line 146
    .line 147
    .line 148
    return-void
.end method

.method public static synthetic m(Lcom/dsh/mobile/TaskKeepAliveService;)V
    .locals 0

    .line 1
    invoke-static {p0}, Lcom/dsh/mobile/TaskKeepAliveService;->installConfig$lambda$5(Lcom/dsh/mobile/TaskKeepAliveService;)V

    .line 2
    .line 3
    .line 4
    return-void
.end method

.method private static final memoryGuard$lambda$0(Lcom/dsh/mobile/TaskKeepAliveService;)Ln13;
    .locals 1

    .line 1
    const-string v0, "\u5185\u5b58\u6301\u7eed\u4e0a\u6da8\uff0c\u5df2\u81ea\u52a8\u505c\u6b62\u76d1\u63a7\u4ee5\u4fdd\u62a4 App"

    .line 2
    .line 3
    invoke-static {v0}, Lcom/dsh/mobile/TaskKeepAliveServiceKt;->access$notifyDebugNote(Ljava/lang/String;)V

    .line 4
    .line 5
    .line 6
    invoke-virtual {p0}, Landroid/app/Service;->stopSelf()V

    .line 7
    .line 8
    .line 9
    sget-object p0, Ln13;->a:Ln13;

    .line 10
    .line 11
    return-object p0
.end method

.method private final mergeOutboxEntry(Lcom/dsh/mobile/TaskKeepAliveService$OutboxEntry;)V
    .locals 5

    .line 1
    iget-object v0, p0, Lcom/dsh/mobile/TaskKeepAliveService;->configRaw:Ljava/lang/String;

    .line 2
    .line 3
    invoke-static {v0}, Lrq2;->x(Ljava/lang/CharSequence;)Z

    .line 4
    .line 5
    .line 6
    move-result v0

    .line 7
    if-eqz v0, :cond_0

    .line 8
    .line 9
    const-string v0, "{\"targets\":[],\"outbox\":{\"entries\":[]}}"

    .line 10
    .line 11
    iput-object v0, p0, Lcom/dsh/mobile/TaskKeepAliveService;->configRaw:Ljava/lang/String;

    .line 12
    .line 13
    :cond_0
    iget-object v0, p0, Lcom/dsh/mobile/TaskKeepAliveService;->outboxEntries:Ljava/util/List;

    .line 14
    .line 15
    new-instance v1, Ljava/util/ArrayList;

    .line 16
    .line 17
    invoke-direct {v1}, Ljava/util/ArrayList;-><init>()V

    .line 18
    .line 19
    .line 20
    invoke-interface {v0}, Ljava/lang/Iterable;->iterator()Ljava/util/Iterator;

    .line 21
    .line 22
    .line 23
    move-result-object v0

    .line 24
    :cond_1
    :goto_0
    invoke-interface {v0}, Ljava/util/Iterator;->hasNext()Z

    .line 25
    .line 26
    .line 27
    move-result v2

    .line 28
    if-eqz v2, :cond_2

    .line 29
    .line 30
    invoke-interface {v0}, Ljava/util/Iterator;->next()Ljava/lang/Object;

    .line 31
    .line 32
    .line 33
    move-result-object v2

    .line 34
    move-object v3, v2

    .line 35
    check-cast v3, Lcom/dsh/mobile/TaskKeepAliveService$OutboxEntry;

    .line 36
    .line 37
    invoke-virtual {v3}, Lcom/dsh/mobile/TaskKeepAliveService$OutboxEntry;->getId()Ljava/lang/String;

    .line 38
    .line 39
    .line 40
    move-result-object v3

    .line 41
    invoke-virtual {p1}, Lcom/dsh/mobile/TaskKeepAliveService$OutboxEntry;->getId()Ljava/lang/String;

    .line 42
    .line 43
    .line 44
    move-result-object v4

    .line 45
    invoke-static {v3, v4}, Lag1;->b(Ljava/lang/Object;Ljava/lang/Object;)Z

    .line 46
    .line 47
    .line 48
    move-result v3

    .line 49
    if-nez v3, :cond_1

    .line 50
    .line 51
    invoke-virtual {v1, v2}, Ljava/util/ArrayList;->add(Ljava/lang/Object;)Z

    .line 52
    .line 53
    .line 54
    goto :goto_0

    .line 55
    :cond_2
    invoke-static {p1, v1}, Lp20;->J(Ljava/lang/Object;Ljava/util/Collection;)Ljava/util/ArrayList;

    .line 56
    .line 57
    .line 58
    move-result-object p1

    .line 59
    new-instance v0, Lcom/dsh/mobile/TaskKeepAliveService$mergeOutboxEntry$$inlined$sortedBy$1;

    .line 60
    .line 61
    invoke-direct {v0}, Lcom/dsh/mobile/TaskKeepAliveService$mergeOutboxEntry$$inlined$sortedBy$1;-><init>()V

    .line 62
    .line 63
    .line 64
    invoke-static {p1, v0}, Lp20;->Q(Ljava/util/Collection;Ljava/util/Comparator;)Ljava/util/List;

    .line 65
    .line 66
    .line 67
    move-result-object p1

    .line 68
    invoke-static {p1}, Lp20;->T(Ljava/util/List;)Ljava/util/List;

    .line 69
    .line 70
    .line 71
    move-result-object p1

    .line 72
    invoke-direct {p0, p1}, Lcom/dsh/mobile/TaskKeepAliveService;->commitOutbox(Ljava/util/List;)V

    .line 73
    .line 74
    .line 75
    invoke-direct {p0}, Lcom/dsh/mobile/TaskKeepAliveService;->scheduleOutboxWake()V

    .line 76
    .line 77
    .line 78
    iget-object p1, p0, Lcom/dsh/mobile/TaskKeepAliveService;->configs:Ljava/util/List;

    .line 79
    .line 80
    invoke-interface {p1}, Ljava/util/Collection;->isEmpty()Z

    .line 81
    .line 82
    .line 83
    move-result p1

    .line 84
    if-nez p1, :cond_3

    .line 85
    .line 86
    invoke-direct {p0}, Lcom/dsh/mobile/TaskKeepAliveService;->pumpOutbox()V

    .line 87
    .line 88
    .line 89
    :cond_3
    return-void
.end method

.method private final migratedTarget(Ljava/net/HttpURLConnection;)Ljava/lang/String;
    .locals 5

    .line 1
    const/4 p0, 0x0

    .line 2
    :try_start_0
    invoke-virtual {p1}, Ljava/net/HttpURLConnection;->getErrorStream()Ljava/io/InputStream;

    .line 3
    .line 4
    .line 5
    move-result-object v0

    .line 6
    if-nez v0, :cond_0

    .line 7
    .line 8
    invoke-virtual {p1}, Ljava/net/URLConnection;->getInputStream()Ljava/io/InputStream;

    .line 9
    .line 10
    .line 11
    move-result-object v0

    .line 12
    :cond_0
    if-eqz v0, :cond_1

    .line 13
    .line 14
    sget-object v1, Lr00;->a:Ljava/nio/charset/Charset;

    .line 15
    .line 16
    new-instance v2, Ljava/io/InputStreamReader;

    .line 17
    .line 18
    invoke-direct {v2, v0, v1}, Ljava/io/InputStreamReader;-><init>(Ljava/io/InputStream;Ljava/nio/charset/Charset;)V

    .line 19
    .line 20
    .line 21
    new-instance v0, Ljava/io/BufferedReader;

    .line 22
    .line 23
    const/16 v1, 0x2000

    .line 24
    .line 25
    invoke-direct {v0, v2, v1}, Ljava/io/BufferedReader;-><init>(Ljava/io/Reader;I)V
    :try_end_0
    .catch Ljava/lang/Exception; {:try_start_0 .. :try_end_0} :catch_0

    .line 26
    .line 27
    .line 28
    :try_start_1
    invoke-static {v0}, Lly3;->a(Ljava/io/Reader;)Ljava/lang/String;

    .line 29
    .line 30
    .line 31
    move-result-object v1
    :try_end_1
    .catchall {:try_start_1 .. :try_end_1} :catchall_0

    .line 32
    :try_start_2
    invoke-interface {v0}, Ljava/io/Closeable;->close()V
    :try_end_2
    .catch Ljava/lang/Exception; {:try_start_2 .. :try_end_2} :catch_0

    .line 33
    .line 34
    .line 35
    goto :goto_0

    .line 36
    :catchall_0
    move-exception p1

    .line 37
    :try_start_3
    throw p1
    :try_end_3
    .catchall {:try_start_3 .. :try_end_3} :catchall_1

    .line 38
    :catchall_1
    move-exception v1

    .line 39
    :try_start_4
    invoke-static {v0, p1}, Lfy3;->a(Ljava/io/Closeable;Ljava/lang/Throwable;)V

    .line 40
    .line 41
    .line 42
    throw v1
    :try_end_4
    .catch Ljava/lang/Exception; {:try_start_4 .. :try_end_4} :catch_0

    .line 43
    :cond_1
    move-object v1, p0

    .line 44
    :goto_0
    const-string v0, ""

    .line 45
    .line 46
    if-nez v1, :cond_2

    .line 47
    .line 48
    move-object v1, v0

    .line 49
    :cond_2
    :try_start_5
    invoke-static {v1}, Lrq2;->U(Ljava/lang/String;)Ljava/lang/CharSequence;

    .line 50
    .line 51
    .line 52
    move-result-object v2

    .line 53
    invoke-virtual {v2}, Ljava/lang/Object;->toString()Ljava/lang/String;

    .line 54
    .line 55
    .line 56
    move-result-object v2

    .line 57
    const-string v3, "{"

    .line 58
    .line 59
    const/4 v4, 0x0

    .line 60
    invoke-static {v2, v3, v4}, Lzq2;->o(Ljava/lang/String;Ljava/lang/String;Z)Z

    .line 61
    .line 62
    .line 63
    move-result v2

    .line 64
    if-eqz v2, :cond_3

    .line 65
    .line 66
    new-instance v2, Lorg/json/JSONObject;

    .line 67
    .line 68
    invoke-direct {v2, v1}, Lorg/json/JSONObject;-><init>(Ljava/lang/String;)V

    .line 69
    .line 70
    .line 71
    goto :goto_1

    .line 72
    :cond_3
    move-object v2, p0

    .line 73
    :goto_1
    if-eqz v2, :cond_4

    .line 74
    .line 75
    const-string v1, "code"

    .line 76
    .line 77
    invoke-virtual {v2, v1}, Lorg/json/JSONObject;->optString(Ljava/lang/String;)Ljava/lang/String;

    .line 78
    .line 79
    .line 80
    move-result-object v1

    .line 81
    goto :goto_2

    .line 82
    :cond_4
    move-object v1, p0

    .line 83
    :goto_2
    const-string v3, "migrated"

    .line 84
    .line 85
    invoke-static {v1, v3}, Lag1;->b(Ljava/lang/Object;Ljava/lang/Object;)Z

    .line 86
    .line 87
    .line 88
    move-result v1

    .line 89
    if-eqz v1, :cond_5

    .line 90
    .line 91
    const-string v1, "to"

    .line 92
    .line 93
    invoke-virtual {v2, v1}, Lorg/json/JSONObject;->optString(Ljava/lang/String;)Ljava/lang/String;

    .line 94
    .line 95
    .line 96
    move-result-object v1

    .line 97
    goto :goto_3

    .line 98
    :cond_5
    move-object v1, v0

    .line 99
    :goto_3
    invoke-static {v1}, Lrq2;->x(Ljava/lang/CharSequence;)Z

    .line 100
    .line 101
    .line 102
    move-result v2

    .line 103
    if-eqz v2, :cond_7

    .line 104
    .line 105
    const-string v1, "x-dsh-migrated-to"

    .line 106
    .line 107
    invoke-virtual {p1, v1}, Ljava/net/URLConnection;->getHeaderField(Ljava/lang/String;)Ljava/lang/String;

    .line 108
    .line 109
    .line 110
    move-result-object p1

    .line 111
    if-eqz p1, :cond_6

    .line 112
    .line 113
    move-object v0, p1

    .line 114
    :cond_6
    move-object v1, v0

    .line 115
    :cond_7
    invoke-static {v1}, Lrq2;->R(Ljava/lang/CharSequence;)Ljava/lang/CharSequence;

    .line 116
    .line 117
    .line 118
    move-result-object p1

    .line 119
    invoke-virtual {p1}, Ljava/lang/Object;->toString()Ljava/lang/String;

    .line 120
    .line 121
    .line 122
    move-result-object p1

    .line 123
    const-string v0, "http"

    .line 124
    .line 125
    invoke-static {p1, v0, v4}, Lzq2;->o(Ljava/lang/String;Ljava/lang/String;Z)Z

    .line 126
    .line 127
    .line 128
    move-result v0
    :try_end_5
    .catch Ljava/lang/Exception; {:try_start_5 .. :try_end_5} :catch_0

    .line 129
    if-eqz v0, :cond_8

    .line 130
    .line 131
    return-object p1

    .line 132
    :catch_0
    :cond_8
    return-object p0
.end method

.method public static synthetic n(JLcom/dsh/mobile/TaskKeepAliveService;Lkotlin/jvm/functions/Function1;Ljava/lang/String;)Ln13;
    .locals 0

    .line 1
    invoke-static {p0, p1, p2, p3, p4}, Lcom/dsh/mobile/TaskKeepAliveService;->restorePersistedConfigs$lambda$0(JLcom/dsh/mobile/TaskKeepAliveService;Lkotlin/jvm/functions/Function1;Ljava/lang/String;)Ln13;

    .line 2
    .line 3
    .line 4
    move-result-object p0

    .line 5
    return-object p0
.end method

.method private final nativeLeaseExpired(Lcom/dsh/mobile/TaskKeepAliveService$OutboxEntry;)Z
    .locals 4

    .line 1
    invoke-virtual {p1}, Lcom/dsh/mobile/TaskKeepAliveService$OutboxEntry;->getInflightSince()J

    .line 2
    .line 3
    .line 4
    move-result-wide v0

    .line 5
    const-wide/16 v2, 0x0

    .line 6
    .line 7
    cmp-long p1, v0, v2

    .line 8
    .line 9
    if-lez p1, :cond_0

    .line 10
    .line 11
    invoke-static {}, Ljava/lang/System;->currentTimeMillis()J

    .line 12
    .line 13
    .line 14
    move-result-wide v2

    .line 15
    invoke-direct {p0, v0, v1, v2, v3}, Lcom/dsh/mobile/TaskKeepAliveService;->outboxInflightFresh(JJ)Z

    .line 16
    .line 17
    .line 18
    move-result p0

    .line 19
    if-nez p0, :cond_0

    .line 20
    .line 21
    const/4 p0, 0x1

    .line 22
    return p0

    .line 23
    :cond_0
    const/4 p0, 0x0

    .line 24
    return p0
.end method

.method private final nativeTakenEntries(Ljava/util/List;)Ljava/util/List;
    .locals 5
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "(",
            "Ljava/util/List<",
            "Lcom/dsh/mobile/TaskKeepAliveService$OutboxEntry;",
            ">;)",
            "Ljava/util/List<",
            "Lcom/dsh/mobile/TaskKeepAliveService$OutboxEntry;",
            ">;"
        }
    .end annotation

    .line 1
    new-instance v0, Ljava/util/ArrayList;

    .line 2
    .line 3
    const/16 v1, 0xa

    .line 4
    .line 5
    invoke-static {p1, v1}, Lr20;->m(Ljava/lang/Iterable;I)I

    .line 6
    .line 7
    .line 8
    move-result v1

    .line 9
    invoke-direct {v0, v1}, Ljava/util/ArrayList;-><init>(I)V

    .line 10
    .line 11
    .line 12
    invoke-interface {p1}, Ljava/lang/Iterable;->iterator()Ljava/util/Iterator;

    .line 13
    .line 14
    .line 15
    move-result-object p1

    .line 16
    :goto_0
    invoke-interface {p1}, Ljava/util/Iterator;->hasNext()Z

    .line 17
    .line 18
    .line 19
    move-result v1

    .line 20
    if-eqz v1, :cond_0

    .line 21
    .line 22
    invoke-interface {p1}, Ljava/util/Iterator;->next()Ljava/lang/Object;

    .line 23
    .line 24
    .line 25
    move-result-object v1

    .line 26
    check-cast v1, Lcom/dsh/mobile/TaskKeepAliveService$OutboxEntry;

    .line 27
    .line 28
    invoke-virtual {v1}, Lcom/dsh/mobile/TaskKeepAliveService$OutboxEntry;->getId()Ljava/lang/String;

    .line 29
    .line 30
    .line 31
    move-result-object v1

    .line 32
    invoke-interface {v0, v1}, Ljava/util/Collection;->add(Ljava/lang/Object;)Z

    .line 33
    .line 34
    .line 35
    goto :goto_0

    .line 36
    :cond_0
    invoke-static {v0}, Lp20;->a0(Ljava/lang/Iterable;)Ljava/util/Set;

    .line 37
    .line 38
    .line 39
    move-result-object p1

    .line 40
    iget-object v0, p0, Lcom/dsh/mobile/TaskKeepAliveService;->outboxEntries:Ljava/util/List;

    .line 41
    .line 42
    new-instance v1, Ljava/util/ArrayList;

    .line 43
    .line 44
    invoke-direct {v1}, Ljava/util/ArrayList;-><init>()V

    .line 45
    .line 46
    .line 47
    invoke-interface {v0}, Ljava/lang/Iterable;->iterator()Ljava/util/Iterator;

    .line 48
    .line 49
    .line 50
    move-result-object v0

    .line 51
    :cond_1
    :goto_1
    invoke-interface {v0}, Ljava/util/Iterator;->hasNext()Z

    .line 52
    .line 53
    .line 54
    move-result v2

    .line 55
    if-eqz v2, :cond_2

    .line 56
    .line 57
    invoke-interface {v0}, Ljava/util/Iterator;->next()Ljava/lang/Object;

    .line 58
    .line 59
    .line 60
    move-result-object v2

    .line 61
    move-object v3, v2

    .line 62
    check-cast v3, Lcom/dsh/mobile/TaskKeepAliveService$OutboxEntry;

    .line 63
    .line 64
    invoke-virtual {v3}, Lcom/dsh/mobile/TaskKeepAliveService$OutboxEntry;->getId()Ljava/lang/String;

    .line 65
    .line 66
    .line 67
    move-result-object v4

    .line 68
    invoke-interface {p1, v4}, Ljava/util/Set;->contains(Ljava/lang/Object;)Z

    .line 69
    .line 70
    .line 71
    move-result v4

    .line 72
    if-nez v4, :cond_1

    .line 73
    .line 74
    invoke-direct {p0, v3}, Lcom/dsh/mobile/TaskKeepAliveService;->nativeLeaseExpired(Lcom/dsh/mobile/TaskKeepAliveService$OutboxEntry;)Z

    .line 75
    .line 76
    .line 77
    move-result v3

    .line 78
    if-eqz v3, :cond_1

    .line 79
    .line 80
    invoke-interface {v1, v2}, Ljava/util/Collection;->add(Ljava/lang/Object;)Z

    .line 81
    .line 82
    .line 83
    goto :goto_1

    .line 84
    :cond_2
    invoke-interface {v1}, Ljava/util/Collection;->isEmpty()Z

    .line 85
    .line 86
    .line 87
    move-result v0

    .line 88
    if-nez v0, :cond_3

    .line 89
    .line 90
    return-object v1

    .line 91
    :cond_3
    sget-object v0, Lcom/dsh/mobile/TaskKeepAliveService;->Companion:Lcom/dsh/mobile/TaskKeepAliveService$Companion;

    .line 92
    .line 93
    invoke-static {v0, p0}, Lcom/dsh/mobile/TaskKeepAliveService$Companion;->access$persistedOutboxEntries(Lcom/dsh/mobile/TaskKeepAliveService$Companion;Landroid/content/Context;)Ljava/util/List;

    .line 94
    .line 95
    .line 96
    move-result-object v0

    .line 97
    if-nez v0, :cond_4

    .line 98
    .line 99
    sget-object v0, Lvk0;->W:Lvk0;

    .line 100
    .line 101
    :cond_4
    new-instance v1, Ljava/util/ArrayList;

    .line 102
    .line 103
    invoke-direct {v1}, Ljava/util/ArrayList;-><init>()V

    .line 104
    .line 105
    .line 106
    invoke-interface {v0}, Ljava/lang/Iterable;->iterator()Ljava/util/Iterator;

    .line 107
    .line 108
    .line 109
    move-result-object v0

    .line 110
    :cond_5
    :goto_2
    invoke-interface {v0}, Ljava/util/Iterator;->hasNext()Z

    .line 111
    .line 112
    .line 113
    move-result v2

    .line 114
    if-eqz v2, :cond_6

    .line 115
    .line 116
    invoke-interface {v0}, Ljava/util/Iterator;->next()Ljava/lang/Object;

    .line 117
    .line 118
    .line 119
    move-result-object v2

    .line 120
    move-object v3, v2

    .line 121
    check-cast v3, Lcom/dsh/mobile/TaskKeepAliveService$OutboxEntry;

    .line 122
    .line 123
    invoke-virtual {v3}, Lcom/dsh/mobile/TaskKeepAliveService$OutboxEntry;->getId()Ljava/lang/String;

    .line 124
    .line 125
    .line 126
    move-result-object v4

    .line 127
    invoke-interface {p1, v4}, Ljava/util/Set;->contains(Ljava/lang/Object;)Z

    .line 128
    .line 129
    .line 130
    move-result v4

    .line 131
    if-nez v4, :cond_5

    .line 132
    .line 133
    invoke-direct {p0, v3}, Lcom/dsh/mobile/TaskKeepAliveService;->nativeLeaseExpired(Lcom/dsh/mobile/TaskKeepAliveService$OutboxEntry;)Z

    .line 134
    .line 135
    .line 136
    move-result v3

    .line 137
    if-eqz v3, :cond_5

    .line 138
    .line 139
    invoke-interface {v1, v2}, Ljava/util/Collection;->add(Ljava/lang/Object;)Z

    .line 140
    .line 141
    .line 142
    goto :goto_2

    .line 143
    :cond_6
    return-object v1
.end method

.method private final noteOutboxRoute(Lcom/dsh/mobile/TaskKeepAliveService$TargetConfig;Ljava/lang/String;ZLjava/lang/String;)V
    .locals 7

    .line 1
    iget-object v0, p0, Lcom/dsh/mobile/TaskKeepAliveService;->outboxRoutes:Ljava/util/HashMap;

    .line 2
    .line 3
    monitor-enter v0

    .line 4
    :try_start_0
    iget-object v1, p0, Lcom/dsh/mobile/TaskKeepAliveService;->outboxNetwork:Ljava/lang/String;

    .line 5
    .line 6
    invoke-static {p4, v1}, Lag1;->b(Ljava/lang/Object;Ljava/lang/Object;)Z

    .line 7
    .line 8
    .line 9
    move-result p4

    .line 10
    if-eqz p4, :cond_4

    .line 11
    .line 12
    invoke-virtual {p1}, Lcom/dsh/mobile/TaskKeepAliveService$TargetConfig;->getInstanceId()Ljava/lang/String;

    .line 13
    .line 14
    .line 15
    move-result-object p4

    .line 16
    invoke-static {p4}, Lrq2;->x(Ljava/lang/CharSequence;)Z

    .line 17
    .line 18
    .line 19
    move-result v1

    .line 20
    if-eqz v1, :cond_0

    .line 21
    .line 22
    invoke-virtual {p1}, Lcom/dsh/mobile/TaskKeepAliveService$TargetConfig;->getScope()Ljava/lang/String;

    .line 23
    .line 24
    .line 25
    move-result-object p4

    .line 26
    :cond_0
    new-instance p1, Ljava/lang/StringBuilder;

    .line 27
    .line 28
    invoke-direct {p1}, Ljava/lang/StringBuilder;-><init>()V

    .line 29
    .line 30
    .line 31
    invoke-virtual {p1, p4}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 32
    .line 33
    .line 34
    const-string v1, "|"

    .line 35
    .line 36
    invoke-virtual {p1, v1}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 37
    .line 38
    .line 39
    invoke-virtual {p1, p2}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 40
    .line 41
    .line 42
    invoke-virtual {p1}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    .line 43
    .line 44
    .line 45
    move-result-object p1

    .line 46
    iget-object v1, p0, Lcom/dsh/mobile/TaskKeepAliveService;->outboxRoutes:Ljava/util/HashMap;

    .line 47
    .line 48
    if-eqz p3, :cond_1

    .line 49
    .line 50
    invoke-virtual {v1, p1}, Ljava/util/HashMap;->remove(Ljava/lang/Object;)Ljava/lang/Object;

    .line 51
    .line 52
    .line 53
    iget-object p0, p0, Lcom/dsh/mobile/TaskKeepAliveService;->outboxPreferred:Ljava/util/HashMap;

    .line 54
    .line 55
    invoke-interface {p0, p4, p2}, Ljava/util/Map;->put(Ljava/lang/Object;Ljava/lang/Object;)Ljava/lang/Object;

    .line 56
    .line 57
    .line 58
    goto :goto_1

    .line 59
    :cond_1
    invoke-virtual {v1, p1}, Ljava/util/HashMap;->get(Ljava/lang/Object;)Ljava/lang/Object;

    .line 60
    .line 61
    .line 62
    move-result-object p2

    .line 63
    check-cast p2, Li12;

    .line 64
    .line 65
    if-eqz p2, :cond_2

    .line 66
    .line 67
    iget-object p2, p2, Li12;->W:Ljava/lang/Object;

    .line 68
    .line 69
    check-cast p2, Ljava/lang/Number;

    .line 70
    .line 71
    invoke-virtual {p2}, Ljava/lang/Number;->intValue()I

    .line 72
    .line 73
    .line 74
    move-result p2

    .line 75
    goto :goto_0

    .line 76
    :cond_2
    const/4 p2, 0x0

    .line 77
    :goto_0
    add-int/lit8 p2, p2, 0x1

    .line 78
    .line 79
    const/4 p3, 0x4

    .line 80
    if-le p2, p3, :cond_3

    .line 81
    .line 82
    move p2, p3

    .line 83
    :cond_3
    iget-object p0, p0, Lcom/dsh/mobile/TaskKeepAliveService;->outboxRoutes:Ljava/util/HashMap;

    .line 84
    .line 85
    invoke-static {p2}, Ljava/lang/Integer;->valueOf(I)Ljava/lang/Integer;

    .line 86
    .line 87
    .line 88
    move-result-object p3

    .line 89
    invoke-static {}, Landroid/os/SystemClock;->elapsedRealtime()J

    .line 90
    .line 91
    .line 92
    move-result-wide v1

    .line 93
    const-wide/16 v3, 0x1

    .line 94
    .line 95
    add-int/lit8 p2, p2, -0x1

    .line 96
    .line 97
    shl-long/2addr v3, p2

    .line 98
    const-wide/16 v5, 0xbb8

    .line 99
    .line 100
    mul-long/2addr v3, v5

    .line 101
    const-wide/16 v5, 0x7530

    .line 102
    .line 103
    invoke-static {v5, v6, v3, v4}, Ljava/lang/Math;->min(JJ)J

    .line 104
    .line 105
    .line 106
    move-result-wide v3

    .line 107
    add-long/2addr v1, v3

    .line 108
    invoke-static {v1, v2}, Ljava/lang/Long;->valueOf(J)Ljava/lang/Long;

    .line 109
    .line 110
    .line 111
    move-result-object p2

    .line 112
    new-instance p4, Li12;

    .line 113
    .line 114
    invoke-direct {p4, p3, p2}, Li12;-><init>(Ljava/lang/Object;Ljava/lang/Object;)V

    .line 115
    .line 116
    .line 117
    invoke-interface {p0, p1, p4}, Ljava/util/Map;->put(Ljava/lang/Object;Ljava/lang/Object;)Ljava/lang/Object;
    :try_end_0
    .catchall {:try_start_0 .. :try_end_0} :catchall_0

    .line 118
    .line 119
    .line 120
    :cond_4
    :goto_1
    monitor-exit v0

    .line 121
    return-void

    .line 122
    :catchall_0
    move-exception p0

    .line 123
    monitor-exit v0

    .line 124
    throw p0
.end method

.method private final noteOutcome(Lcom/dsh/mobile/TaskKeepAliveService$TargetConfig;Z)V
    .locals 5

    .line 1
    invoke-virtual {p1}, Lcom/dsh/mobile/TaskKeepAliveService$TargetConfig;->getInstanceId()Ljava/lang/String;

    .line 2
    .line 3
    .line 4
    move-result-object v0

    .line 5
    iget-object v1, p0, Lcom/dsh/mobile/TaskKeepAliveService;->failCounts:Ljava/util/Map;

    .line 6
    .line 7
    if-eqz p2, :cond_0

    .line 8
    .line 9
    invoke-interface {v1, v0}, Ljava/util/Map;->remove(Ljava/lang/Object;)Ljava/lang/Object;

    .line 10
    .line 11
    .line 12
    iget-object p0, p0, Lcom/dsh/mobile/TaskKeepAliveService;->pausedUntil:Ljava/util/Map;

    .line 13
    .line 14
    invoke-interface {p0, v0}, Ljava/util/Map;->remove(Ljava/lang/Object;)Ljava/lang/Object;

    .line 15
    .line 16
    .line 17
    return-void

    .line 18
    :cond_0
    invoke-interface {v1, v0}, Ljava/util/Map;->get(Ljava/lang/Object;)Ljava/lang/Object;

    .line 19
    .line 20
    .line 21
    move-result-object p2

    .line 22
    check-cast p2, Ljava/lang/Integer;

    .line 23
    .line 24
    if-eqz p2, :cond_1

    .line 25
    .line 26
    invoke-virtual {p2}, Ljava/lang/Integer;->intValue()I

    .line 27
    .line 28
    .line 29
    move-result p2

    .line 30
    goto :goto_0

    .line 31
    :cond_1
    const/4 p2, 0x0

    .line 32
    :goto_0
    add-int/lit8 p2, p2, 0x1

    .line 33
    .line 34
    iget-object v1, p0, Lcom/dsh/mobile/TaskKeepAliveService;->failCounts:Ljava/util/Map;

    .line 35
    .line 36
    invoke-static {p2}, Ljava/lang/Integer;->valueOf(I)Ljava/lang/Integer;

    .line 37
    .line 38
    .line 39
    move-result-object v2

    .line 40
    invoke-interface {v1, v0, v2}, Ljava/util/Map;->put(Ljava/lang/Object;Ljava/lang/Object;)Ljava/lang/Object;

    .line 41
    .line 42
    .line 43
    const/4 v1, 0x3

    .line 44
    if-lt p2, v1, :cond_2

    .line 45
    .line 46
    iget-object p2, p0, Lcom/dsh/mobile/TaskKeepAliveService;->pausedUntil:Ljava/util/Map;

    .line 47
    .line 48
    invoke-static {}, Ljava/lang/System;->currentTimeMillis()J

    .line 49
    .line 50
    .line 51
    move-result-wide v1

    .line 52
    const-wide/32 v3, 0x927c0

    .line 53
    .line 54
    .line 55
    add-long/2addr v1, v3

    .line 56
    invoke-static {v1, v2}, Ljava/lang/Long;->valueOf(J)Ljava/lang/Long;

    .line 57
    .line 58
    .line 59
    move-result-object v1

    .line 60
    invoke-interface {p2, v0, v1}, Ljava/util/Map;->put(Ljava/lang/Object;Ljava/lang/Object;)Ljava/lang/Object;

    .line 61
    .line 62
    .line 63
    iget-object p0, p0, Lcom/dsh/mobile/TaskKeepAliveService;->failCounts:Ljava/util/Map;

    .line 64
    .line 65
    invoke-interface {p0, v0}, Ljava/util/Map;->remove(Ljava/lang/Object;)Ljava/lang/Object;

    .line 66
    .line 67
    .line 68
    invoke-virtual {p1}, Lcom/dsh/mobile/TaskKeepAliveService$TargetConfig;->getDeviceId()Ljava/lang/String;

    .line 69
    .line 70
    .line 71
    move-result-object p0

    .line 72
    new-instance p1, Ljava/lang/StringBuilder;

    .line 73
    .line 74
    const-string p2, "target dev="

    .line 75
    .line 76
    invoke-direct {p1, p2}, Ljava/lang/StringBuilder;-><init>(Ljava/lang/String;)V

    .line 77
    .line 78
    .line 79
    invoke-virtual {p1, p0}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 80
    .line 81
    .line 82
    const-string p0, " \u8fde\u7eed 3 \u8f6e\u4e00\u6761\u90fd\u6ca1\u8bfb\u5230\uff0c\u6682\u505c 10 \u5206\u949f"

    .line 83
    .line 84
    invoke-virtual {p1, p0}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 85
    .line 86
    .line 87
    invoke-virtual {p1}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    .line 88
    .line 89
    .line 90
    move-result-object p0

    .line 91
    const-string p1, "DSH-TaskMonitor"

    .line 92
    .line 93
    invoke-static {p1, p0}, Landroid/util/Log;->w(Ljava/lang/String;Ljava/lang/String;)I

    .line 94
    .line 95
    .line 96
    :cond_2
    return-void
.end method

.method private final notifyAnswerProblem(Ljava/lang/String;Ljava/lang/String;Ljava/lang/String;)V
    .locals 12

    .line 1
    :try_start_0
    const-string v0, "notification"

    .line 2
    .line 3
    invoke-virtual {p0, v0}, Landroid/content/Context;->getSystemService(Ljava/lang/String;)Ljava/lang/Object;

    .line 4
    .line 5
    .line 6
    move-result-object v0

    .line 7
    invoke-virtual {v0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 8
    .line 9
    .line 10
    check-cast v0, Landroid/app/NotificationManager;

    .line 11
    .line 12
    sget-object v1, Lcom/dsh/mobile/TaskKeepAliveService;->Companion:Lcom/dsh/mobile/TaskKeepAliveService$Companion;

    .line 13
    .line 14
    new-instance v2, Ljava/lang/StringBuilder;

    .line 15
    .line 16
    invoke-direct {v2}, Ljava/lang/StringBuilder;-><init>()V

    .line 17
    .line 18
    .line 19
    invoke-virtual {v2, p1}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 20
    .line 21
    .line 22
    const-string v3, ":"

    .line 23
    .line 24
    invoke-virtual {v2, v3}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 25
    .line 26
    .line 27
    invoke-virtual {v2, p2}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 28
    .line 29
    .line 30
    const-string v3, ":pending"

    .line 31
    .line 32
    invoke-virtual {v2, v3}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 33
    .line 34
    .line 35
    invoke-virtual {v2}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    .line 36
    .line 37
    .line 38
    move-result-object v2

    .line 39
    invoke-static {v1, v2}, Lcom/dsh/mobile/TaskKeepAliveService$Companion;->access$notificationSlot(Lcom/dsh/mobile/TaskKeepAliveService$Companion;Ljava/lang/String;)I

    .line 40
    .line 41
    .line 42
    move-result v1

    .line 43
    invoke-virtual {v0}, Landroid/app/NotificationManager;->getActiveNotifications()[Landroid/service/notification/StatusBarNotification;

    .line 44
    .line 45
    .line 46
    move-result-object v2

    .line 47
    invoke-virtual {v2}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 48
    .line 49
    .line 50
    array-length v3, v2

    .line 51
    const/4 v4, 0x0

    .line 52
    :goto_0
    const/4 v5, 0x0

    .line 53
    if-ge v4, v3, :cond_0

    .line 54
    .line 55
    aget-object v6, v2, v4

    .line 56
    .line 57
    invoke-virtual {v6}, Landroid/service/notification/StatusBarNotification;->getId()I

    .line 58
    .line 59
    .line 60
    move-result v7

    .line 61
    if-eq v7, v1, :cond_1

    .line 62
    .line 63
    add-int/lit8 v4, v4, 0x1

    .line 64
    .line 65
    goto :goto_0

    .line 66
    :cond_0
    move-object v6, v5

    .line 67
    :cond_1
    if-eqz v6, :cond_2

    .line 68
    .line 69
    invoke-virtual {v6}, Landroid/service/notification/StatusBarNotification;->getNotification()Landroid/app/Notification;

    .line 70
    .line 71
    .line 72
    move-result-object v5

    .line 73
    :cond_2
    if-nez v5, :cond_3

    .line 74
    .line 75
    sget-object v6, Lcom/dsh/mobile/TaskKeepAliveService;->Companion:Lcom/dsh/mobile/TaskKeepAliveService$Companion;

    .line 76
    .line 77
    invoke-virtual {v6, p0}, Lcom/dsh/mobile/TaskKeepAliveService$Companion;->l10n$com_dsh_mobile_app_directRelease(Landroid/content/Context;)Landroid/content/Context;

    .line 78
    .line 79
    .line 80
    move-result-object p1

    .line 81
    sget v0, Lcom/dsh/mobile/R$string;->notify_pending_title:I

    .line 82
    .line 83
    invoke-virtual {p1, v0}, Landroid/content/Context;->getString(I)Ljava/lang/String;

    .line 84
    .line 85
    .line 86
    move-result-object v8

    .line 87
    invoke-virtual {v8}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 88
    .line 89
    .line 90
    const-string v11, ""

    .line 91
    .line 92
    move-object v7, p0

    .line 93
    move-object v10, p2

    .line 94
    move-object v9, p3

    .line 95
    invoke-virtual/range {v6 .. v11}, Lcom/dsh/mobile/TaskKeepAliveService$Companion;->notifyDone(Landroid/content/Context;Ljava/lang/String;Ljava/lang/String;Ljava/lang/String;Ljava/lang/String;)Z

    .line 96
    .line 97
    .line 98
    return-void

    .line 99
    :cond_3
    move-object v7, p0

    .line 100
    move-object v10, p2

    .line 101
    move-object v9, p3

    .line 102
    invoke-static {v7, v5}, Landroid/app/Notification$Builder;->recoverBuilder(Landroid/content/Context;Landroid/app/Notification;)Landroid/app/Notification$Builder;

    .line 103
    .line 104
    .line 105
    move-result-object p0

    .line 106
    invoke-virtual {p0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 107
    .line 108
    .line 109
    invoke-virtual {p0, v9}, Landroid/app/Notification$Builder;->setContentText(Ljava/lang/CharSequence;)Landroid/app/Notification$Builder;

    .line 110
    .line 111
    .line 112
    const/4 p2, 0x1

    .line 113
    invoke-virtual {p0, p2}, Landroid/app/Notification$Builder;->setOnlyAlertOnce(Z)Landroid/app/Notification$Builder;

    .line 114
    .line 115
    .line 116
    sget-object p3, Lcom/dsh/mobile/TaskKeepAliveService;->Companion:Lcom/dsh/mobile/TaskKeepAliveService$Companion;

    .line 117
    .line 118
    invoke-static {p3, p1}, Lcom/dsh/mobile/TaskKeepAliveService$Companion;->access$groupKey(Lcom/dsh/mobile/TaskKeepAliveService$Companion;Ljava/lang/String;)Ljava/lang/String;

    .line 119
    .line 120
    .line 121
    move-result-object p1

    .line 122
    invoke-virtual {p0, p1}, Landroid/app/Notification$Builder;->setGroup(Ljava/lang/String;)Landroid/app/Notification$Builder;

    .line 123
    .line 124
    .line 125
    invoke-virtual {p0, p2}, Landroid/app/Notification$Builder;->setAutoCancel(Z)Landroid/app/Notification$Builder;

    .line 126
    .line 127
    .line 128
    invoke-virtual {p0}, Landroid/app/Notification$Builder;->build()Landroid/app/Notification;

    .line 129
    .line 130
    .line 131
    move-result-object p0

    .line 132
    invoke-virtual {v0, v1, p0}, Landroid/app/NotificationManager;->notify(ILandroid/app/Notification;)V

    .line 133
    .line 134
    .line 135
    const/16 p0, 0x8

    .line 136
    .line 137
    invoke-static {p0, v10}, Lrq2;->Q(ILjava/lang/String;)Ljava/lang/String;

    .line 138
    .line 139
    .line 140
    move-result-object p0

    .line 141
    new-instance p1, Ljava/lang/StringBuilder;

    .line 142
    .line 143
    invoke-direct {p1}, Ljava/lang/StringBuilder;-><init>()V

    .line 144
    .line 145
    .line 146
    const-string p2, "\u4f5c\u7b54\u6ca1\u9001\u51fa\u53bb\uff1a\u5df2\u628a\u63d0\u793a\u5199\u5728\u539f\u901a\u77e5\u4e0a \u4f1a\u8bdd="

    .line 147
    .line 148
    invoke-virtual {p1, p2}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 149
    .line 150
    .line 151
    invoke-virtual {p1, p0}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 152
    .line 153
    .line 154
    invoke-virtual {p1}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    .line 155
    .line 156
    .line 157
    move-result-object p0

    .line 158
    invoke-static {p0}, Lcom/dsh/mobile/TaskKeepAliveServiceKt;->access$notifyDebugNote(Ljava/lang/String;)V
    :try_end_0
    .catchall {:try_start_0 .. :try_end_0} :catchall_0

    .line 159
    .line 160
    .line 161
    return-void

    .line 162
    :catchall_0
    move-exception v0

    .line 163
    move-object p0, v0

    .line 164
    invoke-virtual {p0}, Ljava/lang/Throwable;->getMessage()Ljava/lang/String;

    .line 165
    .line 166
    .line 167
    move-result-object p0

    .line 168
    const-string p1, "answer feedback failed: "

    .line 169
    .line 170
    const-string p2, "DSH-TaskMonitor"

    .line 171
    .line 172
    invoke-static {p1, p0, p2}, Lc70;->u(Ljava/lang/String;Ljava/lang/String;Ljava/lang/String;)V

    .line 173
    .line 174
    .line 175
    return-void
.end method

.method public static synthetic o()Ljava/lang/reflect/Method;
    .locals 1

    .line 1
    invoke-static {}, Lcom/dsh/mobile/TaskKeepAliveService;->promotedCanPostMethod_delegate$lambda$0()Ljava/lang/reflect/Method;

    .line 2
    .line 3
    .line 4
    move-result-object v0

    .line 5
    return-object v0
.end method

.method private final observeItems(Lcom/dsh/mobile/TaskKeepAliveService$TargetConfig;Lorg/json/JSONArray;Ljava/util/Map;Ljava/util/Map;Ljava/util/Map;Ljava/util/Map;Ljava/util/Map;Ljava/util/Map;Ljava/util/Map;Ljava/util/List;Ljava/util/Set;Ljava/util/Set;)Z
    .locals 40
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "(",
            "Lcom/dsh/mobile/TaskKeepAliveService$TargetConfig;",
            "Lorg/json/JSONArray;",
            "Ljava/util/Map<",
            "Ljava/lang/String;",
            "Lcom/dsh/mobile/TaskKeepAliveService$SessionState;",
            ">;",
            "Ljava/util/Map<",
            "Ljava/lang/String;",
            "Ljava/lang/Long;",
            ">;",
            "Ljava/util/Map<",
            "Ljava/lang/String;",
            "Ljava/lang/Long;",
            ">;",
            "Ljava/util/Map<",
            "Ljava/lang/String;",
            "Lcom/dsh/mobile/TaskKeepAliveService$SessionState;",
            ">;",
            "Ljava/util/Map<",
            "Ljava/lang/String;",
            "Ljava/lang/Long;",
            ">;",
            "Ljava/util/Map<",
            "Ljava/lang/String;",
            "Ljava/lang/Long;",
            ">;",
            "Ljava/util/Map<",
            "Ljava/lang/String;",
            "Lcom/dsh/mobile/TaskKeepAliveService$PendingCard;",
            ">;",
            "Ljava/util/List<",
            "Lcom/dsh/mobile/TaskKeepAliveService$MonitorEvent;",
            ">;",
            "Ljava/util/Set<",
            "Ljava/lang/String;",
            ">;",
            "Ljava/util/Set<",
            "Ljava/lang/String;",
            ">;)Z"
        }
    .end annotation

    move-object/from16 v0, p10

    .line 1
    invoke-virtual/range {p2 .. p2}, Lorg/json/JSONArray;->length()I

    move-result v1

    const/4 v2, 0x0

    move v3, v2

    move v4, v3

    :goto_0
    if-ge v3, v1, :cond_3b

    move-object/from16 v5, p2

    .line 2
    invoke-virtual {v5, v3}, Lorg/json/JSONArray;->optJSONObject(I)Lorg/json/JSONObject;

    move-result-object v6

    if-eqz v6, :cond_3a

    .line 3
    const-string v7, "origin"

    invoke-virtual {v6, v7}, Lorg/json/JSONObject;->optString(Ljava/lang/String;)Ljava/lang/String;

    move-result-object v7

    const-string v8, "subagent"

    invoke-static {v7, v8}, Lag1;->b(Ljava/lang/Object;Ljava/lang/Object;)Z

    move-result v7

    if-nez v7, :cond_3a

    .line 4
    const-string v7, "sessionId"

    invoke-virtual {v6, v7}, Lorg/json/JSONObject;->optString(Ljava/lang/String;)Ljava/lang/String;

    move-result-object v11

    .line 5
    invoke-virtual {v11}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    invoke-static {v11}, Lrq2;->x(Ljava/lang/CharSequence;)Z

    move-result v7

    if-nez v7, :cond_3a

    .line 6
    const-string v7, "workspaceId"

    invoke-virtual {v6, v7}, Lorg/json/JSONObject;->optString(Ljava/lang/String;)Ljava/lang/String;

    move-result-object v15

    move-object/from16 v7, p1

    .line 7
    invoke-virtual {v7, v11}, Lcom/dsh/mobile/TaskKeepAliveService$TargetConfig;->key(Ljava/lang/String;)Ljava/lang/String;

    move-result-object v8

    move-object/from16 v9, p3

    .line 8
    invoke-interface {v9, v8}, Ljava/util/Map;->get(Ljava/lang/Object;)Ljava/lang/Object;

    move-result-object v10

    check-cast v10, Lcom/dsh/mobile/TaskKeepAliveService$SessionState;

    .line 9
    const-string v12, "running"

    invoke-virtual {v6, v12, v2}, Lorg/json/JSONObject;->optBoolean(Ljava/lang/String;Z)Z

    move-result v13

    .line 10
    const-string v12, "completed"

    invoke-virtual {v6, v12}, Lorg/json/JSONObject;->has(Ljava/lang/String;)Z

    move-result v25

    const/4 v14, 0x1

    if-eqz v25, :cond_0

    .line 11
    invoke-virtual {v6, v12, v2}, Lorg/json/JSONObject;->optBoolean(Ljava/lang/String;Z)Z

    move-result v16

    if-eqz v16, :cond_0

    move/from16 v16, v14

    goto :goto_1

    :cond_0
    move/from16 v16, v14

    move v14, v2

    .line 12
    :goto_1
    const-string v2, "lastTurnError"

    invoke-virtual {v6, v2}, Lorg/json/JSONObject;->isNull(Ljava/lang/String;)Z

    move-result v17

    const/16 v26, 0x0

    if-eqz v17, :cond_1

    move-object/from16 v2, v26

    :goto_2
    move/from16 v27, v1

    goto :goto_3

    :cond_1
    invoke-virtual {v6, v2}, Lorg/json/JSONObject;->optJSONObject(Ljava/lang/String;)Lorg/json/JSONObject;

    move-result-object v2

    goto :goto_2

    .line 13
    :goto_3
    const-string v1, "turn"

    move/from16 v28, v3

    move/from16 v17, v4

    const-wide/16 v3, 0x0

    if-eqz v2, :cond_2

    invoke-virtual {v2, v1}, Lorg/json/JSONObject;->optLong(Ljava/lang/String;)J

    move-result-wide v18

    invoke-static/range {v18 .. v19}, Ljava/lang/Long;->valueOf(J)Ljava/lang/Long;

    move-result-object v18

    invoke-virtual/range {v18 .. v18}, Ljava/lang/Number;->longValue()J

    move-result-wide v19

    cmp-long v19, v19, v3

    if-lez v19, :cond_2

    move-wide/from16 v29, v3

    goto :goto_4

    :cond_2
    move-wide/from16 v29, v3

    move-object/from16 v18, v26

    .line 14
    :goto_4
    const-string v3, "pendingInteraction"

    invoke-virtual {v6, v3}, Lorg/json/JSONObject;->isNull(Ljava/lang/String;)Z

    move-result v4

    if-nez v4, :cond_3

    .line 15
    invoke-virtual {v6, v3}, Lorg/json/JSONObject;->optString(Ljava/lang/String;)Ljava/lang/String;

    move-result-object v3

    invoke-virtual {v3}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    invoke-static {v3}, Lrq2;->x(Ljava/lang/CharSequence;)Z

    move-result v4

    if-eqz v4, :cond_4

    :cond_3
    move-object/from16 v3, v26

    .line 16
    :cond_4
    const-string v4, "pendingCard"

    invoke-virtual {v6, v4}, Lorg/json/JSONObject;->has(Ljava/lang/String;)Z

    move-result v19

    if-eqz v19, :cond_6

    .line 17
    invoke-virtual {v6, v4}, Lorg/json/JSONObject;->isNull(Ljava/lang/String;)Z

    move-result v17

    if-nez v17, :cond_5

    invoke-virtual {v6, v4}, Lorg/json/JSONObject;->optJSONObject(Ljava/lang/String;)Lorg/json/JSONObject;

    move-result-object v4

    if-eqz v4, :cond_5

    invoke-virtual {v4}, Lorg/json/JSONObject;->toString()Ljava/lang/String;

    move-result-object v4

    move-object/from16 v19, v3

    goto :goto_5

    :cond_5
    move-object/from16 v19, v3

    move-object/from16 v4, v26

    .line 18
    :goto_5
    new-instance v3, Lcom/dsh/mobile/TaskKeepAliveService$PendingCard;

    invoke-virtual {v7}, Lcom/dsh/mobile/TaskKeepAliveService$TargetConfig;->getScope()Ljava/lang/String;

    move-result-object v5

    invoke-direct {v3, v5, v11, v4}, Lcom/dsh/mobile/TaskKeepAliveService$PendingCard;-><init>(Ljava/lang/String;Ljava/lang/String;Ljava/lang/String;)V

    move-object/from16 v4, p9

    invoke-interface {v4, v8, v3}, Ljava/util/Map;->put(Ljava/lang/Object;Ljava/lang/Object;)Ljava/lang/Object;

    move/from16 v3, v16

    goto :goto_6

    :cond_6
    move-object/from16 v19, v3

    move/from16 v3, v17

    .line 19
    :goto_6
    const-string v5, "title"

    invoke-virtual {v6, v5}, Lorg/json/JSONObject;->optString(Ljava/lang/String;)Ljava/lang/String;

    move-result-object v5

    invoke-virtual {v5}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    invoke-static {v5}, Lrq2;->R(Ljava/lang/CharSequence;)Ljava/lang/CharSequence;

    move-result-object v5

    invoke-virtual {v5}, Ljava/lang/Object;->toString()Ljava/lang/String;

    move-result-object v17

    .line 20
    const-string v5, "lastTurn"

    invoke-virtual {v6, v5}, Lorg/json/JSONObject;->isNull(Ljava/lang/String;)Z

    move-result v20

    if-eqz v20, :cond_7

    move-object/from16 v5, v26

    goto :goto_7

    :cond_7
    invoke-virtual {v6, v5}, Lorg/json/JSONObject;->optJSONObject(Ljava/lang/String;)Lorg/json/JSONObject;

    move-result-object v5

    :goto_7
    if-eqz v5, :cond_8

    .line 21
    invoke-virtual {v5, v1}, Lorg/json/JSONObject;->optLong(Ljava/lang/String;)J

    move-result-wide v20

    invoke-static/range {v20 .. v21}, Ljava/lang/Long;->valueOf(J)Ljava/lang/Long;

    move-result-object v1

    invoke-virtual {v1}, Ljava/lang/Number;->longValue()J

    move-result-wide v20

    cmp-long v20, v20, v29

    if-gtz v20, :cond_9

    :cond_8
    move-object/from16 v1, v26

    :cond_9
    move-object/from16 v20, v1

    if-eqz v5, :cond_a

    .line 22
    const-string v1, "status"

    invoke-virtual {v5, v1}, Lorg/json/JSONObject;->optString(Ljava/lang/String;)Ljava/lang/String;

    move-result-object v1

    if-eqz v1, :cond_a

    invoke-static {v1}, Lrq2;->x(Ljava/lang/CharSequence;)Z

    move-result v21

    if-nez v21, :cond_a

    move/from16 v31, v3

    goto :goto_8

    :cond_a
    move/from16 v31, v3

    move-object/from16 v1, v26

    .line 23
    :goto_8
    const-string v3, "lastMessage"

    invoke-virtual {v6, v3}, Lorg/json/JSONObject;->isNull(Ljava/lang/String;)Z

    move-result v21

    if-eqz v21, :cond_b

    move-object/from16 v3, v26

    :goto_9
    move-object/from16 v6, p0

    goto :goto_a

    :cond_b
    invoke-virtual {v6, v3}, Lorg/json/JSONObject;->optJSONObject(Ljava/lang/String;)Lorg/json/JSONObject;

    move-result-object v3

    goto :goto_9

    :goto_a
    invoke-direct {v6, v3}, Lcom/dsh/mobile/TaskKeepAliveService;->bannerDetailOf(Lorg/json/JSONObject;)Ljava/lang/String;

    move-result-object v3

    move-object/from16 v32, v3

    .line 24
    const-string v3, "readAt"

    const-string v4, "endedAt"

    move-wide/from16 v6, v29

    if-eqz v5, :cond_c

    invoke-virtual {v5, v4, v6, v7}, Lorg/json/JSONObject;->optLong(Ljava/lang/String;J)J

    move-result-wide v29

    .line 25
    invoke-virtual {v5, v3, v6, v7}, Lorg/json/JSONObject;->optLong(Ljava/lang/String;J)J

    move-result-wide v21

    move-wide/from16 v23, v29

    goto :goto_b

    :cond_c
    move-wide/from16 v21, v6

    move-wide/from16 v23, v21

    .line 26
    :goto_b
    invoke-virtual/range {p1 .. p1}, Lcom/dsh/mobile/TaskKeepAliveService$TargetConfig;->getClockSkewMs()J

    move-result-wide v29

    add-long v29, v29, v23

    invoke-static/range {v29 .. v30}, Ljava/lang/Long;->valueOf(J)Ljava/lang/Long;

    move-result-object v33

    cmp-long v34, v23, v6

    if-gtz v34, :cond_d

    move-object/from16 v33, v26

    :cond_d
    if-eqz v33, :cond_e

    invoke-virtual/range {v33 .. v33}, Ljava/lang/Long;->longValue()J

    move-result-wide v6

    move-wide/from16 v35, v23

    move-wide/from16 v23, v6

    goto :goto_c

    :cond_e
    move-wide/from16 v35, v23

    const-wide/16 v23, 0x0

    .line 27
    :goto_c
    const-string v6, "failed"

    if-eqz v18, :cond_11

    if-eqz v5, :cond_f

    .line 28
    invoke-static {v1, v6}, Lag1;->b(Ljava/lang/Object;Ljava/lang/Object;)Z

    move-result v7

    if-eqz v7, :cond_11

    if-lez v34, :cond_11

    cmp-long v7, v21, v35

    if-gez v7, :cond_11

    .line 29
    invoke-virtual/range {p1 .. p1}, Lcom/dsh/mobile/TaskKeepAliveService$TargetConfig;->getClockSkewMs()J

    move-result-wide v21

    add-long v21, v21, v35

    :goto_d
    move-object v7, v12

    goto :goto_e

    :cond_f
    if-eqz v10, :cond_10

    .line 30
    invoke-virtual {v10}, Lcom/dsh/mobile/TaskKeepAliveService$SessionState;->getFailureTurn()Ljava/lang/Long;

    move-result-object v7

    invoke-virtual/range {v18 .. v18}, Ljava/lang/Long;->longValue()J

    move-result-wide v21

    if-eqz v7, :cond_10

    invoke-virtual {v7}, Ljava/lang/Long;->longValue()J

    move-result-wide v33

    cmp-long v7, v33, v21

    if-nez v7, :cond_10

    invoke-virtual {v10}, Lcom/dsh/mobile/TaskKeepAliveService$SessionState;->getFailureAt()J

    move-result-wide v21

    goto :goto_d

    :cond_10
    if-eqz v10, :cond_11

    .line 31
    invoke-static {}, Ljava/lang/System;->currentTimeMillis()J

    move-result-wide v21

    goto :goto_d

    :cond_11
    move-object v7, v12

    const-wide/16 v21, 0x0

    .line 32
    :goto_e
    new-instance v12, Lcom/dsh/mobile/TaskKeepAliveService$SessionState;

    invoke-virtual {v15}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    move-object/from16 v39, v20

    move-object/from16 v20, v1

    move-object/from16 v16, v19

    move-object/from16 v19, v39

    move-object/from16 v39, v18

    move-object/from16 v18, v15

    move-object/from16 v15, v39

    invoke-direct/range {v12 .. v24}, Lcom/dsh/mobile/TaskKeepAliveService$SessionState;-><init>(ZZLjava/lang/Long;Ljava/lang/String;Ljava/lang/String;Ljava/lang/String;Ljava/lang/Long;Ljava/lang/String;JJ)V

    move-object/from16 v1, v18

    move-object/from16 v18, v15

    move-object v15, v1

    move-object v9, v12

    move-object/from16 v12, v16

    move-object/from16 v1, v19

    move-object/from16 v19, v2

    move-object/from16 v2, v20

    move-object/from16 v20, v6

    move-object/from16 v21, v7

    const-wide/16 v6, 0x0

    if-eqz v5, :cond_12

    .line 33
    invoke-virtual {v5, v4, v6, v7}, Lorg/json/JSONObject;->optLong(Ljava/lang/String;J)J

    move-result-wide v29

    .line 34
    invoke-virtual {v5, v3, v6, v7}, Lorg/json/JSONObject;->optLong(Ljava/lang/String;J)J

    move-result-wide v3

    move-wide/from16 v22, v29

    goto :goto_f

    :cond_12
    move-wide v3, v6

    move-wide/from16 v22, v3

    :goto_f
    cmp-long v24, v22, v6

    if-lez v24, :cond_13

    cmp-long v3, v3, v22

    if-ltz v3, :cond_13

    move-object/from16 v3, p11

    .line 35
    invoke-interface {v3, v8}, Ljava/util/Collection;->add(Ljava/lang/Object;)Z

    :cond_13
    if-eqz v5, :cond_14

    if-eqz v2, :cond_14

    .line 36
    invoke-virtual/range {p1 .. p1}, Lcom/dsh/mobile/TaskKeepAliveService$TargetConfig;->getClockSkewMs()J

    move-result-wide v6

    add-long v6, v6, v22

    invoke-static {}, Ljava/lang/System;->currentTimeMillis()J

    move-result-wide v33

    const-wide/32 v35, 0x927c0

    sub-long v33, v33, v35

    cmp-long v4, v6, v33

    if-ltz v4, :cond_14

    const/4 v4, 0x1

    :goto_10
    move-object/from16 v6, p4

    goto :goto_11

    :cond_14
    const/4 v4, 0x0

    goto :goto_10

    .line 37
    :goto_11
    invoke-interface {v6, v8}, Ljava/util/Map;->get(Ljava/lang/Object;)Ljava/lang/Object;

    move-result-object v7

    check-cast v7, Ljava/lang/Long;

    move-object/from16 v3, p5

    .line 38
    invoke-interface {v3, v8}, Ljava/util/Map;->get(Ljava/lang/Object;)Ljava/lang/Object;

    move-result-object v33

    check-cast v33, Ljava/lang/Long;

    if-eqz v1, :cond_15

    if-eqz v7, :cond_15

    .line 39
    invoke-virtual {v1}, Ljava/lang/Long;->longValue()J

    move-result-wide v34

    invoke-virtual {v7}, Ljava/lang/Long;->longValue()J

    move-result-wide v36

    cmp-long v34, v34, v36

    if-gtz v34, :cond_15

    if-lez v24, :cond_15

    if-eqz v33, :cond_15

    .line 40
    invoke-virtual/range {v33 .. v33}, Ljava/lang/Long;->longValue()J

    move-result-wide v34

    const-wide/16 v29, 0x0

    cmp-long v29, v34, v29

    if-lez v29, :cond_15

    invoke-virtual/range {v33 .. v33}, Ljava/lang/Long;->longValue()J

    move-result-wide v29

    cmp-long v29, v22, v29

    if-lez v29, :cond_15

    const/16 v29, 0x1

    goto :goto_12

    :cond_15
    const/16 v29, 0x0

    :goto_12
    if-eqz v1, :cond_16

    if-eqz v7, :cond_16

    .line 41
    invoke-virtual {v1}, Ljava/lang/Long;->longValue()J

    move-result-wide v33

    invoke-virtual {v7}, Ljava/lang/Long;->longValue()J

    move-result-wide v35

    cmp-long v30, v33, v35

    if-gtz v30, :cond_16

    if-nez v29, :cond_16

    const/16 v30, 0x1

    goto :goto_13

    :cond_16
    const/16 v30, 0x0

    :goto_13
    if-eqz v1, :cond_18

    if-eqz v7, :cond_17

    .line 42
    invoke-virtual {v1}, Ljava/lang/Long;->longValue()J

    move-result-wide v33

    invoke-virtual {v7}, Ljava/lang/Long;->longValue()J

    move-result-wide v35

    cmp-long v33, v33, v35

    if-gtz v33, :cond_17

    if-eqz v29, :cond_18

    :cond_17
    move-object/from16 v3, p7

    .line 43
    invoke-interface {v3, v8, v1}, Ljava/util/Map;->put(Ljava/lang/Object;Ljava/lang/Object;)Ljava/lang/Object;

    if-lez v24, :cond_18

    .line 44
    invoke-static/range {v22 .. v23}, Ljava/lang/Long;->valueOf(J)Ljava/lang/Long;

    move-result-object v3

    move-object/from16 v6, p8

    invoke-interface {v6, v8, v3}, Ljava/util/Map;->put(Ljava/lang/Object;Ljava/lang/Object;)Ljava/lang/Object;

    .line 45
    :cond_18
    invoke-virtual {v9, v10}, Lcom/dsh/mobile/TaskKeepAliveService$SessionState;->equals(Ljava/lang/Object;)Z

    move-result v3

    if-nez v3, :cond_1a

    const/16 v3, 0x1c

    .line 46
    invoke-static {v3, v8}, Lrq2;->Q(ILjava/lang/String;)Ljava/lang/String;

    move-result-object v3

    if-eqz v10, :cond_19

    invoke-virtual {v10}, Lcom/dsh/mobile/TaskKeepAliveService$SessionState;->getRunning()Z

    move-result v33

    invoke-static/range {v33 .. v33}, Ljava/lang/Boolean;->valueOf(Z)Ljava/lang/Boolean;

    move-result-object v33

    invoke-virtual {v10}, Lcom/dsh/mobile/TaskKeepAliveService$SessionState;->getCompleted()Z

    move-result v34

    invoke-static/range {v34 .. v34}, Ljava/lang/Boolean;->valueOf(Z)Ljava/lang/Boolean;

    move-result-object v34

    invoke-virtual {v10}, Lcom/dsh/mobile/TaskKeepAliveService$SessionState;->getLastTurn()Ljava/lang/Long;

    move-result-object v35

    move-object/from16 v6, v33

    move-object/from16 v33, v7

    move-object/from16 v7, v34

    move-object/from16 v34, v10

    move-object/from16 v10, v35

    :goto_14
    move-object/from16 v35, v11

    goto :goto_15

    :cond_19
    move-object/from16 v33, v7

    move-object/from16 v34, v10

    move-object/from16 v6, v26

    move-object v7, v6

    move-object v10, v7

    goto :goto_14

    :goto_15
    new-instance v11, Ljava/lang/StringBuilder;

    move-object/from16 v36, v15

    const-string v15, "\u89c2\u6d4b "

    invoke-direct {v11, v15}, Ljava/lang/StringBuilder;-><init>(Ljava/lang/String;)V

    invoke-virtual {v11, v3}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    const-string v3, " run="

    invoke-virtual {v11, v3}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    invoke-virtual {v11, v13}, Ljava/lang/StringBuilder;->append(Z)Ljava/lang/StringBuilder;

    const-string v3, " comp="

    invoke-virtual {v11, v3}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    invoke-virtual {v11, v14}, Ljava/lang/StringBuilder;->append(Z)Ljava/lang/StringBuilder;

    const-string v3, " turn="

    invoke-virtual {v11, v3}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    invoke-virtual {v11, v1}, Ljava/lang/StringBuilder;->append(Ljava/lang/Object;)Ljava/lang/StringBuilder;

    const-string v3, "/"

    invoke-virtual {v11, v3}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    invoke-virtual {v11, v2}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    const-string v15, " fresh="

    invoke-virtual {v11, v15}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    invoke-virtual {v11, v4}, Ljava/lang/StringBuilder;->append(Z)Ljava/lang/StringBuilder;

    const-string v15, " pend="

    invoke-virtual {v11, v15}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    invoke-virtual {v11, v12}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    const-string v15, " \u4e0a\u6b21="

    invoke-virtual {v11, v15}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    invoke-virtual {v11, v6}, Ljava/lang/StringBuilder;->append(Ljava/lang/Object;)Ljava/lang/StringBuilder;

    invoke-virtual {v11, v3}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    invoke-virtual {v11, v7}, Ljava/lang/StringBuilder;->append(Ljava/lang/Object;)Ljava/lang/StringBuilder;

    invoke-virtual {v11, v3}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    invoke-virtual {v11, v10}, Ljava/lang/StringBuilder;->append(Ljava/lang/Object;)Ljava/lang/StringBuilder;

    invoke-virtual {v11}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    move-result-object v3

    invoke-static {v3}, Lcom/dsh/mobile/TaskKeepAliveServiceKt;->access$notifyDebugNote(Ljava/lang/String;)V

    :goto_16
    move-object/from16 v3, p6

    goto :goto_17

    :cond_1a
    move-object/from16 v33, v7

    move-object/from16 v34, v10

    move-object/from16 v35, v11

    move-object/from16 v36, v15

    goto :goto_16

    .line 47
    :goto_17
    invoke-interface {v3, v8, v9}, Ljava/util/Map;->put(Ljava/lang/Object;Ljava/lang/Object;)Ljava/lang/Object;

    if-eqz v34, :cond_1b

    .line 48
    invoke-virtual/range {v34 .. v34}, Lcom/dsh/mobile/TaskKeepAliveService$SessionState;->getPending()Ljava/lang/String;

    move-result-object v6

    goto :goto_18

    :cond_1b
    move-object/from16 v6, v26

    :goto_18
    if-eqz v6, :cond_1c

    if-nez v12, :cond_1c

    move-object/from16 v6, p12

    invoke-interface {v6, v8}, Ljava/util/Collection;->add(Ljava/lang/Object;)Z

    :cond_1c
    if-lez v24, :cond_1d

    .line 49
    invoke-virtual/range {p1 .. p1}, Lcom/dsh/mobile/TaskKeepAliveService$TargetConfig;->getClockSkewMs()J

    move-result-wide v7

    add-long v7, v7, v22

    invoke-static {}, Ljava/lang/System;->currentTimeMillis()J

    move-result-wide v9

    const-wide/32 v37, 0x5265c00

    sub-long v9, v9, v37

    cmp-long v7, v7, v9

    if-ltz v7, :cond_1d

    const/4 v7, 0x1

    goto :goto_19

    :cond_1d
    const/4 v7, 0x0

    :goto_19
    if-eqz v1, :cond_1f

    if-eqz v33, :cond_1f

    .line 50
    invoke-virtual {v1}, Ljava/lang/Long;->longValue()J

    move-result-wide v8

    invoke-virtual/range {v33 .. v33}, Ljava/lang/Long;->longValue()J

    move-result-wide v10

    cmp-long v8, v8, v10

    if-gtz v8, :cond_1e

    if-eqz v29, :cond_1f

    :cond_1e
    if-eqz v7, :cond_1f

    const/4 v7, 0x1

    goto :goto_1a

    :cond_1f
    const/4 v7, 0x0

    .line 51
    :goto_1a
    const-string v8, "code"

    const-string v9, "message"

    if-nez v34, :cond_29

    if-nez v30, :cond_21

    if-nez v4, :cond_20

    if-eqz v7, :cond_21

    :cond_20
    move-object/from16 v10, v21

    .line 52
    invoke-static {v2, v10}, Lag1;->b(Ljava/lang/Object;Ljava/lang/Object;)Z

    move-result v1

    if-eqz v1, :cond_21

    .line 53
    new-instance v8, Lcom/dsh/mobile/TaskKeepAliveService$MonitorEvent;

    .line 54
    invoke-virtual/range {p1 .. p1}, Lcom/dsh/mobile/TaskKeepAliveService$TargetConfig;->getScope()Ljava/lang/String;

    move-result-object v9

    invoke-virtual/range {p1 .. p1}, Lcom/dsh/mobile/TaskKeepAliveService$TargetConfig;->getScope()Ljava/lang/String;

    move-result-object v10

    sget-object v12, Lcom/dsh/mobile/TaskKeepAliveService$EventKind;->COMPLETED:Lcom/dsh/mobile/TaskKeepAliveService$EventKind;

    .line 55
    invoke-static/range {v22 .. v23}, Ljava/lang/Long;->valueOf(J)Ljava/lang/Long;

    move-result-object v16

    move-object/from16 v13, v17

    move-object/from16 v14, v32

    move-object/from16 v11, v35

    move-object/from16 v15, v36

    .line 56
    invoke-direct/range {v8 .. v16}, Lcom/dsh/mobile/TaskKeepAliveService$MonitorEvent;-><init>(Ljava/lang/String;Ljava/lang/String;Ljava/lang/String;Lcom/dsh/mobile/TaskKeepAliveService$EventKind;Ljava/lang/String;Ljava/lang/String;Ljava/lang/String;Ljava/lang/Long;)V

    invoke-interface {v0, v8}, Ljava/util/Collection;->add(Ljava/lang/Object;)Z

    goto/16 :goto_22

    :cond_21
    move-object/from16 v13, v17

    move-object/from16 v11, v35

    move-object/from16 v15, v36

    if-nez v30, :cond_27

    if-nez v4, :cond_22

    if-eqz v7, :cond_27

    :cond_22
    move-object/from16 v1, v20

    .line 57
    invoke-static {v2, v1}, Lag1;->b(Ljava/lang/Object;Ljava/lang/Object;)Z

    move-result v1

    if-eqz v1, :cond_27

    if-eqz v5, :cond_24

    .line 58
    invoke-virtual {v5, v9}, Lorg/json/JSONObject;->optString(Ljava/lang/String;)Ljava/lang/String;

    move-result-object v1

    if-eqz v1, :cond_24

    invoke-static {v1}, Lrq2;->x(Ljava/lang/CharSequence;)Z

    move-result v2

    if-eqz v2, :cond_23

    move-object/from16 v1, v26

    :cond_23
    if-nez v1, :cond_25

    :cond_24
    if-eqz v5, :cond_26

    .line 59
    invoke-virtual {v5, v8}, Lorg/json/JSONObject;->optString(Ljava/lang/String;)Ljava/lang/String;

    move-result-object v1

    if-eqz v1, :cond_26

    invoke-static {v1}, Lrq2;->x(Ljava/lang/CharSequence;)Z

    move-result v2

    if-nez v2, :cond_26

    :cond_25
    move-object v14, v1

    goto :goto_1b

    :cond_26
    move-object/from16 v14, v26

    .line 60
    :goto_1b
    new-instance v8, Lcom/dsh/mobile/TaskKeepAliveService$MonitorEvent;

    .line 61
    invoke-virtual/range {p1 .. p1}, Lcom/dsh/mobile/TaskKeepAliveService$TargetConfig;->getScope()Ljava/lang/String;

    move-result-object v9

    invoke-virtual/range {p1 .. p1}, Lcom/dsh/mobile/TaskKeepAliveService$TargetConfig;->getScope()Ljava/lang/String;

    move-result-object v10

    sget-object v12, Lcom/dsh/mobile/TaskKeepAliveService$EventKind;->FAILED:Lcom/dsh/mobile/TaskKeepAliveService$EventKind;

    .line 62
    invoke-static/range {v22 .. v23}, Ljava/lang/Long;->valueOf(J)Ljava/lang/Long;

    move-result-object v16

    .line 63
    invoke-direct/range {v8 .. v16}, Lcom/dsh/mobile/TaskKeepAliveService$MonitorEvent;-><init>(Ljava/lang/String;Ljava/lang/String;Ljava/lang/String;Lcom/dsh/mobile/TaskKeepAliveService$EventKind;Ljava/lang/String;Ljava/lang/String;Ljava/lang/String;Ljava/lang/Long;)V

    invoke-interface {v0, v8}, Ljava/util/Collection;->add(Ljava/lang/Object;)Z

    goto/16 :goto_22

    :cond_27
    if-eqz v12, :cond_39

    if-nez v4, :cond_28

    if-eqz v7, :cond_39

    .line 64
    :cond_28
    new-instance v8, Lcom/dsh/mobile/TaskKeepAliveService$MonitorEvent;

    invoke-virtual/range {p1 .. p1}, Lcom/dsh/mobile/TaskKeepAliveService$TargetConfig;->getScope()Ljava/lang/String;

    move-result-object v9

    invoke-virtual/range {p1 .. p1}, Lcom/dsh/mobile/TaskKeepAliveService$TargetConfig;->getScope()Ljava/lang/String;

    move-result-object v10

    move-object v14, v12

    sget-object v12, Lcom/dsh/mobile/TaskKeepAliveService$EventKind;->PENDING:Lcom/dsh/mobile/TaskKeepAliveService$EventKind;

    const/16 v17, 0x80

    const/16 v18, 0x0

    const/16 v16, 0x0

    invoke-direct/range {v8 .. v18}, Lcom/dsh/mobile/TaskKeepAliveService$MonitorEvent;-><init>(Ljava/lang/String;Ljava/lang/String;Ljava/lang/String;Lcom/dsh/mobile/TaskKeepAliveService$EventKind;Ljava/lang/String;Ljava/lang/String;Ljava/lang/String;Ljava/lang/Long;ILkotlin/jvm/internal/DefaultConstructorMarker;)V

    invoke-interface {v0, v8}, Ljava/util/Collection;->add(Ljava/lang/Object;)Z

    goto/16 :goto_22

    :cond_29
    move-object v7, v12

    move-object/from16 v10, v21

    move-object/from16 v11, v35

    move-object/from16 v15, v36

    if-eqz v1, :cond_2a

    .line 65
    invoke-virtual/range {v34 .. v34}, Lcom/dsh/mobile/TaskKeepAliveService$SessionState;->getLastTurn()Ljava/lang/Long;

    move-result-object v12

    if-eqz v12, :cond_2a

    invoke-virtual {v1}, Ljava/lang/Long;->longValue()J

    move-result-wide v29

    invoke-virtual/range {v34 .. v34}, Lcom/dsh/mobile/TaskKeepAliveService$SessionState;->getLastTurn()Ljava/lang/Long;

    move-result-object v1

    invoke-virtual {v1}, Ljava/lang/Long;->longValue()J

    move-result-wide v35

    cmp-long v1, v29, v35

    if-gtz v1, :cond_2b

    .line 66
    :cond_2a
    invoke-virtual/range {v34 .. v34}, Lcom/dsh/mobile/TaskKeepAliveService$SessionState;->getLastTurn()Ljava/lang/Long;

    move-result-object v1

    if-nez v1, :cond_2c

    if-eqz v4, :cond_2c

    :cond_2b
    const/4 v1, 0x1

    goto :goto_1c

    :cond_2c
    const/4 v1, 0x0

    :goto_1c
    if-eqz v5, :cond_2d

    if-eqz v1, :cond_2f

    .line 67
    invoke-static {v2, v10}, Lag1;->b(Ljava/lang/Object;Ljava/lang/Object;)Z

    move-result v4

    if-eqz v4, :cond_2f

    goto :goto_1d

    :cond_2d
    if-eqz v25, :cond_2e

    if-eqz v14, :cond_2f

    .line 68
    invoke-virtual/range {v34 .. v34}, Lcom/dsh/mobile/TaskKeepAliveService$SessionState;->getCompleted()Z

    move-result v4

    const/4 v10, 0x1

    if-eq v4, v10, :cond_2f

    goto :goto_1d

    :cond_2e
    if-nez v13, :cond_2f

    .line 69
    invoke-virtual/range {v34 .. v34}, Lcom/dsh/mobile/TaskKeepAliveService$SessionState;->getRunning()Z

    move-result v4

    if-eqz v4, :cond_2f

    :goto_1d
    move-object v4, v8

    .line 70
    new-instance v8, Lcom/dsh/mobile/TaskKeepAliveService$MonitorEvent;

    move-object v10, v9

    .line 71
    invoke-virtual/range {p1 .. p1}, Lcom/dsh/mobile/TaskKeepAliveService$TargetConfig;->getScope()Ljava/lang/String;

    move-result-object v9

    move-object v12, v10

    invoke-virtual/range {p1 .. p1}, Lcom/dsh/mobile/TaskKeepAliveService$TargetConfig;->getScope()Ljava/lang/String;

    move-result-object v10

    move-object v13, v12

    sget-object v12, Lcom/dsh/mobile/TaskKeepAliveService$EventKind;->COMPLETED:Lcom/dsh/mobile/TaskKeepAliveService$EventKind;

    .line 72
    invoke-static/range {v22 .. v23}, Ljava/lang/Long;->valueOf(J)Ljava/lang/Long;

    move-result-object v16

    move-object/from16 v3, v17

    move/from16 v17, v1

    move-object v1, v13

    move-object v13, v3

    move-object/from16 v3, v20

    move-object/from16 v14, v32

    .line 73
    invoke-direct/range {v8 .. v16}, Lcom/dsh/mobile/TaskKeepAliveService$MonitorEvent;-><init>(Ljava/lang/String;Ljava/lang/String;Ljava/lang/String;Lcom/dsh/mobile/TaskKeepAliveService$EventKind;Ljava/lang/String;Ljava/lang/String;Ljava/lang/String;Ljava/lang/Long;)V

    invoke-interface {v0, v8}, Ljava/util/Collection;->add(Ljava/lang/Object;)Z

    goto :goto_1e

    :cond_2f
    move-object v4, v8

    move-object/from16 v13, v17

    move-object/from16 v3, v20

    move/from16 v17, v1

    move-object v1, v9

    :goto_1e
    if-eqz v5, :cond_32

    if-eqz v17, :cond_38

    .line 74
    invoke-static {v2, v3}, Lag1;->b(Ljava/lang/Object;Ljava/lang/Object;)Z

    move-result v2

    if-eqz v2, :cond_38

    .line 75
    invoke-virtual {v5, v1}, Lorg/json/JSONObject;->optString(Ljava/lang/String;)Ljava/lang/String;

    move-result-object v1

    invoke-virtual {v1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    invoke-static {v1}, Lrq2;->x(Ljava/lang/CharSequence;)Z

    move-result v2

    if-eqz v2, :cond_30

    move-object/from16 v1, v26

    :cond_30
    if-nez v1, :cond_31

    .line 76
    invoke-virtual {v5, v4}, Lorg/json/JSONObject;->optString(Ljava/lang/String;)Ljava/lang/String;

    move-result-object v1

    invoke-virtual {v1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    invoke-static {v1}, Lrq2;->x(Ljava/lang/CharSequence;)Z

    move-result v2

    if-eqz v2, :cond_31

    move-object/from16 v14, v26

    goto :goto_1f

    :cond_31
    move-object v14, v1

    .line 77
    :goto_1f
    new-instance v8, Lcom/dsh/mobile/TaskKeepAliveService$MonitorEvent;

    .line 78
    invoke-virtual/range {p1 .. p1}, Lcom/dsh/mobile/TaskKeepAliveService$TargetConfig;->getScope()Ljava/lang/String;

    move-result-object v9

    invoke-virtual/range {p1 .. p1}, Lcom/dsh/mobile/TaskKeepAliveService$TargetConfig;->getScope()Ljava/lang/String;

    move-result-object v10

    sget-object v12, Lcom/dsh/mobile/TaskKeepAliveService$EventKind;->FAILED:Lcom/dsh/mobile/TaskKeepAliveService$EventKind;

    .line 79
    invoke-static/range {v22 .. v23}, Ljava/lang/Long;->valueOf(J)Ljava/lang/Long;

    move-result-object v16

    .line 80
    invoke-direct/range {v8 .. v16}, Lcom/dsh/mobile/TaskKeepAliveService$MonitorEvent;-><init>(Ljava/lang/String;Ljava/lang/String;Ljava/lang/String;Lcom/dsh/mobile/TaskKeepAliveService$EventKind;Ljava/lang/String;Ljava/lang/String;Ljava/lang/String;Ljava/lang/Long;)V

    invoke-interface {v0, v8}, Ljava/util/Collection;->add(Ljava/lang/Object;)Z

    goto :goto_21

    :cond_32
    if-eqz v18, :cond_38

    .line 81
    invoke-virtual/range {v18 .. v18}, Ljava/lang/Long;->longValue()J

    move-result-wide v2

    invoke-virtual/range {v34 .. v34}, Lcom/dsh/mobile/TaskKeepAliveService$SessionState;->getFailureTurn()Ljava/lang/Long;

    move-result-object v5

    if-eqz v5, :cond_33

    invoke-virtual {v5}, Ljava/lang/Long;->longValue()J

    move-result-wide v8

    cmp-long v2, v2, v8

    if-eqz v2, :cond_38

    :cond_33
    move-object/from16 v2, v19

    if-eqz v19, :cond_35

    .line 82
    invoke-virtual {v2, v1}, Lorg/json/JSONObject;->optString(Ljava/lang/String;)Ljava/lang/String;

    move-result-object v1

    if-eqz v1, :cond_35

    invoke-static {v1}, Lrq2;->x(Ljava/lang/CharSequence;)Z

    move-result v3

    if-eqz v3, :cond_34

    move-object/from16 v1, v26

    :cond_34
    if-nez v1, :cond_36

    :cond_35
    if-eqz v2, :cond_37

    .line 83
    invoke-virtual {v2, v4}, Lorg/json/JSONObject;->optString(Ljava/lang/String;)Ljava/lang/String;

    move-result-object v1

    if-eqz v1, :cond_37

    invoke-static {v1}, Lrq2;->x(Ljava/lang/CharSequence;)Z

    move-result v2

    if-nez v2, :cond_37

    :cond_36
    move-object v14, v1

    goto :goto_20

    :cond_37
    move-object/from16 v14, v26

    .line 84
    :goto_20
    new-instance v8, Lcom/dsh/mobile/TaskKeepAliveService$MonitorEvent;

    invoke-virtual/range {p1 .. p1}, Lcom/dsh/mobile/TaskKeepAliveService$TargetConfig;->getScope()Ljava/lang/String;

    move-result-object v9

    invoke-virtual/range {p1 .. p1}, Lcom/dsh/mobile/TaskKeepAliveService$TargetConfig;->getScope()Ljava/lang/String;

    move-result-object v10

    sget-object v12, Lcom/dsh/mobile/TaskKeepAliveService$EventKind;->FAILED:Lcom/dsh/mobile/TaskKeepAliveService$EventKind;

    const/16 v17, 0x80

    const/16 v18, 0x0

    const/16 v16, 0x0

    invoke-direct/range {v8 .. v18}, Lcom/dsh/mobile/TaskKeepAliveService$MonitorEvent;-><init>(Ljava/lang/String;Ljava/lang/String;Ljava/lang/String;Lcom/dsh/mobile/TaskKeepAliveService$EventKind;Ljava/lang/String;Ljava/lang/String;Ljava/lang/String;Ljava/lang/Long;ILkotlin/jvm/internal/DefaultConstructorMarker;)V

    invoke-interface {v0, v8}, Ljava/util/Collection;->add(Ljava/lang/Object;)Z

    :cond_38
    :goto_21
    if-eqz v7, :cond_39

    .line 85
    invoke-virtual/range {v34 .. v34}, Lcom/dsh/mobile/TaskKeepAliveService$SessionState;->getPending()Ljava/lang/String;

    move-result-object v1

    .line 86
    invoke-virtual {v7, v1}, Ljava/lang/Object;->equals(Ljava/lang/Object;)Z

    move-result v1

    if-nez v1, :cond_39

    .line 87
    new-instance v8, Lcom/dsh/mobile/TaskKeepAliveService$MonitorEvent;

    invoke-virtual/range {p1 .. p1}, Lcom/dsh/mobile/TaskKeepAliveService$TargetConfig;->getScope()Ljava/lang/String;

    move-result-object v9

    invoke-virtual/range {p1 .. p1}, Lcom/dsh/mobile/TaskKeepAliveService$TargetConfig;->getScope()Ljava/lang/String;

    move-result-object v10

    sget-object v12, Lcom/dsh/mobile/TaskKeepAliveService$EventKind;->PENDING:Lcom/dsh/mobile/TaskKeepAliveService$EventKind;

    const/16 v17, 0x80

    const/16 v18, 0x0

    const/16 v16, 0x0

    move-object v14, v7

    invoke-direct/range {v8 .. v18}, Lcom/dsh/mobile/TaskKeepAliveService$MonitorEvent;-><init>(Ljava/lang/String;Ljava/lang/String;Ljava/lang/String;Lcom/dsh/mobile/TaskKeepAliveService$EventKind;Ljava/lang/String;Ljava/lang/String;Ljava/lang/String;Ljava/lang/Long;ILkotlin/jvm/internal/DefaultConstructorMarker;)V

    invoke-interface {v0, v8}, Ljava/util/Collection;->add(Ljava/lang/Object;)Z

    :cond_39
    :goto_22
    move/from16 v4, v31

    goto :goto_23

    :cond_3a
    move/from16 v27, v1

    move/from16 v28, v3

    move/from16 v17, v4

    move/from16 v4, v17

    :goto_23
    add-int/lit8 v3, v28, 0x1

    move/from16 v1, v27

    const/4 v2, 0x0

    goto/16 :goto_0

    :cond_3b
    move/from16 v17, v4

    return v17
.end method

.method private static final onStartCommand$lambda$0(Lcom/dsh/mobile/TaskKeepAliveService;ILandroid/content/Intent;Z)Ln13;
    .locals 1

    .line 1
    sget-object v0, Ln13;->a:Ln13;

    .line 2
    .line 3
    if-nez p3, :cond_0

    .line 4
    .line 5
    const-string p2, "\u6ca1\u6709\u53ef\u6062\u590d\u7684\u843d\u76d8\u914d\u7f6e\uff0c\u505c\u670d"

    .line 6
    .line 7
    invoke-static {p2}, Lcom/dsh/mobile/TaskKeepAliveServiceKt;->access$notifyDebugNote(Ljava/lang/String;)V

    .line 8
    .line 9
    .line 10
    invoke-virtual {p0, p1}, Landroid/app/Service;->stopSelfResult(I)Z

    .line 11
    .line 12
    .line 13
    return-object v0

    .line 14
    :cond_0
    if-eqz p2, :cond_1

    .line 15
    .line 16
    invoke-direct {p0, p2}, Lcom/dsh/mobile/TaskKeepAliveService;->answerPendingInteraction(Landroid/content/Intent;)V

    .line 17
    .line 18
    .line 19
    :cond_1
    return-object v0
.end method

.method private static final onStartCommand$lambda$1(Lcom/dsh/mobile/TaskKeepAliveService;IZ)Ln13;
    .locals 0

    .line 1
    if-nez p2, :cond_0

    .line 2
    .line 3
    const-string p2, "\u6ca1\u6709\u53ef\u6062\u590d\u7684\u843d\u76d8\u914d\u7f6e\uff0c\u505c\u670d"

    .line 4
    .line 5
    invoke-static {p2}, Lcom/dsh/mobile/TaskKeepAliveServiceKt;->access$notifyDebugNote(Ljava/lang/String;)V

    .line 6
    .line 7
    .line 8
    invoke-virtual {p0, p1}, Landroid/app/Service;->stopSelfResult(I)Z

    .line 9
    .line 10
    .line 11
    :cond_0
    sget-object p0, Ln13;->a:Ln13;

    .line 12
    .line 13
    return-object p0
.end method

.method private final openJson(Ljava/lang/String;Lcom/dsh/mobile/TaskKeepAliveService$TargetConfig;I)Li12;
    .locals 10
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "(",
            "Ljava/lang/String;",
            "Lcom/dsh/mobile/TaskKeepAliveService$TargetConfig;",
            "I)",
            "Li12;"
        }
    .end annotation

    .line 1
    new-instance v0, Ljava/net/URL;

    .line 2
    .line 3
    invoke-direct {v0, p1}, Ljava/net/URL;-><init>(Ljava/lang/String;)V

    .line 4
    .line 5
    .line 6
    invoke-virtual {v0}, Ljava/net/URL;->openConnection()Ljava/net/URLConnection;

    .line 7
    .line 8
    .line 9
    move-result-object v0

    .line 10
    invoke-virtual {v0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 11
    .line 12
    .line 13
    move-object v8, v0

    .line 14
    check-cast v8, Ljava/net/HttpURLConnection;

    .line 15
    .line 16
    const-string v0, "GET"

    .line 17
    .line 18
    invoke-virtual {v8, v0}, Ljava/net/HttpURLConnection;->setRequestMethod(Ljava/lang/String;)V

    .line 19
    .line 20
    .line 21
    const/16 v0, 0xfa0

    .line 22
    .line 23
    invoke-virtual {v8, v0}, Ljava/net/URLConnection;->setConnectTimeout(I)V

    .line 24
    .line 25
    .line 26
    invoke-virtual {v8, p3}, Ljava/net/URLConnection;->setReadTimeout(I)V

    .line 27
    .line 28
    .line 29
    const-string v0, "Cookie"

    .line 30
    .line 31
    invoke-virtual {p2}, Lcom/dsh/mobile/TaskKeepAliveService$TargetConfig;->getCookie()Ljava/lang/String;

    .line 32
    .line 33
    .line 34
    move-result-object v1

    .line 35
    invoke-virtual {v8, v0, v1}, Ljava/net/URLConnection;->setRequestProperty(Ljava/lang/String;Ljava/lang/String;)V

    .line 36
    .line 37
    .line 38
    invoke-virtual {p2}, Lcom/dsh/mobile/TaskKeepAliveService$TargetConfig;->getToken()Ljava/lang/String;

    .line 39
    .line 40
    .line 41
    move-result-object v0

    .line 42
    new-instance v1, Ljava/lang/StringBuilder;

    .line 43
    .line 44
    const-string v3, "Bearer "

    .line 45
    .line 46
    invoke-direct {v1, v3}, Ljava/lang/StringBuilder;-><init>(Ljava/lang/String;)V

    .line 47
    .line 48
    .line 49
    invoke-virtual {v1, v0}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 50
    .line 51
    .line 52
    invoke-virtual {v1}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    .line 53
    .line 54
    .line 55
    move-result-object v0

    .line 56
    const-string v1, "Authorization"

    .line 57
    .line 58
    invoke-virtual {v8, v1, v0}, Ljava/net/URLConnection;->setRequestProperty(Ljava/lang/String;Ljava/lang/String;)V

    .line 59
    .line 60
    .line 61
    const-string v0, "X-Dsh-Instance"

    .line 62
    .line 63
    invoke-virtual {p2}, Lcom/dsh/mobile/TaskKeepAliveService$TargetConfig;->getInstanceId()Ljava/lang/String;

    .line 64
    .line 65
    .line 66
    move-result-object v1

    .line 67
    invoke-virtual {v8, v0, v1}, Ljava/net/URLConnection;->setRequestProperty(Ljava/lang/String;Ljava/lang/String;)V

    .line 68
    .line 69
    .line 70
    invoke-virtual {p2}, Lcom/dsh/mobile/TaskKeepAliveService$TargetConfig;->getDeviceId()Ljava/lang/String;

    .line 71
    .line 72
    .line 73
    move-result-object v0

    .line 74
    invoke-static {v0}, Lrq2;->x(Ljava/lang/CharSequence;)Z

    .line 75
    .line 76
    .line 77
    move-result v1

    .line 78
    const/4 v3, 0x0

    .line 79
    if-eqz v1, :cond_0

    .line 80
    .line 81
    move-object v0, v3

    .line 82
    :cond_0
    if-eqz v0, :cond_1

    .line 83
    .line 84
    const-string v1, "X-Dsh-Device"

    .line 85
    .line 86
    invoke-virtual {v8, v1, v0}, Ljava/net/URLConnection;->setRequestProperty(Ljava/lang/String;Ljava/lang/String;)V

    .line 87
    .line 88
    .line 89
    :cond_1
    const-string v0, "Accept-Encoding"

    .line 90
    .line 91
    const-string v1, "identity"

    .line 92
    .line 93
    invoke-virtual {v8, v0, v1}, Ljava/net/URLConnection;->setRequestProperty(Ljava/lang/String;Ljava/lang/String;)V

    .line 94
    .line 95
    .line 96
    invoke-virtual {p2}, Lcom/dsh/mobile/TaskKeepAliveService$TargetConfig;->getEnvelopeKeys()Lcom/dsh/mobile/DeviceEnvelope$Keys;

    .line 97
    .line 98
    .line 99
    move-result-object v9

    .line 100
    if-nez v9, :cond_2

    .line 101
    .line 102
    new-instance v0, Li12;

    .line 103
    .line 104
    invoke-direct {v0, v8, v3}, Li12;-><init>(Ljava/lang/Object;Ljava/lang/Object;)V

    .line 105
    .line 106
    .line 107
    return-object v0

    .line 108
    :cond_2
    invoke-static {}, Ljava/lang/System;->currentTimeMillis()J

    .line 109
    .line 110
    .line 111
    move-result-wide v0

    .line 112
    invoke-virtual {p2}, Lcom/dsh/mobile/TaskKeepAliveService$TargetConfig;->getClockSkewMs()J

    .line 113
    .line 114
    .line 115
    move-result-wide v3

    .line 116
    sub-long v4, v0, v3

    .line 117
    .line 118
    sget-object v0, Lcom/dsh/mobile/DeviceEnvelope;->INSTANCE:Lcom/dsh/mobile/DeviceEnvelope;

    .line 119
    .line 120
    invoke-virtual {v0}, Lcom/dsh/mobile/DeviceEnvelope;->newNonce()Ljava/lang/String;

    .line 121
    .line 122
    .line 123
    move-result-object v6

    .line 124
    invoke-virtual {v0, p1}, Lcom/dsh/mobile/DeviceEnvelope;->signedQuery(Ljava/lang/String;)Ljava/lang/String;

    .line 125
    .line 126
    .line 127
    move-result-object v3

    .line 128
    const/4 v1, 0x0

    .line 129
    new-array v7, v1, [B

    .line 130
    .line 131
    const-string v1, "GET"

    .line 132
    .line 133
    move-object v2, p1

    .line 134
    invoke-virtual/range {v0 .. v7}, Lcom/dsh/mobile/DeviceEnvelope;->canonical(Ljava/lang/String;Ljava/lang/String;Ljava/lang/String;JLjava/lang/String;[B)Ljava/lang/String;

    .line 135
    .line 136
    .line 137
    move-result-object v1

    .line 138
    move-wide v2, v4

    .line 139
    move-object v4, v6

    .line 140
    const-string v5, "X-Dsh-Proto"

    .line 141
    .line 142
    const-string v6, "2"

    .line 143
    .line 144
    invoke-virtual {v8, v5, v6}, Ljava/net/URLConnection;->setRequestProperty(Ljava/lang/String;Ljava/lang/String;)V

    .line 145
    .line 146
    .line 147
    const-string v5, "X-Dsh-Key-Id"

    .line 148
    .line 149
    invoke-virtual {p2}, Lcom/dsh/mobile/TaskKeepAliveService$TargetConfig;->getKeyId()Ljava/lang/String;

    .line 150
    .line 151
    .line 152
    move-result-object v6

    .line 153
    invoke-virtual {v8, v5, v6}, Ljava/net/URLConnection;->setRequestProperty(Ljava/lang/String;Ljava/lang/String;)V

    .line 154
    .line 155
    .line 156
    const-string v5, "X-Dsh-Ts"

    .line 157
    .line 158
    invoke-static {v2, v3}, Ljava/lang/String;->valueOf(J)Ljava/lang/String;

    .line 159
    .line 160
    .line 161
    move-result-object v6

    .line 162
    invoke-virtual {v8, v5, v6}, Ljava/net/URLConnection;->setRequestProperty(Ljava/lang/String;Ljava/lang/String;)V

    .line 163
    .line 164
    .line 165
    const-string v5, "X-Dsh-Nonce"

    .line 166
    .line 167
    invoke-virtual {v8, v5, v4}, Ljava/net/URLConnection;->setRequestProperty(Ljava/lang/String;Ljava/lang/String;)V

    .line 168
    .line 169
    .line 170
    const-string v5, "X-Dsh-Sig"

    .line 171
    .line 172
    invoke-virtual {v0, v9, v1}, Lcom/dsh/mobile/DeviceEnvelope;->sign(Lcom/dsh/mobile/DeviceEnvelope$Keys;Ljava/lang/String;)Ljava/lang/String;

    .line 173
    .line 174
    .line 175
    move-result-object v0

    .line 176
    invoke-virtual {v8, v5, v0}, Ljava/net/URLConnection;->setRequestProperty(Ljava/lang/String;Ljava/lang/String;)V

    .line 177
    .line 178
    .line 179
    new-instance v0, Lcom/dsh/mobile/TaskKeepAliveService$RequestSeal;

    .line 180
    .line 181
    move-object v5, p1

    .line 182
    move-object v1, v9

    .line 183
    invoke-direct/range {v0 .. v5}, Lcom/dsh/mobile/TaskKeepAliveService$RequestSeal;-><init>(Lcom/dsh/mobile/DeviceEnvelope$Keys;JLjava/lang/String;Ljava/lang/String;)V

    .line 184
    .line 185
    .line 186
    new-instance v1, Li12;

    .line 187
    .line 188
    invoke-direct {v1, v8, v0}, Li12;-><init>(Ljava/lang/Object;Ljava/lang/Object;)V

    .line 189
    .line 190
    .line 191
    return-object v1
.end method

.method public static synthetic openJson$default(Lcom/dsh/mobile/TaskKeepAliveService;Ljava/lang/String;Lcom/dsh/mobile/TaskKeepAliveService$TargetConfig;IILjava/lang/Object;)Li12;
    .locals 0

    .line 1
    and-int/lit8 p4, p4, 0x4

    .line 2
    .line 3
    if-eqz p4, :cond_0

    .line 4
    .line 5
    const/16 p3, 0x2710

    .line 6
    .line 7
    :cond_0
    invoke-direct {p0, p1, p2, p3}, Lcom/dsh/mobile/TaskKeepAliveService;->openJson(Ljava/lang/String;Lcom/dsh/mobile/TaskKeepAliveService$TargetConfig;I)Li12;

    .line 8
    .line 9
    .line 10
    move-result-object p0

    .line 11
    return-object p0
.end method

.method private final outboxAcceptedBody(Lorg/json/JSONObject;Z)Z
    .locals 1

    .line 1
    const-string p0, "ok"

    .line 2
    .line 3
    invoke-virtual {p1, p0}, Lorg/json/JSONObject;->opt(Ljava/lang/String;)Ljava/lang/Object;

    .line 4
    .line 5
    .line 6
    move-result-object p0

    .line 7
    sget-object v0, Ljava/lang/Boolean;->TRUE:Ljava/lang/Boolean;

    .line 8
    .line 9
    invoke-static {p0, v0}, Lag1;->b(Ljava/lang/Object;Ljava/lang/Object;)Z

    .line 10
    .line 11
    .line 12
    move-result p0

    .line 13
    if-eqz p0, :cond_1

    .line 14
    .line 15
    if-nez p2, :cond_0

    .line 16
    .line 17
    const-string p0, "accepted"

    .line 18
    .line 19
    invoke-virtual {p1, p0}, Lorg/json/JSONObject;->opt(Ljava/lang/String;)Ljava/lang/Object;

    .line 20
    .line 21
    .line 22
    move-result-object p0

    .line 23
    invoke-static {p0, v0}, Lag1;->b(Ljava/lang/Object;Ljava/lang/Object;)Z

    .line 24
    .line 25
    .line 26
    move-result p0

    .line 27
    if-eqz p0, :cond_1

    .line 28
    .line 29
    :cond_0
    const/4 p0, 0x1

    .line 30
    return p0

    .line 31
    :cond_1
    const/4 p0, 0x0

    .line 32
    return p0
.end method

.method private final outboxCandidates(Lcom/dsh/mobile/TaskKeepAliveService$TargetConfig;)Ljava/util/List;
    .locals 10
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "(",
            "Lcom/dsh/mobile/TaskKeepAliveService$TargetConfig;",
            ")",
            "Ljava/util/List<",
            "Ljava/lang/String;",
            ">;"
        }
    .end annotation

    .line 1
    iget-object v0, p0, Lcom/dsh/mobile/TaskKeepAliveService;->outboxRoutes:Ljava/util/HashMap;

    .line 2
    .line 3
    monitor-enter v0

    .line 4
    :try_start_0
    invoke-virtual {p1}, Lcom/dsh/mobile/TaskKeepAliveService$TargetConfig;->getInstanceId()Ljava/lang/String;

    .line 5
    .line 6
    .line 7
    move-result-object v1

    .line 8
    invoke-static {v1}, Lrq2;->x(Ljava/lang/CharSequence;)Z

    .line 9
    .line 10
    .line 11
    move-result v2

    .line 12
    if-eqz v2, :cond_0

    .line 13
    .line 14
    invoke-virtual {p1}, Lcom/dsh/mobile/TaskKeepAliveService$TargetConfig;->getScope()Ljava/lang/String;

    .line 15
    .line 16
    .line 17
    move-result-object v1

    .line 18
    :cond_0
    invoke-static {}, Landroid/os/SystemClock;->elapsedRealtime()J

    .line 19
    .line 20
    .line 21
    move-result-wide v2

    .line 22
    invoke-virtual {p1}, Lcom/dsh/mobile/TaskKeepAliveService$TargetConfig;->getBaseUrls()Ljava/util/List;

    .line 23
    .line 24
    .line 25
    move-result-object p1

    .line 26
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 27
    .line 28
    .line 29
    invoke-static {p1}, Lp20;->Z(Ljava/lang/Iterable;)Ljava/util/Set;

    .line 30
    .line 31
    .line 32
    move-result-object p1

    .line 33
    invoke-static {p1}, Lp20;->W(Ljava/lang/Iterable;)Ljava/util/List;

    .line 34
    .line 35
    .line 36
    move-result-object p1

    .line 37
    new-instance v4, Ljava/util/ArrayList;

    .line 38
    .line 39
    invoke-direct {v4}, Ljava/util/ArrayList;-><init>()V

    .line 40
    .line 41
    .line 42
    invoke-interface {p1}, Ljava/lang/Iterable;->iterator()Ljava/util/Iterator;

    .line 43
    .line 44
    .line 45
    move-result-object p1

    .line 46
    :cond_1
    :goto_0
    invoke-interface {p1}, Ljava/util/Iterator;->hasNext()Z

    .line 47
    .line 48
    .line 49
    move-result v5

    .line 50
    if-eqz v5, :cond_3

    .line 51
    .line 52
    invoke-interface {p1}, Ljava/util/Iterator;->next()Ljava/lang/Object;

    .line 53
    .line 54
    .line 55
    move-result-object v5

    .line 56
    move-object v6, v5

    .line 57
    check-cast v6, Ljava/lang/String;

    .line 58
    .line 59
    iget-object v7, p0, Lcom/dsh/mobile/TaskKeepAliveService;->outboxRoutes:Ljava/util/HashMap;

    .line 60
    .line 61
    new-instance v8, Ljava/lang/StringBuilder;

    .line 62
    .line 63
    invoke-direct {v8}, Ljava/lang/StringBuilder;-><init>()V

    .line 64
    .line 65
    .line 66
    invoke-virtual {v8, v1}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 67
    .line 68
    .line 69
    const-string v9, "|"

    .line 70
    .line 71
    invoke-virtual {v8, v9}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 72
    .line 73
    .line 74
    invoke-virtual {v8, v6}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 75
    .line 76
    .line 77
    invoke-virtual {v8}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    .line 78
    .line 79
    .line 80
    move-result-object v6

    .line 81
    invoke-virtual {v7, v6}, Ljava/util/HashMap;->get(Ljava/lang/Object;)Ljava/lang/Object;

    .line 82
    .line 83
    .line 84
    move-result-object v6

    .line 85
    check-cast v6, Li12;

    .line 86
    .line 87
    if-eqz v6, :cond_2

    .line 88
    .line 89
    iget-object v6, v6, Li12;->X:Ljava/lang/Object;

    .line 90
    .line 91
    check-cast v6, Ljava/lang/Number;

    .line 92
    .line 93
    invoke-virtual {v6}, Ljava/lang/Number;->longValue()J

    .line 94
    .line 95
    .line 96
    move-result-wide v6

    .line 97
    goto :goto_1

    .line 98
    :cond_2
    const-wide/16 v6, 0x0

    .line 99
    .line 100
    :goto_1
    cmp-long v6, v6, v2

    .line 101
    .line 102
    if-gtz v6, :cond_1

    .line 103
    .line 104
    invoke-virtual {v4, v5}, Ljava/util/ArrayList;->add(Ljava/lang/Object;)Z

    .line 105
    .line 106
    .line 107
    goto :goto_0

    .line 108
    :cond_3
    new-instance p1, Lcom/dsh/mobile/TaskKeepAliveService$outboxCandidates$lambda$0$$inlined$sortedBy$1;

    .line 109
    .line 110
    invoke-direct {p1, p0, v1}, Lcom/dsh/mobile/TaskKeepAliveService$outboxCandidates$lambda$0$$inlined$sortedBy$1;-><init>(Lcom/dsh/mobile/TaskKeepAliveService;Ljava/lang/String;)V

    .line 111
    .line 112
    .line 113
    invoke-static {v4, p1}, Lp20;->Q(Ljava/util/Collection;Ljava/util/Comparator;)Ljava/util/List;

    .line 114
    .line 115
    .line 116
    move-result-object p0
    :try_end_0
    .catchall {:try_start_0 .. :try_end_0} :catchall_0

    .line 117
    monitor-exit v0

    .line 118
    return-object p0

    .line 119
    :catchall_0
    move-exception p0

    .line 120
    monitor-exit v0

    .line 121
    throw p0
.end method

.method private final outboxEntriesJson(Ljava/util/List;)Lorg/json/JSONArray;
    .locals 0
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "(",
            "Ljava/util/List<",
            "Lcom/dsh/mobile/TaskKeepAliveService$OutboxEntry;",
            ">;)",
            "Lorg/json/JSONArray;"
        }
    .end annotation

    .line 1
    sget-object p0, Lcom/dsh/mobile/TaskKeepAliveService;->Companion:Lcom/dsh/mobile/TaskKeepAliveService$Companion;

    .line 2
    .line 3
    invoke-virtual {p0, p1}, Lcom/dsh/mobile/TaskKeepAliveService$Companion;->entriesJsonOf$com_dsh_mobile_app_directRelease(Ljava/util/List;)Lorg/json/JSONArray;

    .line 4
    .line 5
    .line 6
    move-result-object p0

    .line 7
    return-object p0
.end method

.method private final outboxInflightFresh(JJ)Z
    .locals 3

    .line 1
    const-wide/16 v0, 0x0

    .line 2
    .line 3
    cmp-long p0, p1, v0

    .line 4
    .line 5
    const/4 v2, 0x0

    .line 6
    if-gtz p0, :cond_0

    .line 7
    .line 8
    return v2

    .line 9
    :cond_0
    sub-long/2addr p3, p1

    .line 10
    cmp-long p0, p3, v0

    .line 11
    .line 12
    if-ltz p0, :cond_1

    .line 13
    .line 14
    const-wide/16 p0, 0x3a98

    .line 15
    .line 16
    cmp-long p0, p3, p0

    .line 17
    .line 18
    if-gez p0, :cond_1

    .line 19
    .line 20
    const/4 p0, 0x1

    .line 21
    return p0

    .line 22
    :cond_1
    return v2
.end method

.method private final outboxResumeKey(Ljava/lang/String;I)Ljava/lang/String;
    .locals 1

    .line 1
    new-instance p0, Lorg/json/JSONArray;

    .line 2
    .line 3
    invoke-direct {p0}, Lorg/json/JSONArray;-><init>()V

    .line 4
    .line 5
    .line 6
    const-string v0, "dsh-outbox"

    .line 7
    .line 8
    invoke-virtual {p0, v0}, Lorg/json/JSONArray;->put(Ljava/lang/Object;)Lorg/json/JSONArray;

    .line 9
    .line 10
    .line 11
    move-result-object p0

    .line 12
    invoke-virtual {p0, p1}, Lorg/json/JSONArray;->put(Ljava/lang/Object;)Lorg/json/JSONArray;

    .line 13
    .line 14
    .line 15
    move-result-object p0

    .line 16
    invoke-virtual {p0, p2}, Lorg/json/JSONArray;->put(I)Lorg/json/JSONArray;

    .line 17
    .line 18
    .line 19
    move-result-object p0

    .line 20
    invoke-virtual {p0}, Lorg/json/JSONArray;->toString()Ljava/lang/String;

    .line 21
    .line 22
    .line 23
    move-result-object p0

    .line 24
    invoke-virtual {p0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 25
    .line 26
    .line 27
    return-object p0
.end method

.method public static synthetic p(Lcom/dsh/mobile/TaskKeepAliveService;Ljava/lang/String;Lcom/dsh/mobile/TaskKeepAliveService$FetchResult$Migrated;)V
    .locals 0

    .line 1
    invoke-static {p0, p1, p2}, Lcom/dsh/mobile/TaskKeepAliveService;->liveLoop$lambda$2(Lcom/dsh/mobile/TaskKeepAliveService;Ljava/lang/String;Lcom/dsh/mobile/TaskKeepAliveService$FetchResult;)V

    .line 2
    .line 3
    .line 4
    return-void
.end method

.method private final parseConfigs(Ljava/lang/String;)Lcom/dsh/mobile/TaskKeepAliveService$ParsedConfig;
    .locals 4

    .line 1
    sget-object v0, Lvk0;->W:Lvk0;

    .line 2
    .line 3
    invoke-static {p1}, Lrq2;->R(Ljava/lang/CharSequence;)Ljava/lang/CharSequence;

    .line 4
    .line 5
    .line 6
    move-result-object p1

    .line 7
    invoke-virtual {p1}, Ljava/lang/Object;->toString()Ljava/lang/String;

    .line 8
    .line 9
    .line 10
    move-result-object p1

    .line 11
    const/4 v1, 0x0

    .line 12
    :try_start_0
    const-string v2, "["

    .line 13
    .line 14
    invoke-static {p1, v2, v1}, Lzq2;->o(Ljava/lang/String;Ljava/lang/String;Z)Z

    .line 15
    .line 16
    .line 17
    move-result v2

    .line 18
    if-eqz v2, :cond_0

    .line 19
    .line 20
    new-instance v2, Lcom/dsh/mobile/TaskKeepAliveService$ParsedConfig;

    .line 21
    .line 22
    new-instance v3, Lorg/json/JSONArray;

    .line 23
    .line 24
    invoke-direct {v3, p1}, Lorg/json/JSONArray;-><init>(Ljava/lang/String;)V

    .line 25
    .line 26
    .line 27
    invoke-direct {p0, v3}, Lcom/dsh/mobile/TaskKeepAliveService;->parseTargets(Lorg/json/JSONArray;)Ljava/util/List;

    .line 28
    .line 29
    .line 30
    move-result-object p0

    .line 31
    invoke-direct {v2, p0, v0, v1}, Lcom/dsh/mobile/TaskKeepAliveService$ParsedConfig;-><init>(Ljava/util/List;Ljava/util/List;Z)V

    .line 32
    .line 33
    .line 34
    return-object v2

    .line 35
    :cond_0
    new-instance v2, Lorg/json/JSONObject;

    .line 36
    .line 37
    invoke-direct {v2, p1}, Lorg/json/JSONObject;-><init>(Ljava/lang/String;)V

    .line 38
    .line 39
    .line 40
    const-string p1, "targets"

    .line 41
    .line 42
    invoke-virtual {v2, p1}, Lorg/json/JSONObject;->optJSONArray(Ljava/lang/String;)Lorg/json/JSONArray;

    .line 43
    .line 44
    .line 45
    move-result-object p1

    .line 46
    const-string v3, "outbox"

    .line 47
    .line 48
    invoke-virtual {v2, v3}, Lorg/json/JSONObject;->optJSONObject(Ljava/lang/String;)Lorg/json/JSONObject;

    .line 49
    .line 50
    .line 51
    move-result-object v2

    .line 52
    if-eqz p1, :cond_1

    .line 53
    .line 54
    invoke-direct {p0, p1}, Lcom/dsh/mobile/TaskKeepAliveService;->parseTargets(Lorg/json/JSONArray;)Ljava/util/List;

    .line 55
    .line 56
    .line 57
    move-result-object p1

    .line 58
    if-nez p1, :cond_2

    .line 59
    .line 60
    :cond_1
    move-object p1, v0

    .line 61
    :cond_2
    if-eqz v2, :cond_3

    .line 62
    .line 63
    const-string v3, "entries"

    .line 64
    .line 65
    invoke-virtual {v2, v3}, Lorg/json/JSONObject;->optJSONArray(Ljava/lang/String;)Lorg/json/JSONArray;

    .line 66
    .line 67
    .line 68
    move-result-object v3

    .line 69
    goto :goto_0

    .line 70
    :cond_3
    const/4 v3, 0x0

    .line 71
    :goto_0
    invoke-direct {p0, v3}, Lcom/dsh/mobile/TaskKeepAliveService;->parseOutboxEntries(Lorg/json/JSONArray;)Ljava/util/List;

    .line 72
    .line 73
    .line 74
    move-result-object p0

    .line 75
    if-eqz v2, :cond_4

    .line 76
    .line 77
    const/4 v2, 0x1

    .line 78
    goto :goto_1

    .line 79
    :cond_4
    move v2, v1

    .line 80
    :goto_1
    new-instance v3, Lcom/dsh/mobile/TaskKeepAliveService$ParsedConfig;

    .line 81
    .line 82
    invoke-direct {v3, p1, p0, v2}, Lcom/dsh/mobile/TaskKeepAliveService$ParsedConfig;-><init>(Ljava/util/List;Ljava/util/List;Z)V
    :try_end_0
    .catch Ljava/lang/Exception; {:try_start_0 .. :try_end_0} :catch_0

    .line 83
    .line 84
    .line 85
    return-object v3

    .line 86
    :catch_0
    new-instance p0, Lcom/dsh/mobile/TaskKeepAliveService$ParsedConfig;

    .line 87
    .line 88
    invoke-direct {p0, v0, v0, v1}, Lcom/dsh/mobile/TaskKeepAliveService$ParsedConfig;-><init>(Ljava/util/List;Ljava/util/List;Z)V

    .line 89
    .line 90
    .line 91
    return-object p0
.end method

.method private final parseOutboxEntries(Lorg/json/JSONArray;)Ljava/util/List;
    .locals 4
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "(",
            "Lorg/json/JSONArray;",
            ")",
            "Ljava/util/List<",
            "Lcom/dsh/mobile/TaskKeepAliveService$OutboxEntry;",
            ">;"
        }
    .end annotation

    .line 1
    if-nez p1, :cond_0

    .line 2
    .line 3
    sget-object p0, Lvk0;->W:Lvk0;

    .line 4
    .line 5
    return-object p0

    .line 6
    :cond_0
    new-instance v0, Ljava/util/ArrayList;

    .line 7
    .line 8
    invoke-direct {v0}, Ljava/util/ArrayList;-><init>()V

    .line 9
    .line 10
    .line 11
    invoke-virtual {p1}, Lorg/json/JSONArray;->length()I

    .line 12
    .line 13
    .line 14
    move-result v1

    .line 15
    const/4 v2, 0x0

    .line 16
    :goto_0
    if-ge v2, v1, :cond_2

    .line 17
    .line 18
    invoke-virtual {p1, v2}, Lorg/json/JSONArray;->optJSONObject(I)Lorg/json/JSONObject;

    .line 19
    .line 20
    .line 21
    move-result-object v3

    .line 22
    if-eqz v3, :cond_1

    .line 23
    .line 24
    invoke-direct {p0, v3}, Lcom/dsh/mobile/TaskKeepAliveService;->parseOutboxEntry(Lorg/json/JSONObject;)Lcom/dsh/mobile/TaskKeepAliveService$OutboxEntry;

    .line 25
    .line 26
    .line 27
    move-result-object v3

    .line 28
    if-eqz v3, :cond_1

    .line 29
    .line 30
    invoke-virtual {v0, v3}, Ljava/util/ArrayList;->add(Ljava/lang/Object;)Z

    .line 31
    .line 32
    .line 33
    :cond_1
    add-int/lit8 v2, v2, 0x1

    .line 34
    .line 35
    goto :goto_0

    .line 36
    :cond_2
    new-instance p0, Lcom/dsh/mobile/TaskKeepAliveService$parseOutboxEntries$$inlined$sortedBy$1;

    .line 37
    .line 38
    invoke-direct {p0}, Lcom/dsh/mobile/TaskKeepAliveService$parseOutboxEntries$$inlined$sortedBy$1;-><init>()V

    .line 39
    .line 40
    .line 41
    invoke-static {v0, p0}, Lp20;->Q(Ljava/util/Collection;Ljava/util/Comparator;)Ljava/util/List;

    .line 42
    .line 43
    .line 44
    move-result-object p0

    .line 45
    invoke-static {p0}, Lp20;->T(Ljava/util/List;)Ljava/util/List;

    .line 46
    .line 47
    .line 48
    move-result-object p0

    .line 49
    return-object p0
.end method

.method private final parseOutboxEntry(Lorg/json/JSONObject;)Lcom/dsh/mobile/TaskKeepAliveService$OutboxEntry;
    .locals 27

    .line 1
    move-object/from16 v0, p1

    .line 2
    .line 3
    const-string v1, "id"

    .line 4
    .line 5
    invoke-virtual {v0, v1}, Lorg/json/JSONObject;->optString(Ljava/lang/String;)Ljava/lang/String;

    .line 6
    .line 7
    .line 8
    move-result-object v1

    .line 9
    invoke-virtual {v1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 10
    .line 11
    .line 12
    invoke-static {v1}, Lrq2;->R(Ljava/lang/CharSequence;)Ljava/lang/CharSequence;

    .line 13
    .line 14
    .line 15
    move-result-object v1

    .line 16
    invoke-virtual {v1}, Ljava/lang/Object;->toString()Ljava/lang/String;

    .line 17
    .line 18
    .line 19
    move-result-object v3

    .line 20
    const-string v1, "sessionId"

    .line 21
    .line 22
    invoke-virtual {v0, v1}, Lorg/json/JSONObject;->optString(Ljava/lang/String;)Ljava/lang/String;

    .line 23
    .line 24
    .line 25
    move-result-object v1

    .line 26
    invoke-virtual {v1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 27
    .line 28
    .line 29
    invoke-static {v1}, Lrq2;->R(Ljava/lang/CharSequence;)Ljava/lang/CharSequence;

    .line 30
    .line 31
    .line 32
    move-result-object v1

    .line 33
    invoke-virtual {v1}, Ljava/lang/Object;->toString()Ljava/lang/String;

    .line 34
    .line 35
    .line 36
    move-result-object v5

    .line 37
    invoke-interface {v3}, Ljava/lang/CharSequence;->length()I

    .line 38
    .line 39
    .line 40
    move-result v1

    .line 41
    const/4 v2, 0x0

    .line 42
    if-eqz v1, :cond_0

    .line 43
    .line 44
    invoke-interface {v5}, Ljava/lang/CharSequence;->length()I

    .line 45
    .line 46
    .line 47
    move-result v1

    .line 48
    if-nez v1, :cond_1

    .line 49
    .line 50
    :cond_0
    return-object v2

    .line 51
    :cond_1
    const-string v1, "createdAt"

    .line 52
    .line 53
    const-wide/16 v6, 0x0

    .line 54
    .line 55
    invoke-virtual {v0, v1, v6, v7}, Lorg/json/JSONObject;->optLong(Ljava/lang/String;J)J

    .line 56
    .line 57
    .line 58
    move-result-wide v14

    .line 59
    cmp-long v1, v14, v6

    .line 60
    .line 61
    if-gtz v1, :cond_2

    .line 62
    .line 63
    return-object v2

    .line 64
    :cond_2
    const-string v1, "attachments"

    .line 65
    .line 66
    invoke-virtual {v0, v1}, Lorg/json/JSONObject;->optJSONArray(Ljava/lang/String;)Lorg/json/JSONArray;

    .line 67
    .line 68
    .line 69
    move-result-object v1

    .line 70
    const/4 v4, 0x0

    .line 71
    if-eqz v1, :cond_3

    .line 72
    .line 73
    invoke-virtual {v1}, Lorg/json/JSONArray;->length()I

    .line 74
    .line 75
    .line 76
    move-result v8

    .line 77
    goto :goto_0

    .line 78
    :cond_3
    move v8, v4

    .line 79
    :goto_0
    invoke-static {v4, v8}, Lhw3;->i(II)Lof1;

    .line 80
    .line 81
    .line 82
    move-result-object v8

    .line 83
    new-instance v9, Ljava/util/ArrayList;

    .line 84
    .line 85
    const/16 v10, 0xa

    .line 86
    .line 87
    invoke-static {v8, v10}, Lr20;->m(Ljava/lang/Iterable;I)I

    .line 88
    .line 89
    .line 90
    move-result v10

    .line 91
    invoke-direct {v9, v10}, Ljava/util/ArrayList;-><init>(I)V

    .line 92
    .line 93
    .line 94
    invoke-interface {v8}, Ljava/lang/Iterable;->iterator()Ljava/util/Iterator;

    .line 95
    .line 96
    .line 97
    move-result-object v8

    .line 98
    :goto_1
    invoke-interface {v8}, Ljava/util/Iterator;->hasNext()Z

    .line 99
    .line 100
    .line 101
    move-result v10

    .line 102
    if-eqz v10, :cond_b

    .line 103
    .line 104
    move-object v10, v8

    .line 105
    check-cast v10, Lnf1;

    .line 106
    .line 107
    invoke-virtual {v10}, Lnf1;->nextInt()I

    .line 108
    .line 109
    .line 110
    move-result v10

    .line 111
    if-eqz v1, :cond_4

    .line 112
    .line 113
    invoke-virtual {v1, v10}, Lorg/json/JSONArray;->optJSONObject(I)Lorg/json/JSONObject;

    .line 114
    .line 115
    .line 116
    move-result-object v10

    .line 117
    goto :goto_2

    .line 118
    :cond_4
    move-object v10, v2

    .line 119
    :goto_2
    new-instance v11, Lcom/dsh/mobile/TaskKeepAliveService$OutboxAttachment;

    .line 120
    .line 121
    if-eqz v10, :cond_5

    .line 122
    .line 123
    const-string v12, "mediaType"

    .line 124
    .line 125
    invoke-virtual {v10, v12}, Lorg/json/JSONObject;->optString(Ljava/lang/String;)Ljava/lang/String;

    .line 126
    .line 127
    .line 128
    move-result-object v12

    .line 129
    goto :goto_3

    .line 130
    :cond_5
    move-object v12, v2

    .line 131
    :goto_3
    const-string v13, ""

    .line 132
    .line 133
    if-nez v12, :cond_6

    .line 134
    .line 135
    move-object v12, v13

    .line 136
    :cond_6
    if-eqz v10, :cond_7

    .line 137
    .line 138
    const-string v2, "uri"

    .line 139
    .line 140
    invoke-virtual {v10, v2}, Lorg/json/JSONObject;->optString(Ljava/lang/String;)Ljava/lang/String;

    .line 141
    .line 142
    .line 143
    move-result-object v2

    .line 144
    goto :goto_4

    .line 145
    :cond_7
    const/4 v2, 0x0

    .line 146
    :goto_4
    if-nez v2, :cond_8

    .line 147
    .line 148
    move-object v2, v13

    .line 149
    :cond_8
    if-eqz v10, :cond_9

    .line 150
    .line 151
    const-string v4, "name"

    .line 152
    .line 153
    invoke-virtual {v10, v4}, Lorg/json/JSONObject;->optString(Ljava/lang/String;)Ljava/lang/String;

    .line 154
    .line 155
    .line 156
    move-result-object v4

    .line 157
    goto :goto_5

    .line 158
    :cond_9
    const/4 v4, 0x0

    .line 159
    :goto_5
    if-eqz v4, :cond_a

    .line 160
    .line 161
    move-object v13, v4

    .line 162
    :cond_a
    invoke-direct {v11, v12, v2, v13}, Lcom/dsh/mobile/TaskKeepAliveService$OutboxAttachment;-><init>(Ljava/lang/String;Ljava/lang/String;Ljava/lang/String;)V

    .line 163
    .line 164
    .line 165
    invoke-interface {v9, v11}, Ljava/util/Collection;->add(Ljava/lang/Object;)Z

    .line 166
    .line 167
    .line 168
    const/4 v2, 0x0

    .line 169
    goto :goto_1

    .line 170
    :cond_b
    const-string v1, "mode"

    .line 171
    .line 172
    invoke-virtual {v0, v1}, Lorg/json/JSONObject;->optString(Ljava/lang/String;)Ljava/lang/String;

    .line 173
    .line 174
    .line 175
    move-result-object v1

    .line 176
    const-string v2, "queue"

    .line 177
    .line 178
    invoke-static {v1, v2}, Lag1;->b(Ljava/lang/Object;Ljava/lang/Object;)Z

    .line 179
    .line 180
    .line 181
    move-result v2

    .line 182
    if-nez v2, :cond_c

    .line 183
    .line 184
    const-string v2, "steer"

    .line 185
    .line 186
    invoke-static {v1, v2}, Lag1;->b(Ljava/lang/Object;Ljava/lang/Object;)Z

    .line 187
    .line 188
    .line 189
    move-result v2

    .line 190
    if-nez v2, :cond_c

    .line 191
    .line 192
    const/4 v8, 0x0

    .line 193
    goto :goto_6

    .line 194
    :cond_c
    move-object v8, v1

    .line 195
    :goto_6
    invoke-static {}, Ljava/lang/System;->currentTimeMillis()J

    .line 196
    .line 197
    .line 198
    move-result-wide v1

    .line 199
    const-string v4, "nextAt"

    .line 200
    .line 201
    invoke-virtual {v0, v4, v14, v15}, Lorg/json/JSONObject;->optLong(Ljava/lang/String;J)J

    .line 202
    .line 203
    .line 204
    move-result-wide v10

    .line 205
    const-string v4, "modelSelection"

    .line 206
    .line 207
    invoke-virtual {v0, v4}, Lorg/json/JSONObject;->optJSONObject(Ljava/lang/String;)Lorg/json/JSONObject;

    .line 208
    .line 209
    .line 210
    move-result-object v4

    .line 211
    const-string v12, "scope"

    .line 212
    .line 213
    invoke-virtual {v0, v12}, Lorg/json/JSONObject;->optString(Ljava/lang/String;)Ljava/lang/String;

    .line 214
    .line 215
    .line 216
    move-result-object v12

    .line 217
    invoke-virtual {v12}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 218
    .line 219
    .line 220
    invoke-static {v12}, Lrq2;->R(Ljava/lang/CharSequence;)Ljava/lang/CharSequence;

    .line 221
    .line 222
    .line 223
    move-result-object v12

    .line 224
    invoke-virtual {v12}, Ljava/lang/Object;->toString()Ljava/lang/String;

    .line 225
    .line 226
    .line 227
    move-result-object v12

    .line 228
    const-string v13, "subagentParentId"

    .line 229
    .line 230
    invoke-virtual {v0, v13}, Lorg/json/JSONObject;->optString(Ljava/lang/String;)Ljava/lang/String;

    .line 231
    .line 232
    .line 233
    move-result-object v13

    .line 234
    invoke-virtual {v13}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 235
    .line 236
    .line 237
    invoke-static {v13}, Lrq2;->R(Ljava/lang/CharSequence;)Ljava/lang/CharSequence;

    .line 238
    .line 239
    .line 240
    move-result-object v13

    .line 241
    invoke-virtual {v13}, Ljava/lang/Object;->toString()Ljava/lang/String;

    .line 242
    .line 243
    .line 244
    move-result-object v13

    .line 245
    invoke-interface {v13}, Ljava/lang/CharSequence;->length()I

    .line 246
    .line 247
    .line 248
    move-result v18

    .line 249
    if-gtz v18, :cond_d

    .line 250
    .line 251
    const/4 v13, 0x0

    .line 252
    :cond_d
    const-string v6, "text"

    .line 253
    .line 254
    invoke-virtual {v0, v6}, Lorg/json/JSONObject;->optString(Ljava/lang/String;)Ljava/lang/String;

    .line 255
    .line 256
    .line 257
    move-result-object v7

    .line 258
    invoke-virtual {v7}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 259
    .line 260
    .line 261
    const-string v6, "seq"

    .line 262
    .line 263
    move-object/from16 v21, v7

    .line 264
    .line 265
    move-object/from16 v20, v8

    .line 266
    .line 267
    const-wide/16 v7, 0x0

    .line 268
    .line 269
    invoke-virtual {v0, v6, v7, v8}, Lorg/json/JSONObject;->optLong(Ljava/lang/String;J)J

    .line 270
    .line 271
    .line 272
    move-result-wide v18

    .line 273
    invoke-static/range {v18 .. v19}, Ljava/lang/Long;->valueOf(J)Ljava/lang/Long;

    .line 274
    .line 275
    .line 276
    move-result-object v6

    .line 277
    invoke-virtual {v6}, Ljava/lang/Number;->longValue()J

    .line 278
    .line 279
    .line 280
    move-result-wide v18

    .line 281
    cmp-long v18, v18, v7

    .line 282
    .line 283
    if-lez v18, :cond_e

    .line 284
    .line 285
    :goto_7
    move-object/from16 v22, v3

    .line 286
    .line 287
    goto :goto_8

    .line 288
    :cond_e
    const/4 v6, 0x0

    .line 289
    goto :goto_7

    .line 290
    :goto_8
    const-string v3, "localSeq"

    .line 291
    .line 292
    invoke-virtual {v0, v3, v7, v8}, Lorg/json/JSONObject;->optLong(Ljava/lang/String;J)J

    .line 293
    .line 294
    .line 295
    move-result-wide v18

    .line 296
    invoke-static/range {v18 .. v19}, Ljava/lang/Long;->valueOf(J)Ljava/lang/Long;

    .line 297
    .line 298
    .line 299
    move-result-object v3

    .line 300
    invoke-virtual {v3}, Ljava/lang/Number;->longValue()J

    .line 301
    .line 302
    .line 303
    move-result-wide v18

    .line 304
    cmp-long v23, v18, v7

    .line 305
    .line 306
    if-lez v23, :cond_f

    .line 307
    .line 308
    const/4 v7, 0x1

    .line 309
    goto :goto_9

    .line 310
    :cond_f
    const/4 v7, 0x0

    .line 311
    :goto_9
    if-nez v7, :cond_10

    .line 312
    .line 313
    const/4 v3, 0x0

    .line 314
    :cond_10
    if-eqz v4, :cond_11

    .line 315
    .line 316
    const-string v7, "provider"

    .line 317
    .line 318
    invoke-virtual {v4, v7}, Lorg/json/JSONObject;->optString(Ljava/lang/String;)Ljava/lang/String;

    .line 319
    .line 320
    .line 321
    move-result-object v7

    .line 322
    if-eqz v7, :cond_11

    .line 323
    .line 324
    invoke-static {v7}, Lrq2;->R(Ljava/lang/CharSequence;)Ljava/lang/CharSequence;

    .line 325
    .line 326
    .line 327
    move-result-object v7

    .line 328
    invoke-virtual {v7}, Ljava/lang/Object;->toString()Ljava/lang/String;

    .line 329
    .line 330
    .line 331
    move-result-object v7

    .line 332
    if-eqz v7, :cond_11

    .line 333
    .line 334
    invoke-interface {v7}, Ljava/lang/CharSequence;->length()I

    .line 335
    .line 336
    .line 337
    move-result v8

    .line 338
    if-gtz v8, :cond_12

    .line 339
    .line 340
    :cond_11
    const/4 v7, 0x0

    .line 341
    :cond_12
    if-eqz v4, :cond_13

    .line 342
    .line 343
    const-string v8, "model"

    .line 344
    .line 345
    invoke-virtual {v4, v8}, Lorg/json/JSONObject;->optString(Ljava/lang/String;)Ljava/lang/String;

    .line 346
    .line 347
    .line 348
    move-result-object v8

    .line 349
    if-eqz v8, :cond_13

    .line 350
    .line 351
    invoke-static {v8}, Lrq2;->R(Ljava/lang/CharSequence;)Ljava/lang/CharSequence;

    .line 352
    .line 353
    .line 354
    move-result-object v8

    .line 355
    invoke-virtual {v8}, Ljava/lang/Object;->toString()Ljava/lang/String;

    .line 356
    .line 357
    .line 358
    move-result-object v8

    .line 359
    if-eqz v8, :cond_13

    .line 360
    .line 361
    invoke-interface {v8}, Ljava/lang/CharSequence;->length()I

    .line 362
    .line 363
    .line 364
    move-result v23

    .line 365
    if-gtz v23, :cond_14

    .line 366
    .line 367
    :cond_13
    const/4 v8, 0x0

    .line 368
    :cond_14
    move-object/from16 v23, v3

    .line 369
    .line 370
    if-eqz v4, :cond_15

    .line 371
    .line 372
    const-string v3, "reasoningEffort"

    .line 373
    .line 374
    invoke-virtual {v4, v3}, Lorg/json/JSONObject;->optString(Ljava/lang/String;)Ljava/lang/String;

    .line 375
    .line 376
    .line 377
    move-result-object v3

    .line 378
    if-eqz v3, :cond_15

    .line 379
    .line 380
    invoke-static {v3}, Lrq2;->R(Ljava/lang/CharSequence;)Ljava/lang/CharSequence;

    .line 381
    .line 382
    .line 383
    move-result-object v3

    .line 384
    invoke-virtual {v3}, Ljava/lang/Object;->toString()Ljava/lang/String;

    .line 385
    .line 386
    .line 387
    move-result-object v3

    .line 388
    if-eqz v3, :cond_15

    .line 389
    .line 390
    invoke-interface {v3}, Ljava/lang/CharSequence;->length()I

    .line 391
    .line 392
    .line 393
    move-result v4

    .line 394
    if-gtz v4, :cond_16

    .line 395
    .line 396
    :cond_15
    const/4 v3, 0x0

    .line 397
    :cond_16
    const-string v4, "attempts"

    .line 398
    .line 399
    move-object/from16 v24, v3

    .line 400
    .line 401
    const/4 v3, 0x0

    .line 402
    invoke-virtual {v0, v4, v3}, Lorg/json/JSONObject;->optInt(Ljava/lang/String;I)I

    .line 403
    .line 404
    .line 405
    move-result v4

    .line 406
    if-gez v4, :cond_17

    .line 407
    .line 408
    move v4, v3

    .line 409
    :cond_17
    move-object/from16 v3, p0

    .line 410
    .line 411
    invoke-direct {v3, v10, v11, v1, v2}, Lcom/dsh/mobile/TaskKeepAliveService;->clampOutboxNextAt(JJ)J

    .line 412
    .line 413
    .line 414
    move-result-wide v1

    .line 415
    const-string v3, "state"

    .line 416
    .line 417
    invoke-virtual {v0, v3}, Lorg/json/JSONObject;->optString(Ljava/lang/String;)Ljava/lang/String;

    .line 418
    .line 419
    .line 420
    move-result-object v3

    .line 421
    const-string v10, "blocked"

    .line 422
    .line 423
    invoke-static {v3, v10}, Lag1;->b(Ljava/lang/Object;Ljava/lang/Object;)Z

    .line 424
    .line 425
    .line 426
    move-result v3

    .line 427
    if-nez v3, :cond_18

    .line 428
    .line 429
    const-string v10, "waiting"

    .line 430
    .line 431
    :cond_18
    const-string v3, "lastError"

    .line 432
    .line 433
    invoke-virtual {v0, v3}, Lorg/json/JSONObject;->optString(Ljava/lang/String;)Ljava/lang/String;

    .line 434
    .line 435
    .line 436
    move-result-object v3

    .line 437
    invoke-virtual {v3}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 438
    .line 439
    .line 440
    invoke-interface {v3}, Ljava/lang/CharSequence;->length()I

    .line 441
    .line 442
    .line 443
    move-result v11

    .line 444
    if-lez v11, :cond_19

    .line 445
    .line 446
    move-object/from16 v16, v3

    .line 447
    .line 448
    goto :goto_a

    .line 449
    :cond_19
    const/16 v16, 0x0

    .line 450
    .line 451
    :goto_a
    const-string v3, "inflightSince"

    .line 452
    .line 453
    move-wide/from16 v25, v1

    .line 454
    .line 455
    const-wide/16 v1, 0x0

    .line 456
    .line 457
    invoke-virtual {v0, v3, v1, v2}, Lorg/json/JSONObject;->optLong(Ljava/lang/String;J)J

    .line 458
    .line 459
    .line 460
    move-result-wide v0

    .line 461
    new-instance v2, Lcom/dsh/mobile/TaskKeepAliveService$OutboxEntry;

    .line 462
    .line 463
    move-object/from16 v3, v16

    .line 464
    .line 465
    move/from16 v16, v4

    .line 466
    .line 467
    move-object v4, v12

    .line 468
    move-object v12, v8

    .line 469
    move-object/from16 v8, v20

    .line 470
    .line 471
    move-object/from16 v20, v3

    .line 472
    .line 473
    move-object v11, v7

    .line 474
    move-object/from16 v19, v10

    .line 475
    .line 476
    move-object/from16 v7, v21

    .line 477
    .line 478
    move-object/from16 v3, v22

    .line 479
    .line 480
    move-object/from16 v10, v23

    .line 481
    .line 482
    move-wide/from16 v17, v25

    .line 483
    .line 484
    move-wide/from16 v22, v0

    .line 485
    .line 486
    move-object/from16 v21, v9

    .line 487
    .line 488
    move-object v9, v6

    .line 489
    move-object v6, v13

    .line 490
    move-object/from16 v13, v24

    .line 491
    .line 492
    invoke-direct/range {v2 .. v23}, Lcom/dsh/mobile/TaskKeepAliveService$OutboxEntry;-><init>(Ljava/lang/String;Ljava/lang/String;Ljava/lang/String;Ljava/lang/String;Ljava/lang/String;Ljava/lang/String;Ljava/lang/Long;Ljava/lang/Long;Ljava/lang/String;Ljava/lang/String;Ljava/lang/String;JIJLjava/lang/String;Ljava/lang/String;Ljava/util/List;J)V

    .line 493
    .line 494
    .line 495
    return-object v2
.end method

.method private final parseTargets(Lorg/json/JSONArray;)Ljava/util/List;
    .locals 29
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "(",
            "Lorg/json/JSONArray;",
            ")",
            "Ljava/util/List<",
            "Lcom/dsh/mobile/TaskKeepAliveService$TargetConfig;",
            ">;"
        }
    .end annotation

    .line 1
    invoke-virtual/range {p1 .. p1}, Lorg/json/JSONArray;->length()I

    .line 2
    .line 3
    .line 4
    move-result v0

    .line 5
    const/4 v1, 0x0

    .line 6
    invoke-static {v1, v0}, Lhw3;->i(II)Lof1;

    .line 7
    .line 8
    .line 9
    move-result-object v0

    .line 10
    new-instance v2, Ljava/util/ArrayList;

    .line 11
    .line 12
    invoke-direct {v2}, Ljava/util/ArrayList;-><init>()V

    .line 13
    .line 14
    .line 15
    invoke-virtual {v0}, Lmf1;->iterator()Ljava/util/Iterator;

    .line 16
    .line 17
    .line 18
    move-result-object v0

    .line 19
    :goto_0
    move-object v3, v0

    .line 20
    check-cast v3, Lnf1;

    .line 21
    .line 22
    iget-boolean v4, v3, Lnf1;->Y:Z

    .line 23
    .line 24
    if-eqz v4, :cond_7

    .line 25
    .line 26
    invoke-virtual {v3}, Lnf1;->nextInt()I

    .line 27
    .line 28
    .line 29
    move-result v3

    .line 30
    move-object/from16 v4, p1

    .line 31
    .line 32
    invoke-virtual {v4, v3}, Lorg/json/JSONArray;->optJSONObject(I)Lorg/json/JSONObject;

    .line 33
    .line 34
    .line 35
    move-result-object v3

    .line 36
    const/4 v5, 0x0

    .line 37
    if-nez v3, :cond_0

    .line 38
    .line 39
    move-object/from16 v27, v2

    .line 40
    .line 41
    move v2, v1

    .line 42
    goto/16 :goto_3

    .line 43
    .line 44
    :cond_0
    const-string v6, "baseUrls"

    .line 45
    .line 46
    invoke-virtual {v3, v6}, Lorg/json/JSONObject;->optJSONArray(Ljava/lang/String;)Lorg/json/JSONArray;

    .line 47
    .line 48
    .line 49
    move-result-object v6

    .line 50
    if-nez v6, :cond_1

    .line 51
    .line 52
    new-instance v6, Lorg/json/JSONArray;

    .line 53
    .line 54
    invoke-direct {v6}, Lorg/json/JSONArray;-><init>()V

    .line 55
    .line 56
    .line 57
    :cond_1
    invoke-virtual {v6}, Lorg/json/JSONArray;->length()I

    .line 58
    .line 59
    .line 60
    move-result v7

    .line 61
    invoke-static {v1, v7}, Lhw3;->i(II)Lof1;

    .line 62
    .line 63
    .line 64
    move-result-object v7

    .line 65
    new-instance v8, Ljava/util/ArrayList;

    .line 66
    .line 67
    const/16 v9, 0xa

    .line 68
    .line 69
    invoke-static {v7, v9}, Lr20;->m(Ljava/lang/Iterable;I)I

    .line 70
    .line 71
    .line 72
    move-result v9

    .line 73
    invoke-direct {v8, v9}, Ljava/util/ArrayList;-><init>(I)V

    .line 74
    .line 75
    .line 76
    invoke-virtual {v7}, Lmf1;->iterator()Ljava/util/Iterator;

    .line 77
    .line 78
    .line 79
    move-result-object v7

    .line 80
    :goto_1
    move-object v9, v7

    .line 81
    check-cast v9, Lnf1;

    .line 82
    .line 83
    iget-boolean v10, v9, Lnf1;->Y:Z

    .line 84
    .line 85
    if-eqz v10, :cond_2

    .line 86
    .line 87
    invoke-virtual {v9}, Lnf1;->nextInt()I

    .line 88
    .line 89
    .line 90
    move-result v9

    .line 91
    invoke-virtual {v6, v9}, Lorg/json/JSONArray;->optString(I)Ljava/lang/String;

    .line 92
    .line 93
    .line 94
    move-result-object v9

    .line 95
    invoke-virtual {v9}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 96
    .line 97
    .line 98
    invoke-static {v9}, Lrq2;->R(Ljava/lang/CharSequence;)Ljava/lang/CharSequence;

    .line 99
    .line 100
    .line 101
    move-result-object v9

    .line 102
    invoke-virtual {v9}, Ljava/lang/Object;->toString()Ljava/lang/String;

    .line 103
    .line 104
    .line 105
    move-result-object v9

    .line 106
    const/4 v10, 0x1

    .line 107
    new-array v10, v10, [C

    .line 108
    .line 109
    const/16 v11, 0x2f

    .line 110
    .line 111
    aput-char v11, v10, v1

    .line 112
    .line 113
    invoke-static {v9, v10}, Lrq2;->T(Ljava/lang/String;[C)Ljava/lang/String;

    .line 114
    .line 115
    .line 116
    move-result-object v9

    .line 117
    invoke-virtual {v8, v9}, Ljava/util/ArrayList;->add(Ljava/lang/Object;)Z

    .line 118
    .line 119
    .line 120
    goto :goto_1

    .line 121
    :cond_2
    new-instance v6, Ljava/util/ArrayList;

    .line 122
    .line 123
    invoke-direct {v6}, Ljava/util/ArrayList;-><init>()V

    .line 124
    .line 125
    .line 126
    invoke-virtual {v8}, Ljava/util/ArrayList;->size()I

    .line 127
    .line 128
    .line 129
    move-result v7

    .line 130
    move v9, v1

    .line 131
    :cond_3
    :goto_2
    if-ge v9, v7, :cond_4

    .line 132
    .line 133
    invoke-virtual {v8, v9}, Ljava/util/ArrayList;->get(I)Ljava/lang/Object;

    .line 134
    .line 135
    .line 136
    move-result-object v10

    .line 137
    add-int/lit8 v9, v9, 0x1

    .line 138
    .line 139
    move-object v11, v10

    .line 140
    check-cast v11, Ljava/lang/String;

    .line 141
    .line 142
    invoke-static {v11}, Lrq2;->x(Ljava/lang/CharSequence;)Z

    .line 143
    .line 144
    .line 145
    move-result v11

    .line 146
    if-nez v11, :cond_3

    .line 147
    .line 148
    invoke-virtual {v6, v10}, Ljava/util/ArrayList;->add(Ljava/lang/Object;)Z

    .line 149
    .line 150
    .line 151
    goto :goto_2

    .line 152
    :cond_4
    invoke-static {v6}, Lp20;->Z(Ljava/lang/Iterable;)Ljava/util/Set;

    .line 153
    .line 154
    .line 155
    move-result-object v6

    .line 156
    invoke-static {v6}, Lp20;->W(Ljava/lang/Iterable;)Ljava/util/List;

    .line 157
    .line 158
    .line 159
    move-result-object v8

    .line 160
    const-string v6, "cookie"

    .line 161
    .line 162
    invoke-virtual {v3, v6}, Lorg/json/JSONObject;->optString(Ljava/lang/String;)Ljava/lang/String;

    .line 163
    .line 164
    .line 165
    move-result-object v9

    .line 166
    invoke-virtual {v9}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 167
    .line 168
    .line 169
    const-string v6, "token"

    .line 170
    .line 171
    invoke-virtual {v3, v6}, Lorg/json/JSONObject;->optString(Ljava/lang/String;)Ljava/lang/String;

    .line 172
    .line 173
    .line 174
    move-result-object v10

    .line 175
    invoke-virtual {v10}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 176
    .line 177
    .line 178
    const-string v6, "instanceId"

    .line 179
    .line 180
    invoke-virtual {v3, v6}, Lorg/json/JSONObject;->optString(Ljava/lang/String;)Ljava/lang/String;

    .line 181
    .line 182
    .line 183
    move-result-object v11

    .line 184
    invoke-virtual {v11}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 185
    .line 186
    .line 187
    const-string v6, "deviceId"

    .line 188
    .line 189
    invoke-virtual {v3, v6}, Lorg/json/JSONObject;->optString(Ljava/lang/String;)Ljava/lang/String;

    .line 190
    .line 191
    .line 192
    move-result-object v12

    .line 193
    invoke-virtual {v12}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 194
    .line 195
    .line 196
    const-string v6, "scopeId"

    .line 197
    .line 198
    invoke-virtual {v3, v6}, Lorg/json/JSONObject;->optString(Ljava/lang/String;)Ljava/lang/String;

    .line 199
    .line 200
    .line 201
    move-result-object v13

    .line 202
    invoke-virtual {v13}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 203
    .line 204
    .line 205
    const-string v6, "keyId"

    .line 206
    .line 207
    invoke-virtual {v3, v6}, Lorg/json/JSONObject;->optString(Ljava/lang/String;)Ljava/lang/String;

    .line 208
    .line 209
    .line 210
    move-result-object v14

    .line 211
    invoke-virtual {v14}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 212
    .line 213
    .line 214
    const-string v6, "deviceKey"

    .line 215
    .line 216
    invoke-virtual {v3, v6}, Lorg/json/JSONObject;->optString(Ljava/lang/String;)Ljava/lang/String;

    .line 217
    .line 218
    .line 219
    move-result-object v15

    .line 220
    invoke-virtual {v15}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 221
    .line 222
    .line 223
    const-string v6, "clockSkewMs"

    .line 224
    .line 225
    move-object/from16 v27, v2

    .line 226
    .line 227
    const-wide/16 v1, 0x0

    .line 228
    .line 229
    invoke-virtual {v3, v6, v1, v2}, Lorg/json/JSONObject;->optLong(Ljava/lang/String;J)J

    .line 230
    .line 231
    .line 232
    move-result-wide v16

    .line 233
    sget-object v1, Lcom/dsh/mobile/TaskKeepAliveService$NotificationPreferences;->Companion:Lcom/dsh/mobile/TaskKeepAliveService$NotificationPreferences$Companion;

    .line 234
    .line 235
    const-string v2, "notificationPreferences"

    .line 236
    .line 237
    invoke-virtual {v3, v2}, Lorg/json/JSONObject;->optJSONObject(Ljava/lang/String;)Lorg/json/JSONObject;

    .line 238
    .line 239
    .line 240
    move-result-object v2

    .line 241
    invoke-virtual {v1, v2}, Lcom/dsh/mobile/TaskKeepAliveService$NotificationPreferences$Companion;->from(Lorg/json/JSONObject;)Lcom/dsh/mobile/TaskKeepAliveService$NotificationPreferences;

    .line 242
    .line 243
    .line 244
    move-result-object v18

    .line 245
    const-string v1, "tunnelAddress"

    .line 246
    .line 247
    invoke-virtual {v3, v1}, Lorg/json/JSONObject;->optString(Ljava/lang/String;)Ljava/lang/String;

    .line 248
    .line 249
    .line 250
    move-result-object v19

    .line 251
    invoke-virtual/range {v19 .. v19}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 252
    .line 253
    .line 254
    const-string v1, "tunnelKey"

    .line 255
    .line 256
    invoke-virtual {v3, v1}, Lorg/json/JSONObject;->optString(Ljava/lang/String;)Ljava/lang/String;

    .line 257
    .line 258
    .line 259
    move-result-object v20

    .line 260
    invoke-virtual/range {v20 .. v20}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 261
    .line 262
    .line 263
    const-string v1, "tunnelPort"

    .line 264
    .line 265
    const/4 v2, 0x0

    .line 266
    invoke-virtual {v3, v1, v2}, Lorg/json/JSONObject;->optInt(Ljava/lang/String;I)I

    .line 267
    .line 268
    .line 269
    move-result v26

    .line 270
    const-string v1, "p2pPrivateKey"

    .line 271
    .line 272
    invoke-virtual {v3, v1}, Lorg/json/JSONObject;->optString(Ljava/lang/String;)Ljava/lang/String;

    .line 273
    .line 274
    .line 275
    move-result-object v21

    .line 276
    invoke-virtual/range {v21 .. v21}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 277
    .line 278
    .line 279
    const-string v1, "p2pPeerKey"

    .line 280
    .line 281
    invoke-virtual {v3, v1}, Lorg/json/JSONObject;->optString(Ljava/lang/String;)Ljava/lang/String;

    .line 282
    .line 283
    .line 284
    move-result-object v22

    .line 285
    invoke-virtual/range {v22 .. v22}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 286
    .line 287
    .line 288
    const-string v1, "p2pPort"

    .line 289
    .line 290
    invoke-virtual {v3, v1, v2}, Lorg/json/JSONObject;->optInt(Ljava/lang/String;I)I

    .line 291
    .line 292
    .line 293
    move-result v23

    .line 294
    const-string v1, "p2pCandidates"

    .line 295
    .line 296
    invoke-virtual {v3, v1}, Lorg/json/JSONObject;->optString(Ljava/lang/String;)Ljava/lang/String;

    .line 297
    .line 298
    .line 299
    move-result-object v24

    .line 300
    invoke-virtual/range {v24 .. v24}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 301
    .line 302
    .line 303
    const-string v1, "p2pLocalCandidates"

    .line 304
    .line 305
    invoke-virtual {v3, v1}, Lorg/json/JSONObject;->optString(Ljava/lang/String;)Ljava/lang/String;

    .line 306
    .line 307
    .line 308
    move-result-object v25

    .line 309
    invoke-virtual/range {v25 .. v25}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 310
    .line 311
    .line 312
    new-instance v7, Lcom/dsh/mobile/TaskKeepAliveService$TargetConfig;

    .line 313
    .line 314
    invoke-direct/range {v7 .. v26}, Lcom/dsh/mobile/TaskKeepAliveService$TargetConfig;-><init>(Ljava/util/List;Ljava/lang/String;Ljava/lang/String;Ljava/lang/String;Ljava/lang/String;Ljava/lang/String;Ljava/lang/String;Ljava/lang/String;JLcom/dsh/mobile/TaskKeepAliveService$NotificationPreferences;Ljava/lang/String;Ljava/lang/String;Ljava/lang/String;Ljava/lang/String;ILjava/lang/String;Ljava/lang/String;I)V

    .line 315
    .line 316
    .line 317
    invoke-virtual {v7}, Lcom/dsh/mobile/TaskKeepAliveService$TargetConfig;->getBaseUrls()Ljava/util/List;

    .line 318
    .line 319
    .line 320
    move-result-object v1

    .line 321
    invoke-interface {v1}, Ljava/util/Collection;->isEmpty()Z

    .line 322
    .line 323
    .line 324
    move-result v1

    .line 325
    if-nez v1, :cond_5

    .line 326
    .line 327
    invoke-virtual {v7}, Lcom/dsh/mobile/TaskKeepAliveService$TargetConfig;->getInstanceId()Ljava/lang/String;

    .line 328
    .line 329
    .line 330
    move-result-object v1

    .line 331
    invoke-static {v1}, Lrq2;->x(Ljava/lang/CharSequence;)Z

    .line 332
    .line 333
    .line 334
    move-result v1

    .line 335
    if-nez v1, :cond_5

    .line 336
    .line 337
    move-object v5, v7

    .line 338
    :cond_5
    :goto_3
    move-object/from16 v1, v27

    .line 339
    .line 340
    if-eqz v5, :cond_6

    .line 341
    .line 342
    invoke-virtual {v1, v5}, Ljava/util/ArrayList;->add(Ljava/lang/Object;)Z

    .line 343
    .line 344
    .line 345
    :cond_6
    move/from16 v28, v2

    .line 346
    .line 347
    move-object v2, v1

    .line 348
    move/from16 v1, v28

    .line 349
    .line 350
    goto/16 :goto_0

    .line 351
    .line 352
    :cond_7
    move-object v1, v2

    .line 353
    return-object v1
.end method

.method private final persistConfig(Ljava/util/List;)V
    .locals 2
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "(",
            "Ljava/util/List<",
            "Lcom/dsh/mobile/TaskKeepAliveService$OutboxEntry;",
            ">;)V"
        }
    .end annotation

    .line 1
    iget-object v0, p0, Lcom/dsh/mobile/TaskKeepAliveService;->configRaw:Ljava/lang/String;

    .line 2
    .line 3
    invoke-static {v0}, Lrq2;->x(Ljava/lang/CharSequence;)Z

    .line 4
    .line 5
    .line 6
    move-result v1

    .line 7
    if-nez v1, :cond_0

    .line 8
    .line 9
    invoke-direct {p0, v0, p1}, Lcom/dsh/mobile/TaskKeepAliveService;->replaceOutboxInConfig(Ljava/lang/String;Ljava/util/List;)Ljava/lang/String;

    .line 10
    .line 11
    .line 12
    move-result-object p1

    .line 13
    iget-object v0, p0, Lcom/dsh/mobile/TaskKeepAliveService;->configRaw:Ljava/lang/String;

    .line 14
    .line 15
    invoke-static {p1, v0}, Lag1;->b(Ljava/lang/Object;Ljava/lang/Object;)Z

    .line 16
    .line 17
    .line 18
    move-result v0

    .line 19
    if-eqz v0, :cond_1

    .line 20
    .line 21
    :cond_0
    return-void

    .line 22
    :cond_1
    iput-object p1, p0, Lcom/dsh/mobile/TaskKeepAliveService;->configRaw:Ljava/lang/String;

    .line 23
    .line 24
    sget-object v0, Lcom/dsh/mobile/KeepAliveConfigStore;->INSTANCE:Lcom/dsh/mobile/KeepAliveConfigStore;

    .line 25
    .line 26
    invoke-virtual {v0, p0, p1}, Lcom/dsh/mobile/KeepAliveConfigStore;->save(Landroid/content/Context;Ljava/lang/String;)V

    .line 27
    .line 28
    .line 29
    return-void
.end method

.method private final persistSeenTurns()V
    .locals 8

    .line 1
    :try_start_0
    const-string v0, "dsh_keepalive"

    .line 2
    .line 3
    const/4 v1, 0x0

    .line 4
    invoke-virtual {p0, v0, v1}, Landroid/content/Context;->getSharedPreferences(Ljava/lang/String;I)Landroid/content/SharedPreferences;

    .line 5
    .line 6
    .line 7
    move-result-object v0

    .line 8
    invoke-interface {v0}, Landroid/content/SharedPreferences;->edit()Landroid/content/SharedPreferences$Editor;

    .line 9
    .line 10
    .line 11
    move-result-object v0

    .line 12
    const-string v1, "dsh.keepalive.seen_turns.v1"

    .line 13
    .line 14
    iget-object v2, p0, Lcom/dsh/mobile/TaskKeepAliveService;->seenTurns:Ljava/util/Map;

    .line 15
    .line 16
    new-instance v3, Ljava/util/ArrayList;

    .line 17
    .line 18
    invoke-interface {v2}, Ljava/util/Map;->size()I

    .line 19
    .line 20
    .line 21
    move-result v4

    .line 22
    invoke-direct {v3, v4}, Ljava/util/ArrayList;-><init>(I)V

    .line 23
    .line 24
    .line 25
    invoke-interface {v2}, Ljava/util/Map;->entrySet()Ljava/util/Set;

    .line 26
    .line 27
    .line 28
    move-result-object v2

    .line 29
    invoke-interface {v2}, Ljava/util/Set;->iterator()Ljava/util/Iterator;

    .line 30
    .line 31
    .line 32
    move-result-object v2

    .line 33
    :goto_0
    invoke-interface {v2}, Ljava/util/Iterator;->hasNext()Z

    .line 34
    .line 35
    .line 36
    move-result v4
    :try_end_0
    .catch Ljava/lang/Exception; {:try_start_0 .. :try_end_0} :catch_0

    .line 37
    const-string v5, "|"

    .line 38
    .line 39
    if-eqz v4, :cond_0

    .line 40
    .line 41
    :try_start_1
    invoke-interface {v2}, Ljava/util/Iterator;->next()Ljava/lang/Object;

    .line 42
    .line 43
    .line 44
    move-result-object v4

    .line 45
    check-cast v4, Ljava/util/Map$Entry;

    .line 46
    .line 47
    invoke-interface {v4}, Ljava/util/Map$Entry;->getValue()Ljava/lang/Object;

    .line 48
    .line 49
    .line 50
    move-result-object v6

    .line 51
    invoke-interface {v4}, Ljava/util/Map$Entry;->getKey()Ljava/lang/Object;

    .line 52
    .line 53
    .line 54
    move-result-object v4

    .line 55
    new-instance v7, Ljava/lang/StringBuilder;

    .line 56
    .line 57
    invoke-direct {v7}, Ljava/lang/StringBuilder;-><init>()V

    .line 58
    .line 59
    .line 60
    invoke-virtual {v7, v6}, Ljava/lang/StringBuilder;->append(Ljava/lang/Object;)Ljava/lang/StringBuilder;

    .line 61
    .line 62
    .line 63
    invoke-virtual {v7, v5}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 64
    .line 65
    .line 66
    invoke-virtual {v7, v4}, Ljava/lang/StringBuilder;->append(Ljava/lang/Object;)Ljava/lang/StringBuilder;

    .line 67
    .line 68
    .line 69
    invoke-virtual {v7}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    .line 70
    .line 71
    .line 72
    move-result-object v4

    .line 73
    invoke-interface {v3, v4}, Ljava/util/Collection;->add(Ljava/lang/Object;)Z

    .line 74
    .line 75
    .line 76
    goto :goto_0

    .line 77
    :cond_0
    invoke-static {v3}, Lp20;->a0(Ljava/lang/Iterable;)Ljava/util/Set;

    .line 78
    .line 79
    .line 80
    move-result-object v2

    .line 81
    invoke-interface {v0, v1, v2}, Landroid/content/SharedPreferences$Editor;->putStringSet(Ljava/lang/String;Ljava/util/Set;)Landroid/content/SharedPreferences$Editor;

    .line 82
    .line 83
    .line 84
    move-result-object v0

    .line 85
    const-string v1, "dsh.keepalive.seen_ends.v1"

    .line 86
    .line 87
    iget-object p0, p0, Lcom/dsh/mobile/TaskKeepAliveService;->seenEndedAt:Ljava/util/Map;

    .line 88
    .line 89
    new-instance v2, Ljava/util/ArrayList;

    .line 90
    .line 91
    invoke-interface {p0}, Ljava/util/Map;->size()I

    .line 92
    .line 93
    .line 94
    move-result v3

    .line 95
    invoke-direct {v2, v3}, Ljava/util/ArrayList;-><init>(I)V

    .line 96
    .line 97
    .line 98
    invoke-interface {p0}, Ljava/util/Map;->entrySet()Ljava/util/Set;

    .line 99
    .line 100
    .line 101
    move-result-object p0

    .line 102
    invoke-interface {p0}, Ljava/util/Set;->iterator()Ljava/util/Iterator;

    .line 103
    .line 104
    .line 105
    move-result-object p0

    .line 106
    :goto_1
    invoke-interface {p0}, Ljava/util/Iterator;->hasNext()Z

    .line 107
    .line 108
    .line 109
    move-result v3

    .line 110
    if-eqz v3, :cond_1

    .line 111
    .line 112
    invoke-interface {p0}, Ljava/util/Iterator;->next()Ljava/lang/Object;

    .line 113
    .line 114
    .line 115
    move-result-object v3

    .line 116
    check-cast v3, Ljava/util/Map$Entry;

    .line 117
    .line 118
    invoke-interface {v3}, Ljava/util/Map$Entry;->getValue()Ljava/lang/Object;

    .line 119
    .line 120
    .line 121
    move-result-object v4

    .line 122
    invoke-interface {v3}, Ljava/util/Map$Entry;->getKey()Ljava/lang/Object;

    .line 123
    .line 124
    .line 125
    move-result-object v3

    .line 126
    new-instance v6, Ljava/lang/StringBuilder;

    .line 127
    .line 128
    invoke-direct {v6}, Ljava/lang/StringBuilder;-><init>()V

    .line 129
    .line 130
    .line 131
    invoke-virtual {v6, v4}, Ljava/lang/StringBuilder;->append(Ljava/lang/Object;)Ljava/lang/StringBuilder;

    .line 132
    .line 133
    .line 134
    invoke-virtual {v6, v5}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 135
    .line 136
    .line 137
    invoke-virtual {v6, v3}, Ljava/lang/StringBuilder;->append(Ljava/lang/Object;)Ljava/lang/StringBuilder;

    .line 138
    .line 139
    .line 140
    invoke-virtual {v6}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    .line 141
    .line 142
    .line 143
    move-result-object v3

    .line 144
    invoke-interface {v2, v3}, Ljava/util/Collection;->add(Ljava/lang/Object;)Z

    .line 145
    .line 146
    .line 147
    goto :goto_1

    .line 148
    :cond_1
    invoke-static {v2}, Lp20;->a0(Ljava/lang/Iterable;)Ljava/util/Set;

    .line 149
    .line 150
    .line 151
    move-result-object p0

    .line 152
    invoke-interface {v0, v1, p0}, Landroid/content/SharedPreferences$Editor;->putStringSet(Ljava/lang/String;Ljava/util/Set;)Landroid/content/SharedPreferences$Editor;

    .line 153
    .line 154
    .line 155
    move-result-object p0

    .line 156
    invoke-interface {p0}, Landroid/content/SharedPreferences$Editor;->apply()V
    :try_end_1
    .catch Ljava/lang/Exception; {:try_start_1 .. :try_end_1} :catch_0

    .line 157
    .line 158
    .line 159
    return-void

    .line 160
    :catch_0
    move-exception p0

    .line 161
    invoke-virtual {p0}, Ljava/lang/Throwable;->getMessage()Ljava/lang/String;

    .line 162
    .line 163
    .line 164
    move-result-object p0

    .line 165
    const-string v0, "seen turns persist failed: "

    .line 166
    .line 167
    const-string v1, "DSH-TaskMonitor"

    .line 168
    .line 169
    invoke-static {v0, p0, v1}, Lc70;->u(Ljava/lang/String;Ljava/lang/String;Ljava/lang/String;)V

    .line 170
    .line 171
    .line 172
    return-void
.end method

.method private final poll()V
    .locals 4

    .line 1
    iget-object v0, p0, Lcom/dsh/mobile/TaskKeepAliveService;->pollSnapshot:Lcom/dsh/mobile/TaskKeepAliveService$PollSnapshot;

    .line 2
    .line 3
    iget-boolean v1, p0, Lcom/dsh/mobile/TaskKeepAliveService;->polling:Z

    .line 4
    .line 5
    if-eqz v1, :cond_1

    .line 6
    .line 7
    iget-boolean v1, p0, Lcom/dsh/mobile/TaskKeepAliveService;->pollInFlight:Z

    .line 8
    .line 9
    if-nez v1, :cond_1

    .line 10
    .line 11
    invoke-virtual {v0}, Lcom/dsh/mobile/TaskKeepAliveService$PollSnapshot;->getConfigs()Ljava/util/List;

    .line 12
    .line 13
    .line 14
    move-result-object v1

    .line 15
    invoke-interface {v1}, Ljava/util/List;->isEmpty()Z

    .line 16
    .line 17
    .line 18
    move-result v1

    .line 19
    if-nez v1, :cond_1

    .line 20
    .line 21
    const/4 v1, 0x1

    .line 22
    iput-boolean v1, p0, Lcom/dsh/mobile/TaskKeepAliveService;->pollInFlight:Z

    .line 23
    .line 24
    iget-object v1, p0, Lcom/dsh/mobile/TaskKeepAliveService;->outboxEntries:Ljava/util/List;

    .line 25
    .line 26
    invoke-interface {v1}, Ljava/util/Collection;->isEmpty()Z

    .line 27
    .line 28
    .line 29
    move-result v1

    .line 30
    if-nez v1, :cond_0

    .line 31
    .line 32
    invoke-direct {p0}, Lcom/dsh/mobile/TaskKeepAliveService;->pumpOutbox()V

    .line 33
    .line 34
    .line 35
    :cond_0
    iget-object v1, p0, Lcom/dsh/mobile/TaskKeepAliveService;->executor:Ljava/util/concurrent/ExecutorService;

    .line 36
    .line 37
    new-instance v2, Lcom/dsh/mobile/a;

    .line 38
    .line 39
    const/4 v3, 0x7

    .line 40
    invoke-direct {v2, v0, p0, v3}, Lcom/dsh/mobile/a;-><init>(Ljava/lang/Object;Ljava/lang/Object;B)V

    .line 41
    .line 42
    .line 43
    invoke-interface {v1, v2}, Ljava/util/concurrent/Executor;->execute(Ljava/lang/Runnable;)V

    .line 44
    .line 45
    .line 46
    :cond_1
    return-void
.end method

.method private static final poll$lambda$0(Lcom/dsh/mobile/TaskKeepAliveService$PollSnapshot;Lcom/dsh/mobile/TaskKeepAliveService;)V
    .locals 25

    .line 1
    move-object/from16 v0, p1

    .line 2
    .line 3
    new-instance v8, Ljava/util/LinkedHashMap;

    .line 4
    .line 5
    invoke-direct {v8}, Ljava/util/LinkedHashMap;-><init>()V

    .line 6
    .line 7
    .line 8
    new-instance v10, Ljava/util/ArrayList;

    .line 9
    .line 10
    invoke-direct {v10}, Ljava/util/ArrayList;-><init>()V

    .line 11
    .line 12
    .line 13
    new-instance v9, Ljava/util/LinkedHashMap;

    .line 14
    .line 15
    invoke-direct {v9}, Ljava/util/LinkedHashMap;-><init>()V

    .line 16
    .line 17
    .line 18
    move-object v11, v8

    .line 19
    new-instance v8, Ljava/util/LinkedHashMap;

    .line 20
    .line 21
    invoke-direct {v8}, Ljava/util/LinkedHashMap;-><init>()V

    .line 22
    .line 23
    .line 24
    new-instance v13, Ljava/util/LinkedHashMap;

    .line 25
    .line 26
    invoke-direct {v13}, Ljava/util/LinkedHashMap;-><init>()V

    .line 27
    .line 28
    .line 29
    new-instance v14, Ljava/util/LinkedHashSet;

    .line 30
    .line 31
    invoke-direct {v14}, Ljava/util/LinkedHashSet;-><init>()V

    .line 32
    .line 33
    .line 34
    invoke-virtual/range {p0 .. p0}, Lcom/dsh/mobile/TaskKeepAliveService$PollSnapshot;->getActiveBaseIndex()Ljava/util/Map;

    .line 35
    .line 36
    .line 37
    move-result-object v1

    .line 38
    invoke-static {v1}, Lfp1;->l(Ljava/util/Map;)Ljava/util/LinkedHashMap;

    .line 39
    .line 40
    .line 41
    move-result-object v15

    .line 42
    new-instance v12, Ljava/util/LinkedHashSet;

    .line 43
    .line 44
    invoke-direct {v12}, Ljava/util/LinkedHashSet;-><init>()V

    .line 45
    .line 46
    .line 47
    move-object/from16 v16, v11

    .line 48
    .line 49
    new-instance v11, Ljava/util/LinkedHashSet;

    .line 50
    .line 51
    invoke-direct {v11}, Ljava/util/LinkedHashSet;-><init>()V

    .line 52
    .line 53
    .line 54
    new-instance v17, Ljava/util/LinkedHashSet;

    .line 55
    .line 56
    invoke-direct/range {v17 .. v17}, Ljava/util/LinkedHashSet;-><init>()V

    .line 57
    .line 58
    .line 59
    invoke-virtual/range {p0 .. p0}, Lcom/dsh/mobile/TaskKeepAliveService$PollSnapshot;->getRevisions()Ljava/util/Map;

    .line 60
    .line 61
    .line 62
    move-result-object v1

    .line 63
    invoke-static {v1}, Lfp1;->l(Ljava/util/Map;)Ljava/util/LinkedHashMap;

    .line 64
    .line 65
    .line 66
    move-result-object v1

    .line 67
    invoke-virtual/range {p0 .. p0}, Lcom/dsh/mobile/TaskKeepAliveService$PollSnapshot;->getLegacyInstances()Ljava/util/Set;

    .line 68
    .line 69
    .line 70
    move-result-object v2

    .line 71
    invoke-static {v2}, Lp20;->Z(Ljava/lang/Iterable;)Ljava/util/Set;

    .line 72
    .line 73
    .line 74
    move-result-object v2

    .line 75
    invoke-virtual/range {p0 .. p0}, Lcom/dsh/mobile/TaskKeepAliveService$PollSnapshot;->getConfigs()Ljava/util/List;

    .line 76
    .line 77
    .line 78
    move-result-object v3

    .line 79
    invoke-interface {v3}, Ljava/util/List;->iterator()Ljava/util/Iterator;

    .line 80
    .line 81
    .line 82
    move-result-object v18

    .line 83
    :goto_0
    invoke-interface/range {v18 .. v18}, Ljava/util/Iterator;->hasNext()Z

    .line 84
    .line 85
    .line 86
    move-result v3

    .line 87
    if-eqz v3, :cond_10

    .line 88
    .line 89
    invoke-interface/range {v18 .. v18}, Ljava/util/Iterator;->next()Ljava/lang/Object;

    .line 90
    .line 91
    .line 92
    move-result-object v3

    .line 93
    check-cast v3, Lcom/dsh/mobile/TaskKeepAliveService$TargetConfig;

    .line 94
    .line 95
    iget-object v4, v0, Lcom/dsh/mobile/TaskKeepAliveService;->pausedUntil:Ljava/util/Map;

    .line 96
    .line 97
    invoke-virtual {v3}, Lcom/dsh/mobile/TaskKeepAliveService$TargetConfig;->getInstanceId()Ljava/lang/String;

    .line 98
    .line 99
    .line 100
    move-result-object v5

    .line 101
    invoke-interface {v4, v5}, Ljava/util/Map;->get(Ljava/lang/Object;)Ljava/lang/Object;

    .line 102
    .line 103
    .line 104
    move-result-object v4

    .line 105
    check-cast v4, Ljava/lang/Long;

    .line 106
    .line 107
    if-eqz v4, :cond_0

    .line 108
    .line 109
    invoke-virtual {v4}, Ljava/lang/Long;->longValue()J

    .line 110
    .line 111
    .line 112
    move-result-wide v4

    .line 113
    goto :goto_1

    .line 114
    :cond_0
    const-wide/16 v4, 0x0

    .line 115
    .line 116
    :goto_1
    invoke-static {}, Ljava/lang/System;->currentTimeMillis()J

    .line 117
    .line 118
    .line 119
    move-result-wide v6

    .line 120
    cmp-long v4, v4, v6

    .line 121
    .line 122
    if-gtz v4, :cond_f

    .line 123
    .line 124
    invoke-virtual/range {p0 .. p0}, Lcom/dsh/mobile/TaskKeepAliveService$PollSnapshot;->getActiveBaseIndex()Ljava/util/Map;

    .line 125
    .line 126
    .line 127
    move-result-object v4

    .line 128
    invoke-virtual {v3}, Lcom/dsh/mobile/TaskKeepAliveService$TargetConfig;->getInstanceId()Ljava/lang/String;

    .line 129
    .line 130
    .line 131
    move-result-object v5

    .line 132
    invoke-interface {v4, v5}, Ljava/util/Map;->get(Ljava/lang/Object;)Ljava/lang/Object;

    .line 133
    .line 134
    .line 135
    move-result-object v4

    .line 136
    check-cast v4, Ljava/lang/Integer;

    .line 137
    .line 138
    const/4 v5, 0x0

    .line 139
    if-eqz v4, :cond_1

    .line 140
    .line 141
    invoke-virtual {v4}, Ljava/lang/Integer;->intValue()I

    .line 142
    .line 143
    .line 144
    move-result v4

    .line 145
    goto :goto_2

    .line 146
    :cond_1
    move v4, v5

    .line 147
    :goto_2
    invoke-virtual {v3}, Lcom/dsh/mobile/TaskKeepAliveService$TargetConfig;->getInstanceId()Ljava/lang/String;

    .line 148
    .line 149
    .line 150
    move-result-object v6

    .line 151
    invoke-interface {v2, v6}, Ljava/util/Set;->contains(Ljava/lang/Object;)Z

    .line 152
    .line 153
    .line 154
    move-result v6

    .line 155
    const/16 v19, 0x0

    .line 156
    .line 157
    const/16 v20, 0x1

    .line 158
    .line 159
    if-nez v6, :cond_8

    .line 160
    .line 161
    invoke-virtual {v3}, Lcom/dsh/mobile/TaskKeepAliveService$TargetConfig;->getInstanceId()Ljava/lang/String;

    .line 162
    .line 163
    .line 164
    move-result-object v6

    .line 165
    invoke-virtual {v1, v6}, Ljava/util/LinkedHashMap;->get(Ljava/lang/Object;)Ljava/lang/Object;

    .line 166
    .line 167
    .line 168
    move-result-object v6

    .line 169
    check-cast v6, Ljava/lang/String;

    .line 170
    .line 171
    move-object v7, v2

    .line 172
    move-object v2, v6

    .line 173
    const/16 v6, 0x18

    .line 174
    .line 175
    move-object/from16 v21, v7

    .line 176
    .line 177
    const/4 v7, 0x0

    .line 178
    move-object/from16 v22, v1

    .line 179
    .line 180
    move-object v1, v3

    .line 181
    move v3, v4

    .line 182
    const/4 v4, 0x0

    .line 183
    const/4 v5, 0x0

    .line 184
    move-object/from16 v24, v21

    .line 185
    .line 186
    move-object/from16 v21, v13

    .line 187
    .line 188
    move-object/from16 v13, v24

    .line 189
    .line 190
    move-object/from16 v24, v8

    .line 191
    .line 192
    move-object/from16 v8, v22

    .line 193
    .line 194
    invoke-static/range {v0 .. v7}, Lcom/dsh/mobile/TaskKeepAliveService;->fetchMonitor$default(Lcom/dsh/mobile/TaskKeepAliveService;Lcom/dsh/mobile/TaskKeepAliveService$TargetConfig;Ljava/lang/String;IILjava/lang/String;ILjava/lang/Object;)Lcom/dsh/mobile/TaskKeepAliveService$FetchResult;

    .line 195
    .line 196
    .line 197
    move-result-object v2

    .line 198
    instance-of v4, v2, Lcom/dsh/mobile/TaskKeepAliveService$FetchResult$Unchanged;

    .line 199
    .line 200
    if-eqz v4, :cond_2

    .line 201
    .line 202
    invoke-virtual {v1}, Lcom/dsh/mobile/TaskKeepAliveService$TargetConfig;->getInstanceId()Ljava/lang/String;

    .line 203
    .line 204
    .line 205
    move-result-object v4

    .line 206
    check-cast v2, Lcom/dsh/mobile/TaskKeepAliveService$FetchResult$Unchanged;

    .line 207
    .line 208
    invoke-virtual {v2}, Lcom/dsh/mobile/TaskKeepAliveService$FetchResult$Unchanged;->getIndex()I

    .line 209
    .line 210
    .line 211
    move-result v5

    .line 212
    invoke-static {v5}, Ljava/lang/Integer;->valueOf(I)Ljava/lang/Integer;

    .line 213
    .line 214
    .line 215
    move-result-object v5

    .line 216
    invoke-interface {v15, v4, v5}, Ljava/util/Map;->put(Ljava/lang/Object;Ljava/lang/Object;)Ljava/lang/Object;

    .line 217
    .line 218
    .line 219
    invoke-virtual {v1}, Lcom/dsh/mobile/TaskKeepAliveService$TargetConfig;->getInstanceId()Ljava/lang/String;

    .line 220
    .line 221
    .line 222
    move-result-object v4

    .line 223
    invoke-virtual {v2}, Lcom/dsh/mobile/TaskKeepAliveService$FetchResult$Unchanged;->getRevision()Ljava/lang/String;

    .line 224
    .line 225
    .line 226
    move-result-object v2

    .line 227
    invoke-interface {v8, v4, v2}, Ljava/util/Map;->put(Ljava/lang/Object;Ljava/lang/Object;)Ljava/lang/Object;

    .line 228
    .line 229
    .line 230
    move/from16 v2, v20

    .line 231
    .line 232
    move v5, v2

    .line 233
    goto/16 :goto_5

    .line 234
    .line 235
    :cond_2
    instance-of v4, v2, Lcom/dsh/mobile/TaskKeepAliveService$FetchResult$Items;

    .line 236
    .line 237
    if-eqz v4, :cond_5

    .line 238
    .line 239
    invoke-virtual {v1}, Lcom/dsh/mobile/TaskKeepAliveService$TargetConfig;->getInstanceId()Ljava/lang/String;

    .line 240
    .line 241
    .line 242
    move-result-object v4

    .line 243
    check-cast v2, Lcom/dsh/mobile/TaskKeepAliveService$FetchResult$Items;

    .line 244
    .line 245
    invoke-virtual {v2}, Lcom/dsh/mobile/TaskKeepAliveService$FetchResult$Items;->getIndex()I

    .line 246
    .line 247
    .line 248
    move-result v5

    .line 249
    invoke-static {v5}, Ljava/lang/Integer;->valueOf(I)Ljava/lang/Integer;

    .line 250
    .line 251
    .line 252
    move-result-object v5

    .line 253
    invoke-interface {v15, v4, v5}, Ljava/util/Map;->put(Ljava/lang/Object;Ljava/lang/Object;)Ljava/lang/Object;

    .line 254
    .line 255
    .line 256
    invoke-virtual {v1}, Lcom/dsh/mobile/TaskKeepAliveService$TargetConfig;->getInstanceId()Ljava/lang/String;

    .line 257
    .line 258
    .line 259
    move-result-object v4

    .line 260
    invoke-interface {v12, v4}, Ljava/util/Collection;->add(Ljava/lang/Object;)Z

    .line 261
    .line 262
    .line 263
    invoke-virtual {v2}, Lcom/dsh/mobile/TaskKeepAliveService$FetchResult$Items;->getRevision()Ljava/lang/String;

    .line 264
    .line 265
    .line 266
    move-result-object v4

    .line 267
    if-eqz v4, :cond_4

    .line 268
    .line 269
    invoke-static {v4}, Lrq2;->x(Ljava/lang/CharSequence;)Z

    .line 270
    .line 271
    .line 272
    move-result v5

    .line 273
    if-eqz v5, :cond_3

    .line 274
    .line 275
    move-object/from16 v4, v19

    .line 276
    .line 277
    :cond_3
    if-eqz v4, :cond_4

    .line 278
    .line 279
    invoke-virtual {v1}, Lcom/dsh/mobile/TaskKeepAliveService$TargetConfig;->getInstanceId()Ljava/lang/String;

    .line 280
    .line 281
    .line 282
    move-result-object v5

    .line 283
    invoke-interface {v8, v5, v4}, Ljava/util/Map;->put(Ljava/lang/Object;Ljava/lang/Object;)Ljava/lang/Object;

    .line 284
    .line 285
    .line 286
    :cond_4
    invoke-virtual {v2}, Lcom/dsh/mobile/TaskKeepAliveService$FetchResult$Items;->getItems()Lorg/json/JSONArray;

    .line 287
    .line 288
    .line 289
    move-result-object v19

    .line 290
    move/from16 v2, v20

    .line 291
    .line 292
    :goto_3
    const/4 v5, 0x0

    .line 293
    goto :goto_5

    .line 294
    :cond_5
    sget-object v4, Lcom/dsh/mobile/TaskKeepAliveService$FetchResult$Unsupported;->INSTANCE:Lcom/dsh/mobile/TaskKeepAliveService$FetchResult$Unsupported;

    .line 295
    .line 296
    invoke-static {v2, v4}, Lag1;->b(Ljava/lang/Object;Ljava/lang/Object;)Z

    .line 297
    .line 298
    .line 299
    move-result v4

    .line 300
    if-eqz v4, :cond_6

    .line 301
    .line 302
    invoke-virtual {v1}, Lcom/dsh/mobile/TaskKeepAliveService$TargetConfig;->getInstanceId()Ljava/lang/String;

    .line 303
    .line 304
    .line 305
    move-result-object v2

    .line 306
    invoke-interface {v13, v2}, Ljava/util/Collection;->add(Ljava/lang/Object;)Z

    .line 307
    .line 308
    .line 309
    goto :goto_4

    .line 310
    :cond_6
    instance-of v4, v2, Lcom/dsh/mobile/TaskKeepAliveService$FetchResult$Migrated;

    .line 311
    .line 312
    if-eqz v4, :cond_7

    .line 313
    .line 314
    invoke-virtual {v1}, Lcom/dsh/mobile/TaskKeepAliveService$TargetConfig;->getInstanceId()Ljava/lang/String;

    .line 315
    .line 316
    .line 317
    move-result-object v4

    .line 318
    check-cast v2, Lcom/dsh/mobile/TaskKeepAliveService$FetchResult$Migrated;

    .line 319
    .line 320
    invoke-virtual {v2}, Lcom/dsh/mobile/TaskKeepAliveService$FetchResult$Migrated;->getIndex()I

    .line 321
    .line 322
    .line 323
    move-result v5

    .line 324
    invoke-virtual {v2}, Lcom/dsh/mobile/TaskKeepAliveService$FetchResult$Migrated;->getTo()Ljava/lang/String;

    .line 325
    .line 326
    .line 327
    move-result-object v6

    .line 328
    invoke-direct {v0, v4, v5, v6}, Lcom/dsh/mobile/TaskKeepAliveService;->applyMigratedBase(Ljava/lang/String;ILjava/lang/String;)V

    .line 329
    .line 330
    .line 331
    invoke-virtual {v1}, Lcom/dsh/mobile/TaskKeepAliveService$TargetConfig;->getInstanceId()Ljava/lang/String;

    .line 332
    .line 333
    .line 334
    move-result-object v4

    .line 335
    invoke-virtual {v2}, Lcom/dsh/mobile/TaskKeepAliveService$FetchResult$Migrated;->getIndex()I

    .line 336
    .line 337
    .line 338
    move-result v2

    .line 339
    invoke-static {v2}, Ljava/lang/Integer;->valueOf(I)Ljava/lang/Integer;

    .line 340
    .line 341
    .line 342
    move-result-object v2

    .line 343
    invoke-interface {v15, v4, v2}, Ljava/util/Map;->put(Ljava/lang/Object;Ljava/lang/Object;)Ljava/lang/Object;

    .line 344
    .line 345
    .line 346
    goto :goto_4

    .line 347
    :cond_7
    sget-object v4, Lcom/dsh/mobile/TaskKeepAliveService$FetchResult$Failed;->INSTANCE:Lcom/dsh/mobile/TaskKeepAliveService$FetchResult$Failed;

    .line 348
    .line 349
    invoke-static {v2, v4}, Lag1;->b(Ljava/lang/Object;Ljava/lang/Object;)Z

    .line 350
    .line 351
    .line 352
    move-result v4

    .line 353
    if-nez v4, :cond_9

    .line 354
    .line 355
    invoke-static {v2}, Loy3;->c(Ljava/lang/Object;)V

    .line 356
    .line 357
    .line 358
    throw v19

    .line 359
    :cond_8
    move-object/from16 v24, v8

    .line 360
    .line 361
    move-object/from16 v21, v13

    .line 362
    .line 363
    move-object v8, v1

    .line 364
    move-object v13, v2

    .line 365
    move-object v1, v3

    .line 366
    move v3, v4

    .line 367
    :cond_9
    :goto_4
    const/4 v2, 0x0

    .line 368
    goto :goto_3

    .line 369
    :goto_5
    if-eqz v5, :cond_b

    .line 370
    .line 371
    invoke-direct {v0, v1, v2}, Lcom/dsh/mobile/TaskKeepAliveService;->noteOutcome(Lcom/dsh/mobile/TaskKeepAliveService$TargetConfig;Z)V

    .line 372
    .line 373
    .line 374
    :cond_a
    :goto_6
    move-object v1, v8

    .line 375
    move-object v2, v13

    .line 376
    move-object/from16 v13, v21

    .line 377
    .line 378
    move-object/from16 v8, v24

    .line 379
    .line 380
    goto/16 :goto_0

    .line 381
    .line 382
    :cond_b
    if-nez v19, :cond_d

    .line 383
    .line 384
    invoke-direct {v0, v1, v3}, Lcom/dsh/mobile/TaskKeepAliveService;->fetchSessions(Lcom/dsh/mobile/TaskKeepAliveService$TargetConfig;I)Lcom/dsh/mobile/TaskKeepAliveService$ListFetch;

    .line 385
    .line 386
    .line 387
    move-result-object v2

    .line 388
    if-nez v2, :cond_c

    .line 389
    .line 390
    const/4 v3, 0x0

    .line 391
    invoke-direct {v0, v1, v3}, Lcom/dsh/mobile/TaskKeepAliveService;->noteOutcome(Lcom/dsh/mobile/TaskKeepAliveService$TargetConfig;Z)V

    .line 392
    .line 393
    .line 394
    goto :goto_6

    .line 395
    :cond_c
    invoke-virtual {v1}, Lcom/dsh/mobile/TaskKeepAliveService$TargetConfig;->getInstanceId()Ljava/lang/String;

    .line 396
    .line 397
    .line 398
    move-result-object v3

    .line 399
    invoke-virtual {v2}, Lcom/dsh/mobile/TaskKeepAliveService$ListFetch;->getIndex()I

    .line 400
    .line 401
    .line 402
    move-result v4

    .line 403
    invoke-static {v4}, Ljava/lang/Integer;->valueOf(I)Ljava/lang/Integer;

    .line 404
    .line 405
    .line 406
    move-result-object v4

    .line 407
    invoke-interface {v15, v3, v4}, Ljava/util/Map;->put(Ljava/lang/Object;Ljava/lang/Object;)Ljava/lang/Object;

    .line 408
    .line 409
    .line 410
    invoke-virtual {v1}, Lcom/dsh/mobile/TaskKeepAliveService$TargetConfig;->getInstanceId()Ljava/lang/String;

    .line 411
    .line 412
    .line 413
    move-result-object v3

    .line 414
    invoke-interface {v12, v3}, Ljava/util/Collection;->add(Ljava/lang/Object;)Z

    .line 415
    .line 416
    .line 417
    invoke-virtual {v2}, Lcom/dsh/mobile/TaskKeepAliveService$ListFetch;->getItems()Lorg/json/JSONArray;

    .line 418
    .line 419
    .line 420
    move-result-object v19

    .line 421
    :goto_7
    move-object/from16 v2, v19

    .line 422
    .line 423
    goto :goto_8

    .line 424
    :cond_d
    move/from16 v20, v2

    .line 425
    .line 426
    goto :goto_7

    .line 427
    :goto_8
    if-eqz v2, :cond_a

    .line 428
    .line 429
    invoke-virtual/range {p0 .. p0}, Lcom/dsh/mobile/TaskKeepAliveService$PollSnapshot;->getStates()Ljava/util/Map;

    .line 430
    .line 431
    .line 432
    move-result-object v3

    .line 433
    invoke-virtual/range {p0 .. p0}, Lcom/dsh/mobile/TaskKeepAliveService$PollSnapshot;->getSeenTurns()Ljava/util/Map;

    .line 434
    .line 435
    .line 436
    move-result-object v4

    .line 437
    invoke-virtual/range {p0 .. p0}, Lcom/dsh/mobile/TaskKeepAliveService$PollSnapshot;->getSeenEndedAt()Ljava/util/Map;

    .line 438
    .line 439
    .line 440
    move-result-object v5

    .line 441
    move-object/from16 v22, v8

    .line 442
    .line 443
    move-object v7, v9

    .line 444
    move-object/from16 v6, v16

    .line 445
    .line 446
    move-object/from16 v9, v21

    .line 447
    .line 448
    move-object/from16 v8, v24

    .line 449
    .line 450
    move-object/from16 v16, v12

    .line 451
    .line 452
    move-object/from16 v21, v13

    .line 453
    .line 454
    move-object/from16 v12, v17

    .line 455
    .line 456
    move/from16 v13, v20

    .line 457
    .line 458
    invoke-direct/range {v0 .. v12}, Lcom/dsh/mobile/TaskKeepAliveService;->observeItems(Lcom/dsh/mobile/TaskKeepAliveService$TargetConfig;Lorg/json/JSONArray;Ljava/util/Map;Ljava/util/Map;Ljava/util/Map;Ljava/util/Map;Ljava/util/Map;Ljava/util/Map;Ljava/util/Map;Ljava/util/List;Ljava/util/Set;Ljava/util/Set;)Z

    .line 459
    .line 460
    .line 461
    move-result v2

    .line 462
    move-object v3, v6

    .line 463
    move-object v5, v7

    .line 464
    move-object v6, v8

    .line 465
    move-object v4, v10

    .line 466
    if-eqz v2, :cond_e

    .line 467
    .line 468
    invoke-virtual {v1}, Lcom/dsh/mobile/TaskKeepAliveService$TargetConfig;->getInstanceId()Ljava/lang/String;

    .line 469
    .line 470
    .line 471
    move-result-object v2

    .line 472
    invoke-interface {v14, v2}, Ljava/util/Collection;->add(Ljava/lang/Object;)Z

    .line 473
    .line 474
    .line 475
    :cond_e
    invoke-direct {v0, v1, v13}, Lcom/dsh/mobile/TaskKeepAliveService;->noteOutcome(Lcom/dsh/mobile/TaskKeepAliveService$TargetConfig;Z)V

    .line 476
    .line 477
    .line 478
    move-object v10, v4

    .line 479
    move-object v8, v6

    .line 480
    move-object v13, v9

    .line 481
    move-object/from16 v17, v12

    .line 482
    .line 483
    move-object/from16 v12, v16

    .line 484
    .line 485
    move-object/from16 v2, v21

    .line 486
    .line 487
    move-object/from16 v1, v22

    .line 488
    .line 489
    move-object/from16 v16, v3

    .line 490
    .line 491
    move-object v9, v5

    .line 492
    goto/16 :goto_0

    .line 493
    .line 494
    :cond_f
    move-object/from16 v3, v16

    .line 495
    .line 496
    move-object/from16 v16, v3

    .line 497
    .line 498
    goto/16 :goto_0

    .line 499
    .line 500
    :cond_10
    move-object/from16 v22, v1

    .line 501
    .line 502
    move-object/from16 v21, v2

    .line 503
    .line 504
    move-object v6, v8

    .line 505
    move-object v5, v9

    .line 506
    move-object v4, v10

    .line 507
    move-object/from16 v3, v16

    .line 508
    .line 509
    move-object/from16 v16, v12

    .line 510
    .line 511
    move-object/from16 v12, v17

    .line 512
    .line 513
    iget-object v1, v0, Lcom/dsh/mobile/TaskKeepAliveService;->handler:Landroid/os/Handler;

    .line 514
    .line 515
    new-instance v0, Lcom/dsh/mobile/n;

    .line 516
    .line 517
    move-object/from16 v2, p0

    .line 518
    .line 519
    move-object v7, v15

    .line 520
    move-object/from16 v8, v16

    .line 521
    .line 522
    move-object/from16 v10, v21

    .line 523
    .line 524
    move-object/from16 v9, v22

    .line 525
    .line 526
    move-object v15, v1

    .line 527
    move-object/from16 v1, p1

    .line 528
    .line 529
    invoke-direct/range {v0 .. v14}, Lcom/dsh/mobile/n;-><init>(Lcom/dsh/mobile/TaskKeepAliveService;Lcom/dsh/mobile/TaskKeepAliveService$PollSnapshot;Ljava/util/LinkedHashMap;Ljava/util/ArrayList;Ljava/util/LinkedHashMap;Ljava/util/LinkedHashMap;Ljava/util/LinkedHashMap;Ljava/util/LinkedHashSet;Ljava/util/LinkedHashMap;Ljava/util/Set;Ljava/util/LinkedHashSet;Ljava/util/LinkedHashSet;Ljava/util/LinkedHashMap;Ljava/util/LinkedHashSet;)V

    .line 530
    .line 531
    .line 532
    invoke-virtual {v15, v0}, Landroid/os/Handler;->post(Ljava/lang/Runnable;)Z

    .line 533
    .line 534
    .line 535
    return-void
.end method

.method private static final poll$lambda$0$2(Lcom/dsh/mobile/TaskKeepAliveService;Lcom/dsh/mobile/TaskKeepAliveService$PollSnapshot;Ljava/util/Map;Ljava/util/List;Ljava/util/Map;Ljava/util/Map;Ljava/util/Map;Ljava/util/Set;Ljava/util/Map;Ljava/util/Set;Ljava/util/Set;Ljava/util/Set;Ljava/util/Map;Ljava/util/Set;)V
    .locals 15

    .line 1
    invoke-virtual/range {p1 .. p1}, Lcom/dsh/mobile/TaskKeepAliveService$PollSnapshot;->getGeneration()J

    .line 2
    .line 3
    .line 4
    move-result-wide v1

    .line 5
    move-object v0, p0

    .line 6
    move-object/from16 v3, p2

    .line 7
    .line 8
    move-object/from16 v4, p3

    .line 9
    .line 10
    move-object/from16 v5, p4

    .line 11
    .line 12
    move-object/from16 v6, p5

    .line 13
    .line 14
    move-object/from16 v7, p6

    .line 15
    .line 16
    move-object/from16 v8, p7

    .line 17
    .line 18
    move-object/from16 v9, p8

    .line 19
    .line 20
    move-object/from16 v10, p9

    .line 21
    .line 22
    move-object/from16 v11, p10

    .line 23
    .line 24
    move-object/from16 v12, p11

    .line 25
    .line 26
    move-object/from16 v13, p12

    .line 27
    .line 28
    move-object/from16 v14, p13

    .line 29
    .line 30
    invoke-direct/range {v0 .. v14}, Lcom/dsh/mobile/TaskKeepAliveService;->applyPollResult(JLjava/util/Map;Ljava/util/List;Ljava/util/Map;Ljava/util/Map;Ljava/util/Map;Ljava/util/Set;Ljava/util/Map;Ljava/util/Set;Ljava/util/Set;Ljava/util/Set;Ljava/util/Map;Ljava/util/Set;)V

    .line 31
    .line 32
    .line 33
    return-void
.end method

.method private final postJson(Ljava/lang/String;Lcom/dsh/mobile/TaskKeepAliveService$TargetConfig;[BILkotlin/jvm/functions/Function1;)Li12;
    .locals 13
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "(",
            "Ljava/lang/String;",
            "Lcom/dsh/mobile/TaskKeepAliveService$TargetConfig;",
            "[BI",
            "Lkotlin/jvm/functions/Function1;",
            ")",
            "Li12;"
        }
    .end annotation

    .line 1
    move-object/from16 v0, p3

    .line 2
    .line 3
    move/from16 v1, p4

    .line 4
    .line 5
    move-object/from16 v3, p5

    .line 6
    .line 7
    new-instance v4, Ljava/net/URL;

    .line 8
    .line 9
    invoke-direct {v4, p1}, Ljava/net/URL;-><init>(Ljava/lang/String;)V

    .line 10
    .line 11
    .line 12
    invoke-virtual {v4}, Ljava/net/URL;->openConnection()Ljava/net/URLConnection;

    .line 13
    .line 14
    .line 15
    move-result-object v4

    .line 16
    invoke-virtual {v4}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 17
    .line 18
    .line 19
    move-object v8, v4

    .line 20
    check-cast v8, Ljava/net/HttpURLConnection;

    .line 21
    .line 22
    const-string v4, "POST"

    .line 23
    .line 24
    invoke-virtual {v8, v4}, Ljava/net/HttpURLConnection;->setRequestMethod(Ljava/lang/String;)V

    .line 25
    .line 26
    .line 27
    const/16 v5, 0xfa0

    .line 28
    .line 29
    invoke-static {v5, v1}, Ljava/lang/Math;->min(II)I

    .line 30
    .line 31
    .line 32
    move-result v5

    .line 33
    invoke-virtual {v8, v5}, Ljava/net/URLConnection;->setConnectTimeout(I)V

    .line 34
    .line 35
    .line 36
    invoke-virtual {v8, v1}, Ljava/net/URLConnection;->setReadTimeout(I)V

    .line 37
    .line 38
    .line 39
    const/4 v1, 0x1

    .line 40
    invoke-virtual {v8, v1}, Ljava/net/URLConnection;->setDoOutput(Z)V

    .line 41
    .line 42
    .line 43
    const-string v1, "Cookie"

    .line 44
    .line 45
    invoke-virtual {p2}, Lcom/dsh/mobile/TaskKeepAliveService$TargetConfig;->getCookie()Ljava/lang/String;

    .line 46
    .line 47
    .line 48
    move-result-object v5

    .line 49
    invoke-virtual {v8, v1, v5}, Ljava/net/URLConnection;->setRequestProperty(Ljava/lang/String;Ljava/lang/String;)V

    .line 50
    .line 51
    .line 52
    invoke-virtual {p2}, Lcom/dsh/mobile/TaskKeepAliveService$TargetConfig;->getToken()Ljava/lang/String;

    .line 53
    .line 54
    .line 55
    move-result-object v1

    .line 56
    new-instance v5, Ljava/lang/StringBuilder;

    .line 57
    .line 58
    const-string v6, "Bearer "

    .line 59
    .line 60
    invoke-direct {v5, v6}, Ljava/lang/StringBuilder;-><init>(Ljava/lang/String;)V

    .line 61
    .line 62
    .line 63
    invoke-virtual {v5, v1}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 64
    .line 65
    .line 66
    invoke-virtual {v5}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    .line 67
    .line 68
    .line 69
    move-result-object v1

    .line 70
    const-string v5, "Authorization"

    .line 71
    .line 72
    invoke-virtual {v8, v5, v1}, Ljava/net/URLConnection;->setRequestProperty(Ljava/lang/String;Ljava/lang/String;)V

    .line 73
    .line 74
    .line 75
    const-string v1, "X-Dsh-Instance"

    .line 76
    .line 77
    invoke-virtual {p2}, Lcom/dsh/mobile/TaskKeepAliveService$TargetConfig;->getInstanceId()Ljava/lang/String;

    .line 78
    .line 79
    .line 80
    move-result-object v5

    .line 81
    invoke-virtual {v8, v1, v5}, Ljava/net/URLConnection;->setRequestProperty(Ljava/lang/String;Ljava/lang/String;)V

    .line 82
    .line 83
    .line 84
    invoke-virtual {p2}, Lcom/dsh/mobile/TaskKeepAliveService$TargetConfig;->getDeviceId()Ljava/lang/String;

    .line 85
    .line 86
    .line 87
    move-result-object v1

    .line 88
    invoke-static {v1}, Lrq2;->x(Ljava/lang/CharSequence;)Z

    .line 89
    .line 90
    .line 91
    move-result v5

    .line 92
    const/4 v9, 0x0

    .line 93
    if-eqz v5, :cond_0

    .line 94
    .line 95
    move-object v1, v9

    .line 96
    :cond_0
    if-eqz v1, :cond_1

    .line 97
    .line 98
    const-string v5, "X-Dsh-Device"

    .line 99
    .line 100
    invoke-virtual {v8, v5, v1}, Ljava/net/URLConnection;->setRequestProperty(Ljava/lang/String;Ljava/lang/String;)V

    .line 101
    .line 102
    .line 103
    :cond_1
    const-string v1, "Accept-Encoding"

    .line 104
    .line 105
    const-string v5, "identity"

    .line 106
    .line 107
    invoke-virtual {v8, v1, v5}, Ljava/net/URLConnection;->setRequestProperty(Ljava/lang/String;Ljava/lang/String;)V

    .line 108
    .line 109
    .line 110
    const-string v1, "Content-Type"

    .line 111
    .line 112
    const-string v5, "application/json"

    .line 113
    .line 114
    invoke-virtual {v8, v1, v5}, Ljava/net/URLConnection;->setRequestProperty(Ljava/lang/String;Ljava/lang/String;)V

    .line 115
    .line 116
    .line 117
    if-eqz v3, :cond_2

    .line 118
    .line 119
    invoke-interface {v3, v8}, Lkotlin/jvm/functions/Function1;->invoke(Ljava/lang/Object;)Ljava/lang/Object;

    .line 120
    .line 121
    .line 122
    :cond_2
    invoke-virtual {p2}, Lcom/dsh/mobile/TaskKeepAliveService$TargetConfig;->getEnvelopeKeys()Lcom/dsh/mobile/DeviceEnvelope$Keys;

    .line 123
    .line 124
    .line 125
    move-result-object v10

    .line 126
    if-nez v10, :cond_3

    .line 127
    .line 128
    array-length v1, v0

    .line 129
    invoke-virtual {v8, v1}, Ljava/net/HttpURLConnection;->setFixedLengthStreamingMode(I)V

    .line 130
    .line 131
    .line 132
    invoke-virtual {v8}, Ljava/net/URLConnection;->getOutputStream()Ljava/io/OutputStream;

    .line 133
    .line 134
    .line 135
    move-result-object v1

    .line 136
    :try_start_0
    invoke-virtual {v1, v0}, Ljava/io/OutputStream;->write([B)V
    :try_end_0
    .catchall {:try_start_0 .. :try_end_0} :catchall_0

    .line 137
    .line 138
    .line 139
    invoke-static {v1, v9}, Lfy3;->a(Ljava/io/Closeable;Ljava/lang/Throwable;)V

    .line 140
    .line 141
    .line 142
    new-instance v0, Li12;

    .line 143
    .line 144
    invoke-direct {v0, v8, v9}, Li12;-><init>(Ljava/lang/Object;Ljava/lang/Object;)V

    .line 145
    .line 146
    .line 147
    return-object v0

    .line 148
    :catchall_0
    move-exception v0

    .line 149
    move-object v2, v0

    .line 150
    :try_start_1
    throw v2
    :try_end_1
    .catchall {:try_start_1 .. :try_end_1} :catchall_1

    .line 151
    :catchall_1
    move-exception v0

    .line 152
    invoke-static {v1, v2}, Lfy3;->a(Ljava/io/Closeable;Ljava/lang/Throwable;)V

    .line 153
    .line 154
    .line 155
    throw v0

    .line 156
    :cond_3
    invoke-static {}, Ljava/lang/System;->currentTimeMillis()J

    .line 157
    .line 158
    .line 159
    move-result-wide v5

    .line 160
    invoke-virtual {p2}, Lcom/dsh/mobile/TaskKeepAliveService$TargetConfig;->getClockSkewMs()J

    .line 161
    .line 162
    .line 163
    move-result-wide v11

    .line 164
    sub-long/2addr v5, v11

    .line 165
    sget-object v1, Lcom/dsh/mobile/DeviceEnvelope;->INSTANCE:Lcom/dsh/mobile/DeviceEnvelope;

    .line 166
    .line 167
    invoke-virtual {v1}, Lcom/dsh/mobile/DeviceEnvelope;->newNonceBytes()[B

    .line 168
    .line 169
    .line 170
    move-result-object v3

    .line 171
    move-wide v11, v5

    .line 172
    invoke-virtual {v1, v3}, Lcom/dsh/mobile/DeviceEnvelope;->b64urlText([B)Ljava/lang/String;

    .line 173
    .line 174
    .line 175
    move-result-object v6

    .line 176
    invoke-virtual {v1, v4, p1}, Lcom/dsh/mobile/DeviceEnvelope;->upAad(Ljava/lang/String;Ljava/lang/String;)Ljava/lang/String;

    .line 177
    .line 178
    .line 179
    move-result-object v4

    .line 180
    invoke-virtual {v1, v10, v3, v4, v0}, Lcom/dsh/mobile/DeviceEnvelope;->sealUp(Lcom/dsh/mobile/DeviceEnvelope$Keys;[BLjava/lang/String;[B)[B

    .line 181
    .line 182
    .line 183
    move-result-object v0

    .line 184
    invoke-virtual {v1, v3, v0}, Lcom/dsh/mobile/DeviceEnvelope;->wireBody([B[B)Ljava/lang/String;

    .line 185
    .line 186
    .line 187
    move-result-object v0

    .line 188
    sget-object v3, Lr00;->a:Ljava/nio/charset/Charset;

    .line 189
    .line 190
    invoke-virtual {v0, v3}, Ljava/lang/String;->getBytes(Ljava/nio/charset/Charset;)[B

    .line 191
    .line 192
    .line 193
    move-result-object v7

    .line 194
    invoke-virtual {v7}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 195
    .line 196
    .line 197
    const-string v0, "X-Dsh-Proto"

    .line 198
    .line 199
    const-string v3, "2"

    .line 200
    .line 201
    invoke-virtual {v8, v0, v3}, Ljava/net/URLConnection;->setRequestProperty(Ljava/lang/String;Ljava/lang/String;)V

    .line 202
    .line 203
    .line 204
    const-string v0, "X-Dsh-Key-Id"

    .line 205
    .line 206
    invoke-virtual {p2}, Lcom/dsh/mobile/TaskKeepAliveService$TargetConfig;->getKeyId()Ljava/lang/String;

    .line 207
    .line 208
    .line 209
    move-result-object v3

    .line 210
    invoke-virtual {v8, v0, v3}, Ljava/net/URLConnection;->setRequestProperty(Ljava/lang/String;Ljava/lang/String;)V

    .line 211
    .line 212
    .line 213
    const-string v0, "X-Dsh-Ts"

    .line 214
    .line 215
    invoke-static {v11, v12}, Ljava/lang/String;->valueOf(J)Ljava/lang/String;

    .line 216
    .line 217
    .line 218
    move-result-object v3

    .line 219
    invoke-virtual {v8, v0, v3}, Ljava/net/URLConnection;->setRequestProperty(Ljava/lang/String;Ljava/lang/String;)V

    .line 220
    .line 221
    .line 222
    const-string v0, "X-Dsh-Nonce"

    .line 223
    .line 224
    invoke-virtual {v8, v0, v6}, Ljava/net/URLConnection;->setRequestProperty(Ljava/lang/String;Ljava/lang/String;)V

    .line 225
    .line 226
    .line 227
    const-string v0, "POST"

    .line 228
    .line 229
    invoke-virtual {v1, p1}, Lcom/dsh/mobile/DeviceEnvelope;->signedQuery(Ljava/lang/String;)Ljava/lang/String;

    .line 230
    .line 231
    .line 232
    move-result-object v3

    .line 233
    move-object v2, v1

    .line 234
    move-object v1, v0

    .line 235
    move-object v0, v2

    .line 236
    move-object v2, p1

    .line 237
    move-wide v4, v11

    .line 238
    invoke-virtual/range {v0 .. v7}, Lcom/dsh/mobile/DeviceEnvelope;->canonical(Ljava/lang/String;Ljava/lang/String;Ljava/lang/String;JLjava/lang/String;[B)Ljava/lang/String;

    .line 239
    .line 240
    .line 241
    move-result-object v1

    .line 242
    move-object v4, v6

    .line 243
    invoke-virtual {v0, v10, v1}, Lcom/dsh/mobile/DeviceEnvelope;->sign(Lcom/dsh/mobile/DeviceEnvelope$Keys;Ljava/lang/String;)Ljava/lang/String;

    .line 244
    .line 245
    .line 246
    move-result-object v0

    .line 247
    const-string v1, "X-Dsh-Sig"

    .line 248
    .line 249
    invoke-virtual {v8, v1, v0}, Ljava/net/URLConnection;->setRequestProperty(Ljava/lang/String;Ljava/lang/String;)V

    .line 250
    .line 251
    .line 252
    array-length v0, v7

    .line 253
    invoke-virtual {v8, v0}, Ljava/net/HttpURLConnection;->setFixedLengthStreamingMode(I)V

    .line 254
    .line 255
    .line 256
    invoke-virtual {v8}, Ljava/net/URLConnection;->getOutputStream()Ljava/io/OutputStream;

    .line 257
    .line 258
    .line 259
    move-result-object v1

    .line 260
    :try_start_2
    invoke-virtual {v1, v7}, Ljava/io/OutputStream;->write([B)V
    :try_end_2
    .catchall {:try_start_2 .. :try_end_2} :catchall_2

    .line 261
    .line 262
    .line 263
    invoke-static {v1, v9}, Lfy3;->a(Ljava/io/Closeable;Ljava/lang/Throwable;)V

    .line 264
    .line 265
    .line 266
    new-instance v0, Lcom/dsh/mobile/TaskKeepAliveService$RequestSeal;

    .line 267
    .line 268
    move-object v5, p1

    .line 269
    move-object v1, v10

    .line 270
    move-wide v2, v11

    .line 271
    invoke-direct/range {v0 .. v5}, Lcom/dsh/mobile/TaskKeepAliveService$RequestSeal;-><init>(Lcom/dsh/mobile/DeviceEnvelope$Keys;JLjava/lang/String;Ljava/lang/String;)V

    .line 272
    .line 273
    .line 274
    new-instance v1, Li12;

    .line 275
    .line 276
    invoke-direct {v1, v8, v0}, Li12;-><init>(Ljava/lang/Object;Ljava/lang/Object;)V

    .line 277
    .line 278
    .line 279
    return-object v1

    .line 280
    :catchall_2
    move-exception v0

    .line 281
    move-object v2, v0

    .line 282
    :try_start_3
    throw v2
    :try_end_3
    .catchall {:try_start_3 .. :try_end_3} :catchall_3

    .line 283
    :catchall_3
    move-exception v0

    .line 284
    invoke-static {v1, v2}, Lfy3;->a(Ljava/io/Closeable;Ljava/lang/Throwable;)V

    .line 285
    .line 286
    .line 287
    throw v0
.end method

.method public static synthetic postJson$default(Lcom/dsh/mobile/TaskKeepAliveService;Ljava/lang/String;Lcom/dsh/mobile/TaskKeepAliveService$TargetConfig;[BILkotlin/jvm/functions/Function1;ILjava/lang/Object;)Li12;
    .locals 6

    .line 1
    and-int/lit8 p7, p6, 0x8

    .line 2
    .line 3
    if-eqz p7, :cond_0

    .line 4
    .line 5
    const/16 p4, 0x2710

    .line 6
    .line 7
    :cond_0
    move v4, p4

    .line 8
    and-int/lit8 p6, p6, 0x10

    .line 9
    .line 10
    if-eqz p6, :cond_1

    .line 11
    .line 12
    const/4 p5, 0x0

    .line 13
    :cond_1
    move-object v0, p0

    .line 14
    move-object v1, p1

    .line 15
    move-object v2, p2

    .line 16
    move-object v3, p3

    .line 17
    move-object v5, p5

    .line 18
    invoke-direct/range {v0 .. v5}, Lcom/dsh/mobile/TaskKeepAliveService;->postJson(Ljava/lang/String;Lcom/dsh/mobile/TaskKeepAliveService$TargetConfig;[BILkotlin/jvm/functions/Function1;)Li12;

    .line 19
    .line 20
    .line 21
    move-result-object p0

    .line 22
    return-object p0
.end method

.method private final prepareOutboxContent(Lcom/dsh/mobile/TaskKeepAliveService$TargetConfig;Lcom/dsh/mobile/TaskKeepAliveService$OutboxEntry;J)Lorg/json/JSONArray;
    .locals 37

    .line 1
    move-object/from16 v1, p0

    .line 2
    .line 3
    move-wide/from16 v2, p3

    .line 4
    .line 5
    invoke-virtual/range {p2 .. p2}, Lcom/dsh/mobile/TaskKeepAliveService$OutboxEntry;->getAttachments()Ljava/util/List;

    .line 6
    .line 7
    .line 8
    move-result-object v0

    .line 9
    new-instance v4, Ljava/util/ArrayList;

    .line 10
    .line 11
    const/16 v5, 0xa

    .line 12
    .line 13
    invoke-static {v0, v5}, Lr20;->m(Ljava/lang/Iterable;I)I

    .line 14
    .line 15
    .line 16
    move-result v5

    .line 17
    invoke-direct {v4, v5}, Ljava/util/ArrayList;-><init>(I)V

    .line 18
    .line 19
    .line 20
    invoke-interface {v0}, Ljava/lang/Iterable;->iterator()Ljava/util/Iterator;

    .line 21
    .line 22
    .line 23
    move-result-object v0

    .line 24
    :goto_0
    invoke-interface {v0}, Ljava/util/Iterator;->hasNext()Z

    .line 25
    .line 26
    .line 27
    move-result v5

    .line 28
    const/4 v6, 0x0

    .line 29
    if-eqz v5, :cond_1

    .line 30
    .line 31
    invoke-interface {v0}, Ljava/util/Iterator;->next()Ljava/lang/Object;

    .line 32
    .line 33
    .line 34
    move-result-object v5

    .line 35
    check-cast v5, Lcom/dsh/mobile/TaskKeepAliveService$OutboxAttachment;

    .line 36
    .line 37
    new-instance v7, Ljava/io/File;

    .line 38
    .line 39
    sget-object v8, Lcom/dsh/mobile/DSHUploadModule;->Companion:Lcom/dsh/mobile/DSHUploadModule$Companion;

    .line 40
    .line 41
    invoke-virtual {v5}, Lcom/dsh/mobile/TaskKeepAliveService$OutboxAttachment;->getUri()Ljava/lang/String;

    .line 42
    .line 43
    .line 44
    move-result-object v9

    .line 45
    invoke-virtual {v8, v9}, Lcom/dsh/mobile/DSHUploadModule$Companion;->localPath$com_dsh_mobile_app_directRelease(Ljava/lang/String;)Ljava/lang/String;

    .line 46
    .line 47
    .line 48
    move-result-object v8

    .line 49
    invoke-direct {v7, v8}, Ljava/io/File;-><init>(Ljava/lang/String;)V

    .line 50
    .line 51
    .line 52
    invoke-virtual {v5}, Lcom/dsh/mobile/TaskKeepAliveService$OutboxAttachment;->getMediaType()Ljava/lang/String;

    .line 53
    .line 54
    .line 55
    move-result-object v5

    .line 56
    const-string v8, "image/"

    .line 57
    .line 58
    invoke-static {v5, v8, v6}, Lzq2;->o(Ljava/lang/String;Ljava/lang/String;Z)Z

    .line 59
    .line 60
    .line 61
    move-result v5

    .line 62
    if-eqz v5, :cond_0

    .line 63
    .line 64
    invoke-virtual {v7}, Ljava/io/File;->isFile()Z

    .line 65
    .line 66
    .line 67
    move-result v5

    .line 68
    if-eqz v5, :cond_0

    .line 69
    .line 70
    invoke-virtual {v7}, Ljava/io/File;->canRead()Z

    .line 71
    .line 72
    .line 73
    move-result v5

    .line 74
    if-eqz v5, :cond_0

    .line 75
    .line 76
    invoke-virtual {v4, v7}, Ljava/util/ArrayList;->add(Ljava/lang/Object;)Z

    .line 77
    .line 78
    .line 79
    goto :goto_0

    .line 80
    :cond_0
    new-instance v8, Lcom/dsh/mobile/UploadFailure;

    .line 81
    .line 82
    const/16 v14, 0x18

    .line 83
    .line 84
    const/4 v15, 0x0

    .line 85
    const-string v9, "io"

    .line 86
    .line 87
    const-string v10, "\u9644\u4ef6\u526f\u672c\u5df2\u4e0d\u53ef\u8bfb"

    .line 88
    .line 89
    const/4 v11, 0x0

    .line 90
    const/4 v12, 0x0

    .line 91
    const/4 v13, 0x0

    .line 92
    invoke-direct/range {v8 .. v15}, Lcom/dsh/mobile/UploadFailure;-><init>(Ljava/lang/String;Ljava/lang/String;ZZLjava/lang/Long;ILkotlin/jvm/internal/DefaultConstructorMarker;)V

    .line 93
    .line 94
    .line 95
    throw v8

    .line 96
    :cond_1
    new-instance v0, Lorg/json/JSONArray;

    .line 97
    .line 98
    invoke-direct {v0}, Lorg/json/JSONArray;-><init>()V

    .line 99
    .line 100
    .line 101
    invoke-virtual/range {p2 .. p2}, Lcom/dsh/mobile/TaskKeepAliveService$OutboxEntry;->getAttachments()Ljava/util/List;

    .line 102
    .line 103
    .line 104
    move-result-object v5

    .line 105
    invoke-interface {v5}, Ljava/lang/Iterable;->iterator()Ljava/util/Iterator;

    .line 106
    .line 107
    .line 108
    move-result-object v5

    .line 109
    move v7, v6

    .line 110
    :goto_1
    invoke-interface {v5}, Ljava/util/Iterator;->hasNext()Z

    .line 111
    .line 112
    .line 113
    move-result v8

    .line 114
    const-string v9, "type"

    .line 115
    .line 116
    if-eqz v8, :cond_12

    .line 117
    .line 118
    add-int/lit8 v8, v7, 0x1

    .line 119
    .line 120
    invoke-interface {v5}, Ljava/util/Iterator;->next()Ljava/lang/Object;

    .line 121
    .line 122
    .line 123
    move-result-object v10

    .line 124
    check-cast v10, Lcom/dsh/mobile/TaskKeepAliveService$OutboxAttachment;

    .line 125
    .line 126
    iget-boolean v11, v1, Lcom/dsh/mobile/TaskKeepAliveService;->polling:Z

    .line 127
    .line 128
    if-eqz v11, :cond_11

    .line 129
    .line 130
    invoke-static {}, Landroid/os/SystemClock;->elapsedRealtime()J

    .line 131
    .line 132
    .line 133
    move-result-wide v11

    .line 134
    cmp-long v11, v11, v2

    .line 135
    .line 136
    if-gez v11, :cond_11

    .line 137
    .line 138
    iget-object v11, v1, Lcom/dsh/mobile/TaskKeepAliveService;->outboxEntries:Ljava/util/List;

    .line 139
    .line 140
    if-eqz v11, :cond_2

    .line 141
    .line 142
    invoke-interface {v11}, Ljava/util/Collection;->isEmpty()Z

    .line 143
    .line 144
    .line 145
    move-result v12

    .line 146
    if-nez v12, :cond_11

    .line 147
    .line 148
    :cond_2
    invoke-interface {v11}, Ljava/lang/Iterable;->iterator()Ljava/util/Iterator;

    .line 149
    .line 150
    .line 151
    move-result-object v11

    .line 152
    :cond_3
    invoke-interface {v11}, Ljava/util/Iterator;->hasNext()Z

    .line 153
    .line 154
    .line 155
    move-result v12

    .line 156
    if-eqz v12, :cond_11

    .line 157
    .line 158
    invoke-interface {v11}, Ljava/util/Iterator;->next()Ljava/lang/Object;

    .line 159
    .line 160
    .line 161
    move-result-object v12

    .line 162
    check-cast v12, Lcom/dsh/mobile/TaskKeepAliveService$OutboxEntry;

    .line 163
    .line 164
    invoke-virtual {v12}, Lcom/dsh/mobile/TaskKeepAliveService$OutboxEntry;->getId()Ljava/lang/String;

    .line 165
    .line 166
    .line 167
    move-result-object v12

    .line 168
    invoke-virtual/range {p2 .. p2}, Lcom/dsh/mobile/TaskKeepAliveService$OutboxEntry;->getId()Ljava/lang/String;

    .line 169
    .line 170
    .line 171
    move-result-object v13

    .line 172
    invoke-static {v12, v13}, Lag1;->b(Ljava/lang/Object;Ljava/lang/Object;)Z

    .line 173
    .line 174
    .line 175
    move-result v12

    .line 176
    if-eqz v12, :cond_3

    .line 177
    .line 178
    new-instance v11, Ljava/util/concurrent/CountDownLatch;

    .line 179
    .line 180
    const/4 v12, 0x1

    .line 181
    invoke-direct {v11, v12}, Ljava/util/concurrent/CountDownLatch;-><init>(I)V

    .line 182
    .line 183
    .line 184
    new-instance v13, Lpc2;

    .line 185
    .line 186
    invoke-direct {v13}, Ljava/lang/Object;-><init>()V

    .line 187
    .line 188
    .line 189
    invoke-virtual {v4, v7}, Ljava/util/ArrayList;->get(I)Ljava/lang/Object;

    .line 190
    .line 191
    .line 192
    move-result-object v14

    .line 193
    check-cast v14, Ljava/io/File;

    .line 194
    .line 195
    invoke-virtual {v10}, Lcom/dsh/mobile/TaskKeepAliveService$OutboxAttachment;->getName()Ljava/lang/String;

    .line 196
    .line 197
    .line 198
    move-result-object v15

    .line 199
    invoke-static {v15}, Lrq2;->x(Ljava/lang/CharSequence;)Z

    .line 200
    .line 201
    .line 202
    move-result v16

    .line 203
    if-eqz v16, :cond_4

    .line 204
    .line 205
    invoke-virtual {v14}, Ljava/io/File;->getName()Ljava/lang/String;

    .line 206
    .line 207
    .line 208
    move-result-object v15

    .line 209
    :cond_4
    move-object/from16 v18, v15

    .line 210
    .line 211
    invoke-virtual/range {p1 .. p1}, Lcom/dsh/mobile/TaskKeepAliveService$TargetConfig;->getCookie()Ljava/lang/String;

    .line 212
    .line 213
    .line 214
    move-result-object v15

    .line 215
    new-instance v6, Li12;

    .line 216
    .line 217
    const-string v12, "Cookie"

    .line 218
    .line 219
    invoke-direct {v6, v12, v15}, Li12;-><init>(Ljava/lang/Object;Ljava/lang/Object;)V

    .line 220
    .line 221
    .line 222
    invoke-virtual/range {p1 .. p1}, Lcom/dsh/mobile/TaskKeepAliveService$TargetConfig;->getToken()Ljava/lang/String;

    .line 223
    .line 224
    .line 225
    move-result-object v12

    .line 226
    const-string v15, "Bearer "

    .line 227
    .line 228
    invoke-static {v15, v12}, Lo50;->o(Ljava/lang/String;Ljava/lang/String;)Ljava/lang/String;

    .line 229
    .line 230
    .line 231
    move-result-object v12

    .line 232
    new-instance v15, Li12;

    .line 233
    .line 234
    move-object/from16 v34, v4

    .line 235
    .line 236
    const-string v4, "Authorization"

    .line 237
    .line 238
    invoke-direct {v15, v4, v12}, Li12;-><init>(Ljava/lang/Object;Ljava/lang/Object;)V

    .line 239
    .line 240
    .line 241
    invoke-virtual/range {p1 .. p1}, Lcom/dsh/mobile/TaskKeepAliveService$TargetConfig;->getInstanceId()Ljava/lang/String;

    .line 242
    .line 243
    .line 244
    move-result-object v4

    .line 245
    new-instance v12, Li12;

    .line 246
    .line 247
    move-object/from16 v35, v5

    .line 248
    .line 249
    const-string v5, "X-Dsh-Instance"

    .line 250
    .line 251
    invoke-direct {v12, v5, v4}, Li12;-><init>(Ljava/lang/Object;Ljava/lang/Object;)V

    .line 252
    .line 253
    .line 254
    invoke-virtual/range {p1 .. p1}, Lcom/dsh/mobile/TaskKeepAliveService$TargetConfig;->getDeviceId()Ljava/lang/String;

    .line 255
    .line 256
    .line 257
    move-result-object v4

    .line 258
    new-instance v5, Li12;

    .line 259
    .line 260
    move/from16 v36, v8

    .line 261
    .line 262
    const-string v8, "X-Dsh-Device"

    .line 263
    .line 264
    invoke-direct {v5, v8, v4}, Li12;-><init>(Ljava/lang/Object;Ljava/lang/Object;)V

    .line 265
    .line 266
    .line 267
    filled-new-array {v6, v15, v12, v5}, [Li12;

    .line 268
    .line 269
    .line 270
    move-result-object v4

    .line 271
    invoke-static {v4}, Lfp1;->e([Li12;)Ljava/util/Map;

    .line 272
    .line 273
    .line 274
    move-result-object v24

    .line 275
    new-instance v16, Lcom/dsh/mobile/UploadConfig;

    .line 276
    .line 277
    invoke-virtual/range {p2 .. p2}, Lcom/dsh/mobile/TaskKeepAliveService$OutboxEntry;->getId()Ljava/lang/String;

    .line 278
    .line 279
    .line 280
    move-result-object v4

    .line 281
    new-instance v5, Ljava/lang/StringBuilder;

    .line 282
    .line 283
    const-string v6, "outbox:"

    .line 284
    .line 285
    invoke-direct {v5, v6}, Ljava/lang/StringBuilder;-><init>(Ljava/lang/String;)V

    .line 286
    .line 287
    .line 288
    invoke-virtual {v5, v4}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 289
    .line 290
    .line 291
    const-string v4, ":"

    .line 292
    .line 293
    invoke-virtual {v5, v4}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 294
    .line 295
    .line 296
    invoke-virtual {v5, v7}, Ljava/lang/StringBuilder;->append(I)Ljava/lang/StringBuilder;

    .line 297
    .line 298
    .line 299
    invoke-virtual {v5}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    .line 300
    .line 301
    .line 302
    move-result-object v17

    .line 303
    invoke-virtual/range {v18 .. v18}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 304
    .line 305
    .line 306
    invoke-virtual {v14}, Ljava/io/File;->getPath()Ljava/lang/String;

    .line 307
    .line 308
    .line 309
    move-result-object v19

    .line 310
    invoke-virtual/range {p2 .. p2}, Lcom/dsh/mobile/TaskKeepAliveService$OutboxEntry;->getId()Ljava/lang/String;

    .line 311
    .line 312
    .line 313
    move-result-object v4

    .line 314
    invoke-direct {v1, v4, v7}, Lcom/dsh/mobile/TaskKeepAliveService;->outboxResumeKey(Ljava/lang/String;I)Ljava/lang/String;

    .line 315
    .line 316
    .line 317
    move-result-object v21

    .line 318
    invoke-direct/range {p0 .. p1}, Lcom/dsh/mobile/TaskKeepAliveService;->outboxCandidates(Lcom/dsh/mobile/TaskKeepAliveService$TargetConfig;)Ljava/util/List;

    .line 319
    .line 320
    .line 321
    move-result-object v22

    .line 322
    invoke-virtual/range {p1 .. p1}, Lcom/dsh/mobile/TaskKeepAliveService$TargetConfig;->getKeyId()Ljava/lang/String;

    .line 323
    .line 324
    .line 325
    move-result-object v25

    .line 326
    invoke-virtual/range {p1 .. p1}, Lcom/dsh/mobile/TaskKeepAliveService$TargetConfig;->getDeviceKey()Ljava/lang/String;

    .line 327
    .line 328
    .line 329
    move-result-object v26

    .line 330
    invoke-virtual/range {p1 .. p1}, Lcom/dsh/mobile/TaskKeepAliveService$TargetConfig;->getClockSkewMs()J

    .line 331
    .line 332
    .line 333
    move-result-wide v27

    .line 334
    invoke-virtual/range {p2 .. p2}, Lcom/dsh/mobile/TaskKeepAliveService$OutboxEntry;->getSessionId()Ljava/lang/String;

    .line 335
    .line 336
    .line 337
    move-result-object v30

    .line 338
    const/high16 v32, 0x200000

    .line 339
    .line 340
    const/16 v33, 0x1

    .line 341
    .line 342
    const/16 v20, 0x0

    .line 343
    .line 344
    const-string v23, "/api/mobile/v1"

    .line 345
    .line 346
    const/16 v29, 0x0

    .line 347
    .line 348
    const/high16 v31, 0x40000

    .line 349
    .line 350
    invoke-direct/range {v16 .. v33}, Lcom/dsh/mobile/UploadConfig;-><init>(Ljava/lang/String;Ljava/lang/String;Ljava/lang/String;Ljava/lang/String;Ljava/lang/String;Ljava/util/List;Ljava/lang/String;Ljava/util/Map;Ljava/lang/String;Ljava/lang/String;JLjava/lang/String;Ljava/lang/String;IIZ)V

    .line 351
    .line 352
    .line 353
    move-object/from16 v4, v16

    .line 354
    .line 355
    invoke-virtual {v4}, Lcom/dsh/mobile/UploadConfig;->getCandidates()Ljava/util/List;

    .line 356
    .line 357
    .line 358
    move-result-object v5

    .line 359
    invoke-interface {v5}, Ljava/util/List;->isEmpty()Z

    .line 360
    .line 361
    .line 362
    move-result v5

    .line 363
    if-nez v5, :cond_10

    .line 364
    .line 365
    new-instance v5, Lcom/dsh/mobile/UploadJob;

    .line 366
    .line 367
    new-instance v6, Lpj;

    .line 368
    .line 369
    const/16 v7, 0x14

    .line 370
    .line 371
    invoke-direct {v6, v13, v11, v7}, Lpj;-><init>(Ljava/lang/Object;Ljava/lang/Object;B)V

    .line 372
    .line 373
    .line 374
    invoke-direct {v5, v1, v4, v6}, Lcom/dsh/mobile/UploadJob;-><init>(Landroid/content/Context;Lcom/dsh/mobile/UploadConfig;Lkotlin/jvm/functions/Function1;)V

    .line 375
    .line 376
    .line 377
    invoke-virtual/range {p2 .. p2}, Lcom/dsh/mobile/TaskKeepAliveService$OutboxEntry;->getId()Ljava/lang/String;

    .line 378
    .line 379
    .line 380
    move-result-object v4

    .line 381
    new-instance v6, Li12;

    .line 382
    .line 383
    invoke-direct {v6, v4, v5}, Li12;-><init>(Ljava/lang/Object;Ljava/lang/Object;)V

    .line 384
    .line 385
    .line 386
    iput-object v6, v1, Lcom/dsh/mobile/TaskKeepAliveService;->outboxUpload:Li12;

    .line 387
    .line 388
    new-instance v4, Ljava/lang/Thread;

    .line 389
    .line 390
    new-instance v6, Lpm2;

    .line 391
    .line 392
    const/16 v7, 0xb

    .line 393
    .line 394
    invoke-direct {v6, v5, v7}, Lpm2;-><init>(Ljava/lang/Object;B)V

    .line 395
    .line 396
    .line 397
    const-string v7, "dsh-outbox-upload"

    .line 398
    .line 399
    invoke-direct {v4, v6, v7}, Ljava/lang/Thread;-><init>(Ljava/lang/Runnable;Ljava/lang/String;)V

    .line 400
    .line 401
    .line 402
    invoke-static {}, Landroid/os/SystemClock;->elapsedRealtime()J

    .line 403
    .line 404
    .line 405
    move-result-wide v6

    .line 406
    const-wide/32 v14, 0x2bf20

    .line 407
    .line 408
    .line 409
    add-long/2addr v6, v14

    .line 410
    invoke-static {v2, v3, v6, v7}, Ljava/lang/Math;->min(JJ)J

    .line 411
    .line 412
    .line 413
    move-result-wide v6

    .line 414
    invoke-virtual {v4}, Ljava/lang/Thread;->start()V

    .line 415
    .line 416
    .line 417
    const/4 v8, 0x0

    .line 418
    :try_start_0
    invoke-static {}, Landroid/os/SystemClock;->elapsedRealtime()J

    .line 419
    .line 420
    .line 421
    move-result-wide v14

    .line 422
    sub-long/2addr v6, v14

    .line 423
    const-wide/16 v14, 0x0

    .line 424
    .line 425
    cmp-long v12, v6, v14

    .line 426
    .line 427
    if-gez v12, :cond_5

    .line 428
    .line 429
    move-wide v6, v14

    .line 430
    :cond_5
    sget-object v12, Ljava/util/concurrent/TimeUnit;->MILLISECONDS:Ljava/util/concurrent/TimeUnit;

    .line 431
    .line 432
    invoke-virtual {v11, v6, v7, v12}, Ljava/util/concurrent/CountDownLatch;->await(JLjava/util/concurrent/TimeUnit;)Z
    :try_end_0
    .catch Ljava/lang/InterruptedException; {:try_start_0 .. :try_end_0} :catch_2
    .catchall {:try_start_0 .. :try_end_0} :catchall_0

    .line 433
    .line 434
    .line 435
    invoke-virtual {v5}, Lcom/dsh/mobile/UploadJob;->cancel()V

    .line 436
    .line 437
    .line 438
    const/4 v5, 0x0

    .line 439
    :goto_2
    invoke-virtual {v4}, Ljava/lang/Thread;->isAlive()Z

    .line 440
    .line 441
    .line 442
    move-result v6

    .line 443
    if-eqz v6, :cond_6

    .line 444
    .line 445
    :try_start_1
    invoke-virtual {v4}, Ljava/lang/Thread;->join()V
    :try_end_1
    .catch Ljava/lang/InterruptedException; {:try_start_1 .. :try_end_1} :catch_0

    .line 446
    .line 447
    .line 448
    goto :goto_2

    .line 449
    :catch_0
    const/4 v5, 0x1

    .line 450
    goto :goto_2

    .line 451
    :cond_6
    iput-object v8, v1, Lcom/dsh/mobile/TaskKeepAliveService;->outboxUpload:Li12;

    .line 452
    .line 453
    if-eqz v5, :cond_a

    .line 454
    .line 455
    goto :goto_5

    .line 456
    :catchall_0
    move-exception v0

    .line 457
    invoke-virtual {v5}, Lcom/dsh/mobile/UploadJob;->cancel()V

    .line 458
    .line 459
    .line 460
    const/4 v6, 0x0

    .line 461
    :goto_3
    invoke-virtual {v4}, Ljava/lang/Thread;->isAlive()Z

    .line 462
    .line 463
    .line 464
    move-result v2

    .line 465
    if-eqz v2, :cond_7

    .line 466
    .line 467
    :try_start_2
    invoke-virtual {v4}, Ljava/lang/Thread;->join()V
    :try_end_2
    .catch Ljava/lang/InterruptedException; {:try_start_2 .. :try_end_2} :catch_1

    .line 468
    .line 469
    .line 470
    goto :goto_3

    .line 471
    :catch_1
    const/4 v6, 0x1

    .line 472
    goto :goto_3

    .line 473
    :cond_7
    iput-object v8, v1, Lcom/dsh/mobile/TaskKeepAliveService;->outboxUpload:Li12;

    .line 474
    .line 475
    if-eqz v6, :cond_8

    .line 476
    .line 477
    invoke-static {}, Ljava/lang/Thread;->currentThread()Ljava/lang/Thread;

    .line 478
    .line 479
    .line 480
    move-result-object v1

    .line 481
    invoke-virtual {v1}, Ljava/lang/Thread;->interrupt()V

    .line 482
    .line 483
    .line 484
    :cond_8
    throw v0

    .line 485
    :catch_2
    invoke-virtual {v5}, Lcom/dsh/mobile/UploadJob;->cancel()V

    .line 486
    .line 487
    .line 488
    const/4 v5, 0x0

    .line 489
    :goto_4
    invoke-virtual {v4}, Ljava/lang/Thread;->isAlive()Z

    .line 490
    .line 491
    .line 492
    move-result v6

    .line 493
    if-eqz v6, :cond_9

    .line 494
    .line 495
    :try_start_3
    invoke-virtual {v4}, Ljava/lang/Thread;->join()V
    :try_end_3
    .catch Ljava/lang/InterruptedException; {:try_start_3 .. :try_end_3} :catch_3

    .line 496
    .line 497
    .line 498
    goto :goto_4

    .line 499
    :catch_3
    const/4 v5, 0x1

    .line 500
    goto :goto_4

    .line 501
    :cond_9
    iput-object v8, v1, Lcom/dsh/mobile/TaskKeepAliveService;->outboxUpload:Li12;

    .line 502
    .line 503
    if-eqz v5, :cond_a

    .line 504
    .line 505
    :goto_5
    invoke-static {}, Ljava/lang/Thread;->currentThread()Ljava/lang/Thread;

    .line 506
    .line 507
    .line 508
    move-result-object v4

    .line 509
    invoke-virtual {v4}, Ljava/lang/Thread;->interrupt()V

    .line 510
    .line 511
    .line 512
    :cond_a
    iget-object v4, v13, Lpc2;->W:Ljava/lang/Object;

    .line 513
    .line 514
    check-cast v4, Lcom/dsh/mobile/UploadOutcome;

    .line 515
    .line 516
    if-eqz v4, :cond_f

    .line 517
    .line 518
    invoke-virtual {v4}, Lcom/dsh/mobile/UploadOutcome;->getOk()Z

    .line 519
    .line 520
    .line 521
    move-result v5

    .line 522
    if-nez v5, :cond_c

    .line 523
    .line 524
    new-instance v19, Lcom/dsh/mobile/UploadFailure;

    .line 525
    .line 526
    invoke-virtual {v4}, Lcom/dsh/mobile/UploadOutcome;->getCode()Ljava/lang/String;

    .line 527
    .line 528
    .line 529
    move-result-object v0

    .line 530
    const-string v1, "network"

    .line 531
    .line 532
    if-nez v0, :cond_b

    .line 533
    .line 534
    move-object/from16 v20, v1

    .line 535
    .line 536
    goto :goto_6

    .line 537
    :cond_b
    move-object/from16 v20, v0

    .line 538
    .line 539
    :goto_6
    invoke-virtual {v4}, Lcom/dsh/mobile/UploadOutcome;->getMessage()Ljava/lang/String;

    .line 540
    .line 541
    .line 542
    move-result-object v21

    .line 543
    const-string v0, "timeout"

    .line 544
    .line 545
    const-string v2, "cancelled"

    .line 546
    .line 547
    filled-new-array {v1, v0, v2}, [Ljava/lang/String;

    .line 548
    .line 549
    .line 550
    move-result-object v0

    .line 551
    invoke-static {v0}, Lq20;->g([Ljava/lang/Object;)Ljava/util/List;

    .line 552
    .line 553
    .line 554
    move-result-object v0

    .line 555
    invoke-virtual {v4}, Lcom/dsh/mobile/UploadOutcome;->getCode()Ljava/lang/String;

    .line 556
    .line 557
    .line 558
    move-result-object v1

    .line 559
    invoke-static {v0, v1}, Lp20;->u(Ljava/lang/Iterable;Ljava/lang/Object;)Z

    .line 560
    .line 561
    .line 562
    move-result v22

    .line 563
    const/16 v25, 0x18

    .line 564
    .line 565
    const/16 v26, 0x0

    .line 566
    .line 567
    const/16 v23, 0x0

    .line 568
    .line 569
    const/16 v24, 0x0

    .line 570
    .line 571
    invoke-direct/range {v19 .. v26}, Lcom/dsh/mobile/UploadFailure;-><init>(Ljava/lang/String;Ljava/lang/String;ZZLjava/lang/Long;ILkotlin/jvm/internal/DefaultConstructorMarker;)V

    .line 572
    .line 573
    .line 574
    throw v19

    .line 575
    :cond_c
    invoke-virtual {v4}, Lcom/dsh/mobile/UploadOutcome;->getUploadId()Ljava/lang/String;

    .line 576
    .line 577
    .line 578
    move-result-object v5

    .line 579
    if-eqz v5, :cond_e

    .line 580
    .line 581
    invoke-static {v5}, Lrq2;->x(Ljava/lang/CharSequence;)Z

    .line 582
    .line 583
    .line 584
    move-result v6

    .line 585
    if-nez v6, :cond_e

    .line 586
    .line 587
    new-instance v6, Lorg/json/JSONObject;

    .line 588
    .line 589
    invoke-direct {v6}, Lorg/json/JSONObject;-><init>()V

    .line 590
    .line 591
    .line 592
    const-string v7, "image"

    .line 593
    .line 594
    invoke-virtual {v6, v9, v7}, Lorg/json/JSONObject;->put(Ljava/lang/String;Ljava/lang/Object;)Lorg/json/JSONObject;

    .line 595
    .line 596
    .line 597
    move-result-object v6

    .line 598
    const-string v7, "mediaType"

    .line 599
    .line 600
    invoke-virtual {v10}, Lcom/dsh/mobile/TaskKeepAliveService$OutboxAttachment;->getMediaType()Ljava/lang/String;

    .line 601
    .line 602
    .line 603
    move-result-object v8

    .line 604
    invoke-virtual {v6, v7, v8}, Lorg/json/JSONObject;->put(Ljava/lang/String;Ljava/lang/Object;)Lorg/json/JSONObject;

    .line 605
    .line 606
    .line 607
    move-result-object v6

    .line 608
    const-string v7, "uploadId"

    .line 609
    .line 610
    invoke-virtual {v6, v7, v5}, Lorg/json/JSONObject;->put(Ljava/lang/String;Ljava/lang/Object;)Lorg/json/JSONObject;

    .line 611
    .line 612
    .line 613
    move-result-object v5

    .line 614
    invoke-virtual {v4}, Lcom/dsh/mobile/UploadOutcome;->getName()Ljava/lang/String;

    .line 615
    .line 616
    .line 617
    move-result-object v4

    .line 618
    if-nez v4, :cond_d

    .line 619
    .line 620
    move-object/from16 v4, v18

    .line 621
    .line 622
    :cond_d
    const-string v6, "name"

    .line 623
    .line 624
    invoke-virtual {v5, v6, v4}, Lorg/json/JSONObject;->put(Ljava/lang/String;Ljava/lang/Object;)Lorg/json/JSONObject;

    .line 625
    .line 626
    .line 627
    move-result-object v4

    .line 628
    invoke-virtual {v0, v4}, Lorg/json/JSONArray;->put(Ljava/lang/Object;)Lorg/json/JSONArray;

    .line 629
    .line 630
    .line 631
    move-object/from16 v4, v34

    .line 632
    .line 633
    move-object/from16 v5, v35

    .line 634
    .line 635
    move/from16 v7, v36

    .line 636
    .line 637
    goto/16 :goto_1

    .line 638
    .line 639
    :cond_e
    new-instance v5, Lcom/dsh/mobile/UploadFailure;

    .line 640
    .line 641
    const/16 v11, 0x18

    .line 642
    .line 643
    const/4 v12, 0x0

    .line 644
    const-string v6, "network"

    .line 645
    .line 646
    const-string v7, "\u9644\u4ef6\u4e0a\u4f20\u7f3a\u5c11\u56de\u6267"

    .line 647
    .line 648
    const/4 v8, 0x1

    .line 649
    const/4 v9, 0x0

    .line 650
    const/4 v10, 0x0

    .line 651
    invoke-direct/range {v5 .. v12}, Lcom/dsh/mobile/UploadFailure;-><init>(Ljava/lang/String;Ljava/lang/String;ZZLjava/lang/Long;ILkotlin/jvm/internal/DefaultConstructorMarker;)V

    .line 652
    .line 653
    .line 654
    throw v5

    .line 655
    :cond_f
    new-instance v6, Lcom/dsh/mobile/UploadFailure;

    .line 656
    .line 657
    const/16 v12, 0x18

    .line 658
    .line 659
    const/4 v13, 0x0

    .line 660
    const-string v7, "cancelled"

    .line 661
    .line 662
    const-string v8, "\u8865\u53d1\u5df2\u53d6\u6d88"

    .line 663
    .line 664
    const/4 v9, 0x1

    .line 665
    const/4 v10, 0x0

    .line 666
    const/4 v11, 0x0

    .line 667
    invoke-direct/range {v6 .. v13}, Lcom/dsh/mobile/UploadFailure;-><init>(Ljava/lang/String;Ljava/lang/String;ZZLjava/lang/Long;ILkotlin/jvm/internal/DefaultConstructorMarker;)V

    .line 668
    .line 669
    .line 670
    throw v6

    .line 671
    :cond_10
    new-instance v7, Lcom/dsh/mobile/UploadFailure;

    .line 672
    .line 673
    const/16 v13, 0x18

    .line 674
    .line 675
    const/4 v14, 0x0

    .line 676
    const-string v8, "network"

    .line 677
    .line 678
    const-string v9, "\u5019\u9009\u5730\u5740\u6b63\u5728\u51b7\u5374"

    .line 679
    .line 680
    const/4 v10, 0x1

    .line 681
    const/4 v11, 0x0

    .line 682
    const/4 v12, 0x0

    .line 683
    invoke-direct/range {v7 .. v14}, Lcom/dsh/mobile/UploadFailure;-><init>(Ljava/lang/String;Ljava/lang/String;ZZLjava/lang/Long;ILkotlin/jvm/internal/DefaultConstructorMarker;)V

    .line 684
    .line 685
    .line 686
    throw v7

    .line 687
    :cond_11
    new-instance v8, Lcom/dsh/mobile/UploadFailure;

    .line 688
    .line 689
    const/16 v14, 0x18

    .line 690
    .line 691
    const/4 v15, 0x0

    .line 692
    const-string v9, "cancelled"

    .line 693
    .line 694
    const-string v10, "\u672c\u8f6e\u8865\u53d1\u5df2\u7ed3\u675f"

    .line 695
    .line 696
    const/4 v11, 0x1

    .line 697
    const/4 v12, 0x0

    .line 698
    const/4 v13, 0x0

    .line 699
    invoke-direct/range {v8 .. v15}, Lcom/dsh/mobile/UploadFailure;-><init>(Ljava/lang/String;Ljava/lang/String;ZZLjava/lang/Long;ILkotlin/jvm/internal/DefaultConstructorMarker;)V

    .line 700
    .line 701
    .line 702
    throw v8

    .line 703
    :cond_12
    invoke-virtual/range {p2 .. p2}, Lcom/dsh/mobile/TaskKeepAliveService$OutboxEntry;->getText()Ljava/lang/String;

    .line 704
    .line 705
    .line 706
    move-result-object v1

    .line 707
    invoke-virtual {v1}, Ljava/lang/String;->length()I

    .line 708
    .line 709
    .line 710
    move-result v1

    .line 711
    if-lez v1, :cond_13

    .line 712
    .line 713
    new-instance v1, Lorg/json/JSONObject;

    .line 714
    .line 715
    invoke-direct {v1}, Lorg/json/JSONObject;-><init>()V

    .line 716
    .line 717
    .line 718
    const-string v2, "text"

    .line 719
    .line 720
    invoke-virtual {v1, v9, v2}, Lorg/json/JSONObject;->put(Ljava/lang/String;Ljava/lang/Object;)Lorg/json/JSONObject;

    .line 721
    .line 722
    .line 723
    move-result-object v1

    .line 724
    invoke-virtual/range {p2 .. p2}, Lcom/dsh/mobile/TaskKeepAliveService$OutboxEntry;->getText()Ljava/lang/String;

    .line 725
    .line 726
    .line 727
    move-result-object v3

    .line 728
    invoke-virtual {v1, v2, v3}, Lorg/json/JSONObject;->put(Ljava/lang/String;Ljava/lang/Object;)Lorg/json/JSONObject;

    .line 729
    .line 730
    .line 731
    move-result-object v1

    .line 732
    invoke-virtual {v0, v1}, Lorg/json/JSONArray;->put(Ljava/lang/Object;)Lorg/json/JSONArray;

    .line 733
    .line 734
    .line 735
    :cond_13
    return-object v0
.end method

.method private static final prepareOutboxContent$lambda$3(Lpc2;Ljava/util/concurrent/CountDownLatch;Lcom/dsh/mobile/UploadOutcome;)Ln13;
    .locals 0

    .line 1
    invoke-virtual {p2}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    iput-object p2, p0, Lpc2;->W:Ljava/lang/Object;

    .line 5
    .line 6
    invoke-virtual {p1}, Ljava/util/concurrent/CountDownLatch;->countDown()V

    .line 7
    .line 8
    .line 9
    sget-object p0, Ln13;->a:Ln13;

    .line 10
    .line 11
    return-object p0
.end method

.method private static final prepareOutboxContent$lambda$4(Lcom/dsh/mobile/UploadJob;)V
    .locals 0

    .line 1
    invoke-virtual {p0}, Lcom/dsh/mobile/UploadJob;->run()V

    .line 2
    .line 3
    .line 4
    return-void
.end method

.method private static final promotedCanPostMethod_delegate$lambda$0()Ljava/lang/reflect/Method;
    .locals 3

    .line 1
    const/4 v0, 0x0

    .line 2
    :try_start_0
    const-class v1, Landroid/app/NotificationManager;

    .line 3
    .line 4
    const-string v2, "canPostPromotedNotifications"

    .line 5
    .line 6
    invoke-virtual {v1, v2, v0}, Ljava/lang/Class;->getMethod(Ljava/lang/String;[Ljava/lang/Class;)Ljava/lang/reflect/Method;

    .line 7
    .line 8
    .line 9
    move-result-object v0
    :try_end_0
    .catchall {:try_start_0 .. :try_end_0} :catchall_0

    .line 10
    :catchall_0
    return-object v0
.end method

.method private static final promotedSetterMethod_delegate$lambda$0()Ljava/lang/reflect/Method;
    .locals 3

    .line 1
    :try_start_0
    const-class v0, Landroid/app/Notification$Builder;

    .line 2
    .line 3
    const-string v1, "setRequestPromotedOngoing"

    .line 4
    .line 5
    sget-object v2, Ljava/lang/Boolean;->TYPE:Ljava/lang/Class;

    .line 6
    .line 7
    filled-new-array {v2}, [Ljava/lang/Class;

    .line 8
    .line 9
    .line 10
    move-result-object v2

    .line 11
    invoke-virtual {v0, v1, v2}, Ljava/lang/Class;->getMethod(Ljava/lang/String;[Ljava/lang/Class;)Ljava/lang/reflect/Method;

    .line 12
    .line 13
    .line 14
    move-result-object v0
    :try_end_0
    .catchall {:try_start_0 .. :try_end_0} :catchall_0

    .line 15
    return-object v0

    .line 16
    :catchall_0
    const/4 v0, 0x0

    .line 17
    return-object v0
.end method

.method private final pruneOutbox(Ljava/util/List;J)Li12;
    .locals 6
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "(",
            "Ljava/util/List<",
            "Lcom/dsh/mobile/TaskKeepAliveService$OutboxEntry;",
            ">;J)",
            "Li12;"
        }
    .end annotation

    .line 1
    new-instance p0, Ljava/util/ArrayList;

    .line 2
    .line 3
    invoke-direct {p0}, Ljava/util/ArrayList;-><init>()V

    .line 4
    .line 5
    .line 6
    new-instance v0, Ljava/util/ArrayList;

    .line 7
    .line 8
    invoke-direct {v0}, Ljava/util/ArrayList;-><init>()V

    .line 9
    .line 10
    .line 11
    invoke-interface {p1}, Ljava/util/List;->iterator()Ljava/util/Iterator;

    .line 12
    .line 13
    .line 14
    move-result-object p1

    .line 15
    :goto_0
    invoke-interface {p1}, Ljava/util/Iterator;->hasNext()Z

    .line 16
    .line 17
    .line 18
    move-result v1

    .line 19
    if-eqz v1, :cond_1

    .line 20
    .line 21
    invoke-interface {p1}, Ljava/util/Iterator;->next()Ljava/lang/Object;

    .line 22
    .line 23
    .line 24
    move-result-object v1

    .line 25
    check-cast v1, Lcom/dsh/mobile/TaskKeepAliveService$OutboxEntry;

    .line 26
    .line 27
    invoke-virtual {v1}, Lcom/dsh/mobile/TaskKeepAliveService$OutboxEntry;->getCreatedAt()J

    .line 28
    .line 29
    .line 30
    move-result-wide v2

    .line 31
    sub-long v2, p2, v2

    .line 32
    .line 33
    const-wide/32 v4, 0xf731400

    .line 34
    .line 35
    .line 36
    cmp-long v2, v2, v4

    .line 37
    .line 38
    if-ltz v2, :cond_0

    .line 39
    .line 40
    invoke-interface {v0, v1}, Ljava/util/Collection;->add(Ljava/lang/Object;)Z

    .line 41
    .line 42
    .line 43
    goto :goto_0

    .line 44
    :cond_0
    invoke-interface {p0, v1}, Ljava/util/Collection;->add(Ljava/lang/Object;)Z

    .line 45
    .line 46
    .line 47
    goto :goto_0

    .line 48
    :cond_1
    new-instance p1, Li12;

    .line 49
    .line 50
    invoke-direct {p1, p0, v0}, Li12;-><init>(Ljava/lang/Object;Ljava/lang/Object;)V

    .line 51
    .line 52
    .line 53
    return-object p1
.end method

.method private final pruneSeenTurns()V
    .locals 3

    .line 1
    iget-object v0, p0, Lcom/dsh/mobile/TaskKeepAliveService;->seenTurns:Ljava/util/Map;

    .line 2
    .line 3
    invoke-interface {v0}, Ljava/util/Map;->size()I

    .line 4
    .line 5
    .line 6
    move-result v0

    .line 7
    const/16 v1, 0x190

    .line 8
    .line 9
    if-gt v0, v1, :cond_0

    .line 10
    .line 11
    return-void

    .line 12
    :cond_0
    iget-object v0, p0, Lcom/dsh/mobile/TaskKeepAliveService;->configs:Ljava/util/List;

    .line 13
    .line 14
    iget-object v1, p0, Lcom/dsh/mobile/TaskKeepAliveService;->seenTurns:Ljava/util/Map;

    .line 15
    .line 16
    invoke-interface {v1}, Ljava/util/Map;->keySet()Ljava/util/Set;

    .line 17
    .line 18
    .line 19
    move-result-object v1

    .line 20
    invoke-virtual {v1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 21
    .line 22
    .line 23
    invoke-interface {v1}, Ljava/lang/Iterable;->iterator()Ljava/util/Iterator;

    .line 24
    .line 25
    .line 26
    move-result-object v1

    .line 27
    :cond_1
    :goto_0
    invoke-interface {v1}, Ljava/util/Iterator;->hasNext()Z

    .line 28
    .line 29
    .line 30
    move-result v2

    .line 31
    if-eqz v2, :cond_2

    .line 32
    .line 33
    invoke-interface {v1}, Ljava/util/Iterator;->next()Ljava/lang/Object;

    .line 34
    .line 35
    .line 36
    move-result-object v2

    .line 37
    check-cast v2, Ljava/lang/String;

    .line 38
    .line 39
    invoke-static {v0, v2}, Lcom/dsh/mobile/TaskKeepAliveService;->pruneSeenTurns$lambda$0(Ljava/util/List;Ljava/lang/String;)Z

    .line 40
    .line 41
    .line 42
    move-result v2

    .line 43
    if-nez v2, :cond_1

    .line 44
    .line 45
    invoke-interface {v1}, Ljava/util/Iterator;->remove()V

    .line 46
    .line 47
    .line 48
    goto :goto_0

    .line 49
    :cond_2
    iget-object v0, p0, Lcom/dsh/mobile/TaskKeepAliveService;->seenEndedAt:Ljava/util/Map;

    .line 50
    .line 51
    invoke-interface {v0}, Ljava/util/Map;->keySet()Ljava/util/Set;

    .line 52
    .line 53
    .line 54
    move-result-object v0

    .line 55
    invoke-virtual {v0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 56
    .line 57
    .line 58
    invoke-interface {v0}, Ljava/lang/Iterable;->iterator()Ljava/util/Iterator;

    .line 59
    .line 60
    .line 61
    move-result-object v0

    .line 62
    :cond_3
    :goto_1
    invoke-interface {v0}, Ljava/util/Iterator;->hasNext()Z

    .line 63
    .line 64
    .line 65
    move-result v1

    .line 66
    if-eqz v1, :cond_4

    .line 67
    .line 68
    invoke-interface {v0}, Ljava/util/Iterator;->next()Ljava/lang/Object;

    .line 69
    .line 70
    .line 71
    move-result-object v1

    .line 72
    check-cast v1, Ljava/lang/String;

    .line 73
    .line 74
    invoke-static {p0, v1}, Lcom/dsh/mobile/TaskKeepAliveService;->pruneSeenTurns$lambda$1(Lcom/dsh/mobile/TaskKeepAliveService;Ljava/lang/String;)Z

    .line 75
    .line 76
    .line 77
    move-result v1

    .line 78
    if-nez v1, :cond_3

    .line 79
    .line 80
    invoke-interface {v0}, Ljava/util/Iterator;->remove()V

    .line 81
    .line 82
    .line 83
    goto :goto_1

    .line 84
    :cond_4
    invoke-direct {p0}, Lcom/dsh/mobile/TaskKeepAliveService;->persistSeenTurns()V

    .line 85
    .line 86
    .line 87
    return-void
.end method

.method private static final pruneSeenTurns$lambda$0(Ljava/util/List;Ljava/lang/String;)Z
    .locals 2

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    const/4 v0, 0x0

    .line 5
    if-eqz p0, :cond_0

    .line 6
    .line 7
    invoke-interface {p0}, Ljava/util/Collection;->isEmpty()Z

    .line 8
    .line 9
    .line 10
    move-result v1

    .line 11
    if-eqz v1, :cond_0

    .line 12
    .line 13
    return v0

    .line 14
    :cond_0
    invoke-interface {p0}, Ljava/lang/Iterable;->iterator()Ljava/util/Iterator;

    .line 15
    .line 16
    .line 17
    move-result-object p0

    .line 18
    :cond_1
    invoke-interface {p0}, Ljava/util/Iterator;->hasNext()Z

    .line 19
    .line 20
    .line 21
    move-result v1

    .line 22
    if-eqz v1, :cond_2

    .line 23
    .line 24
    invoke-interface {p0}, Ljava/util/Iterator;->next()Ljava/lang/Object;

    .line 25
    .line 26
    .line 27
    move-result-object v1

    .line 28
    check-cast v1, Lcom/dsh/mobile/TaskKeepAliveService$TargetConfig;

    .line 29
    .line 30
    invoke-virtual {v1, p1}, Lcom/dsh/mobile/TaskKeepAliveService$TargetConfig;->owns(Ljava/lang/String;)Z

    .line 31
    .line 32
    .line 33
    move-result v1

    .line 34
    if-eqz v1, :cond_1

    .line 35
    .line 36
    const/4 p0, 0x1

    .line 37
    return p0

    .line 38
    :cond_2
    return v0
.end method

.method private static final pruneSeenTurns$lambda$1(Lcom/dsh/mobile/TaskKeepAliveService;Ljava/lang/String;)Z
    .locals 0

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    iget-object p0, p0, Lcom/dsh/mobile/TaskKeepAliveService;->seenTurns:Ljava/util/Map;

    .line 5
    .line 6
    invoke-interface {p0, p1}, Ljava/util/Map;->containsKey(Ljava/lang/Object;)Z

    .line 7
    .line 8
    .line 9
    move-result p0

    .line 10
    return p0
.end method

.method private final publishSnapshot()V
    .locals 10

    .line 1
    new-instance v0, Lcom/dsh/mobile/TaskKeepAliveService$PollSnapshot;

    .line 2
    .line 3
    iget-wide v1, p0, Lcom/dsh/mobile/TaskKeepAliveService;->generation:J

    .line 4
    .line 5
    iget-object v3, p0, Lcom/dsh/mobile/TaskKeepAliveService;->configs:Ljava/util/List;

    .line 6
    .line 7
    iget-object v4, p0, Lcom/dsh/mobile/TaskKeepAliveService;->states:Ljava/util/Map;

    .line 8
    .line 9
    new-instance v5, Ljava/util/HashMap;

    .line 10
    .line 11
    iget-object v6, p0, Lcom/dsh/mobile/TaskKeepAliveService;->seenTurns:Ljava/util/Map;

    .line 12
    .line 13
    invoke-direct {v5, v6}, Ljava/util/HashMap;-><init>(Ljava/util/Map;)V

    .line 14
    .line 15
    .line 16
    new-instance v6, Ljava/util/HashMap;

    .line 17
    .line 18
    iget-object v7, p0, Lcom/dsh/mobile/TaskKeepAliveService;->seenEndedAt:Ljava/util/Map;

    .line 19
    .line 20
    invoke-direct {v6, v7}, Ljava/util/HashMap;-><init>(Ljava/util/Map;)V

    .line 21
    .line 22
    .line 23
    iget-object v7, p0, Lcom/dsh/mobile/TaskKeepAliveService;->activeBaseIndex:Ljava/util/Map;

    .line 24
    .line 25
    iget-object v8, p0, Lcom/dsh/mobile/TaskKeepAliveService;->revisions:Ljava/util/Map;

    .line 26
    .line 27
    iget-object v9, p0, Lcom/dsh/mobile/TaskKeepAliveService;->legacyInstances:Ljava/util/Set;

    .line 28
    .line 29
    invoke-direct/range {v0 .. v9}, Lcom/dsh/mobile/TaskKeepAliveService$PollSnapshot;-><init>(JLjava/util/List;Ljava/util/Map;Ljava/util/Map;Ljava/util/Map;Ljava/util/Map;Ljava/util/Map;Ljava/util/Set;)V

    .line 30
    .line 31
    .line 32
    iput-object v0, p0, Lcom/dsh/mobile/TaskKeepAliveService;->pollSnapshot:Lcom/dsh/mobile/TaskKeepAliveService$PollSnapshot;

    .line 33
    .line 34
    return-void
.end method

.method private final pumpOutbox()V
    .locals 4

    .line 1
    iget-object v0, p0, Lcom/dsh/mobile/TaskKeepAliveService;->scheduledOutbox:Ljava/lang/Runnable;

    .line 2
    .line 3
    if-eqz v0, :cond_0

    .line 4
    .line 5
    iget-object v1, p0, Lcom/dsh/mobile/TaskKeepAliveService;->handler:Landroid/os/Handler;

    .line 6
    .line 7
    invoke-virtual {v1, v0}, Landroid/os/Handler;->removeCallbacks(Ljava/lang/Runnable;)V

    .line 8
    .line 9
    .line 10
    :cond_0
    const/4 v0, 0x0

    .line 11
    iput-object v0, p0, Lcom/dsh/mobile/TaskKeepAliveService;->scheduledOutbox:Ljava/lang/Runnable;

    .line 12
    .line 13
    iget-boolean v0, p0, Lcom/dsh/mobile/TaskKeepAliveService;->outboxInFlight:Z

    .line 14
    .line 15
    const/4 v1, 0x1

    .line 16
    if-eqz v0, :cond_1

    .line 17
    .line 18
    iput-boolean v1, p0, Lcom/dsh/mobile/TaskKeepAliveService;->outboxAgain:Z

    .line 19
    .line 20
    return-void

    .line 21
    :cond_1
    iget-object v0, p0, Lcom/dsh/mobile/TaskKeepAliveService;->outboxEntries:Ljava/util/List;

    .line 22
    .line 23
    invoke-interface {v0}, Ljava/util/List;->isEmpty()Z

    .line 24
    .line 25
    .line 26
    move-result v2

    .line 27
    if-nez v2, :cond_2

    .line 28
    .line 29
    iget-object v2, p0, Lcom/dsh/mobile/TaskKeepAliveService;->configs:Ljava/util/List;

    .line 30
    .line 31
    invoke-interface {v2}, Ljava/util/List;->isEmpty()Z

    .line 32
    .line 33
    .line 34
    move-result v2

    .line 35
    if-nez v2, :cond_2

    .line 36
    .line 37
    iput-boolean v1, p0, Lcom/dsh/mobile/TaskKeepAliveService;->outboxInFlight:Z

    .line 38
    .line 39
    iget-object v1, p0, Lcom/dsh/mobile/TaskKeepAliveService;->outboxExec:Ljava/util/concurrent/ExecutorService;

    .line 40
    .line 41
    new-instance v2, Lsu2;

    .line 42
    .line 43
    const/4 v3, 0x4

    .line 44
    invoke-direct {v2, p0, v0, v3}, Lsu2;-><init>(Ljava/lang/Object;Ljava/lang/Object;B)V

    .line 45
    .line 46
    .line 47
    invoke-interface {v1, v2}, Ljava/util/concurrent/Executor;->execute(Ljava/lang/Runnable;)V

    .line 48
    .line 49
    .line 50
    :cond_2
    return-void
.end method

.method private static final pumpOutbox$lambda$1(Lcom/dsh/mobile/TaskKeepAliveService;Ljava/util/List;)V
    .locals 22

    .line 1
    move-object/from16 v1, p0

    .line 2
    .line 3
    const-string v2, "DSH-TaskMonitor"

    .line 4
    .line 5
    const-string v0, "waiting"

    .line 6
    .line 7
    new-instance v3, Ljava/util/ArrayList;

    .line 8
    .line 9
    invoke-direct {v3}, Ljava/util/ArrayList;-><init>()V

    .line 10
    .line 11
    .line 12
    const/4 v4, 0x3

    .line 13
    :try_start_0
    invoke-static {}, Ljava/lang/System;->currentTimeMillis()J

    .line 14
    .line 15
    .line 16
    move-result-wide v5

    .line 17
    move-object/from16 v7, p1

    .line 18
    .line 19
    invoke-direct {v1, v7, v5, v6}, Lcom/dsh/mobile/TaskKeepAliveService;->pruneOutbox(Ljava/util/List;J)Li12;

    .line 20
    .line 21
    .line 22
    move-result-object v7

    .line 23
    iget-object v8, v7, Li12;->W:Ljava/lang/Object;

    .line 24
    .line 25
    check-cast v8, Ljava/util/List;

    .line 26
    .line 27
    iget-object v7, v7, Li12;->X:Ljava/lang/Object;

    .line 28
    .line 29
    check-cast v7, Ljava/util/List;

    .line 30
    .line 31
    invoke-interface {v7}, Ljava/util/List;->iterator()Ljava/util/Iterator;

    .line 32
    .line 33
    .line 34
    move-result-object v7

    .line 35
    :goto_0
    invoke-interface {v7}, Ljava/util/Iterator;->hasNext()Z

    .line 36
    .line 37
    .line 38
    move-result v9

    .line 39
    if-eqz v9, :cond_0

    .line 40
    .line 41
    invoke-interface {v7}, Ljava/util/Iterator;->next()Ljava/lang/Object;

    .line 42
    .line 43
    .line 44
    move-result-object v9

    .line 45
    check-cast v9, Lcom/dsh/mobile/TaskKeepAliveService$OutboxEntry;

    .line 46
    .line 47
    new-instance v10, Lcom/dsh/mobile/TaskKeepAliveService$OutboxPatch;

    .line 48
    .line 49
    invoke-virtual {v9}, Lcom/dsh/mobile/TaskKeepAliveService$OutboxEntry;->getId()Ljava/lang/String;

    .line 50
    .line 51
    .line 52
    move-result-object v11

    .line 53
    const/16 v18, 0x7a

    .line 54
    .line 55
    const/16 v19, 0x0

    .line 56
    .line 57
    const/4 v12, 0x0

    .line 58
    const/4 v13, 0x1

    .line 59
    const/4 v14, 0x0

    .line 60
    const/4 v15, 0x0

    .line 61
    const/16 v16, 0x0

    .line 62
    .line 63
    const/16 v17, 0x0

    .line 64
    .line 65
    invoke-direct/range {v10 .. v19}, Lcom/dsh/mobile/TaskKeepAliveService$OutboxPatch;-><init>(Ljava/lang/String;ZZLjava/lang/String;Ljava/lang/Integer;Ljava/lang/Long;Ljava/lang/String;ILkotlin/jvm/internal/DefaultConstructorMarker;)V

    .line 66
    .line 67
    .line 68
    invoke-virtual {v3, v10}, Ljava/util/ArrayList;->add(Ljava/lang/Object;)Z

    .line 69
    .line 70
    .line 71
    invoke-virtual {v9}, Lcom/dsh/mobile/TaskKeepAliveService$OutboxEntry;->getId()Ljava/lang/String;

    .line 72
    .line 73
    .line 74
    move-result-object v9

    .line 75
    const-string v10, "dropped"

    .line 76
    .line 77
    const-string v11, "\u8d85\u8fc7\u4fdd\u7559\u65f6\u957f"

    .line 78
    .line 79
    invoke-direct {v1, v9, v10, v11}, Lcom/dsh/mobile/TaskKeepAliveService;->emitOutboxSignal(Ljava/lang/String;Ljava/lang/String;Ljava/lang/String;)V

    .line 80
    .line 81
    .line 82
    goto :goto_0

    .line 83
    :cond_0
    invoke-interface {v8}, Ljava/util/List;->iterator()Ljava/util/Iterator;

    .line 84
    .line 85
    .line 86
    move-result-object v7

    .line 87
    :cond_1
    :goto_1
    invoke-interface {v7}, Ljava/util/Iterator;->hasNext()Z

    .line 88
    .line 89
    .line 90
    move-result v8

    .line 91
    if-eqz v8, :cond_9

    .line 92
    .line 93
    invoke-interface {v7}, Ljava/util/Iterator;->next()Ljava/lang/Object;

    .line 94
    .line 95
    .line 96
    move-result-object v8

    .line 97
    check-cast v8, Lcom/dsh/mobile/TaskKeepAliveService$OutboxEntry;

    .line 98
    .line 99
    invoke-virtual {v8}, Lcom/dsh/mobile/TaskKeepAliveService$OutboxEntry;->getState()Ljava/lang/String;

    .line 100
    .line 101
    .line 102
    move-result-object v9

    .line 103
    invoke-static {v9, v0}, Lag1;->b(Ljava/lang/Object;Ljava/lang/Object;)Z

    .line 104
    .line 105
    .line 106
    move-result v9

    .line 107
    if-eqz v9, :cond_1

    .line 108
    .line 109
    invoke-virtual {v8}, Lcom/dsh/mobile/TaskKeepAliveService$OutboxEntry;->getNextAt()J

    .line 110
    .line 111
    .line 112
    move-result-wide v9

    .line 113
    cmp-long v9, v9, v5

    .line 114
    .line 115
    if-gtz v9, :cond_1

    .line 116
    .line 117
    iget-object v9, v1, Lcom/dsh/mobile/TaskKeepAliveService;->outboxEntries:Ljava/util/List;

    .line 118
    .line 119
    invoke-interface {v9}, Ljava/lang/Iterable;->iterator()Ljava/util/Iterator;

    .line 120
    .line 121
    .line 122
    move-result-object v9

    .line 123
    :cond_2
    invoke-interface {v9}, Ljava/util/Iterator;->hasNext()Z

    .line 124
    .line 125
    .line 126
    move-result v10

    .line 127
    const/4 v11, 0x0

    .line 128
    if-eqz v10, :cond_3

    .line 129
    .line 130
    invoke-interface {v9}, Ljava/util/Iterator;->next()Ljava/lang/Object;

    .line 131
    .line 132
    .line 133
    move-result-object v10

    .line 134
    move-object v12, v10

    .line 135
    check-cast v12, Lcom/dsh/mobile/TaskKeepAliveService$OutboxEntry;

    .line 136
    .line 137
    invoke-virtual {v12}, Lcom/dsh/mobile/TaskKeepAliveService$OutboxEntry;->getId()Ljava/lang/String;

    .line 138
    .line 139
    .line 140
    move-result-object v12

    .line 141
    invoke-virtual {v8}, Lcom/dsh/mobile/TaskKeepAliveService$OutboxEntry;->getId()Ljava/lang/String;

    .line 142
    .line 143
    .line 144
    move-result-object v13

    .line 145
    invoke-static {v12, v13}, Lag1;->b(Ljava/lang/Object;Ljava/lang/Object;)Z

    .line 146
    .line 147
    .line 148
    move-result v12

    .line 149
    if-eqz v12, :cond_2

    .line 150
    .line 151
    goto :goto_2

    .line 152
    :cond_3
    move-object v10, v11

    .line 153
    :goto_2
    check-cast v10, Lcom/dsh/mobile/TaskKeepAliveService$OutboxEntry;

    .line 154
    .line 155
    if-eqz v10, :cond_1

    .line 156
    .line 157
    invoke-virtual {v10}, Lcom/dsh/mobile/TaskKeepAliveService$OutboxEntry;->getState()Ljava/lang/String;

    .line 158
    .line 159
    .line 160
    move-result-object v8

    .line 161
    invoke-static {v8, v0}, Lag1;->b(Ljava/lang/Object;Ljava/lang/Object;)Z

    .line 162
    .line 163
    .line 164
    move-result v8

    .line 165
    if-eqz v8, :cond_1

    .line 166
    .line 167
    invoke-virtual {v10}, Lcom/dsh/mobile/TaskKeepAliveService$OutboxEntry;->getNextAt()J

    .line 168
    .line 169
    .line 170
    move-result-wide v8

    .line 171
    cmp-long v8, v8, v5

    .line 172
    .line 173
    if-gtz v8, :cond_1

    .line 174
    .line 175
    invoke-virtual {v10}, Lcom/dsh/mobile/TaskKeepAliveService$OutboxEntry;->getInflightSince()J

    .line 176
    .line 177
    .line 178
    move-result-wide v8

    .line 179
    invoke-direct {v1, v8, v9, v5, v6}, Lcom/dsh/mobile/TaskKeepAliveService;->outboxInflightFresh(JJ)Z

    .line 180
    .line 181
    .line 182
    move-result v8

    .line 183
    if-nez v8, :cond_1

    .line 184
    .line 185
    invoke-virtual {v10}, Lcom/dsh/mobile/TaskKeepAliveService$OutboxEntry;->getScope()Ljava/lang/String;

    .line 186
    .line 187
    .line 188
    move-result-object v8

    .line 189
    invoke-direct {v1, v8}, Lcom/dsh/mobile/TaskKeepAliveService;->configForScope(Ljava/lang/String;)Lcom/dsh/mobile/TaskKeepAliveService$TargetConfig;

    .line 190
    .line 191
    .line 192
    move-result-object v8

    .line 193
    if-nez v8, :cond_4

    .line 194
    .line 195
    const-string v19, "\u627e\u4e0d\u5230\u76ee\u6807\u914d\u7f6e"

    .line 196
    .line 197
    new-instance v12, Lcom/dsh/mobile/TaskKeepAliveService$OutboxPatch;

    .line 198
    .line 199
    invoke-virtual {v10}, Lcom/dsh/mobile/TaskKeepAliveService$OutboxEntry;->getId()Ljava/lang/String;

    .line 200
    .line 201
    .line 202
    move-result-object v13

    .line 203
    const-wide/16 v8, 0x7530

    .line 204
    .line 205
    add-long/2addr v8, v5

    .line 206
    invoke-static {v8, v9}, Ljava/lang/Long;->valueOf(J)Ljava/lang/Long;

    .line 207
    .line 208
    .line 209
    move-result-object v18

    .line 210
    const/16 v20, 0x1e

    .line 211
    .line 212
    const/16 v21, 0x0

    .line 213
    .line 214
    const/4 v14, 0x0

    .line 215
    const/4 v15, 0x0

    .line 216
    const/16 v16, 0x0

    .line 217
    .line 218
    const/16 v17, 0x0

    .line 219
    .line 220
    invoke-direct/range {v12 .. v21}, Lcom/dsh/mobile/TaskKeepAliveService$OutboxPatch;-><init>(Ljava/lang/String;ZZLjava/lang/String;Ljava/lang/Integer;Ljava/lang/Long;Ljava/lang/String;ILkotlin/jvm/internal/DefaultConstructorMarker;)V

    .line 221
    .line 222
    .line 223
    move-object/from16 v8, v19

    .line 224
    .line 225
    invoke-virtual {v3, v12}, Ljava/util/ArrayList;->add(Ljava/lang/Object;)Z

    .line 226
    .line 227
    .line 228
    invoke-virtual {v10}, Lcom/dsh/mobile/TaskKeepAliveService$OutboxEntry;->getId()Ljava/lang/String;

    .line 229
    .line 230
    .line 231
    move-result-object v9

    .line 232
    invoke-direct {v1, v9, v0, v8}, Lcom/dsh/mobile/TaskKeepAliveService;->emitOutboxSignal(Ljava/lang/String;Ljava/lang/String;Ljava/lang/String;)V

    .line 233
    .line 234
    .line 235
    goto/16 :goto_1

    .line 236
    .line 237
    :cond_4
    invoke-virtual {v10}, Lcom/dsh/mobile/TaskKeepAliveService$OutboxEntry;->getId()Ljava/lang/String;

    .line 238
    .line 239
    .line 240
    move-result-object v9

    .line 241
    const-string v12, "sending"

    .line 242
    .line 243
    invoke-direct {v1, v9, v12, v11}, Lcom/dsh/mobile/TaskKeepAliveService;->emitOutboxSignal(Ljava/lang/String;Ljava/lang/String;Ljava/lang/String;)V

    .line 244
    .line 245
    .line 246
    invoke-direct {v1, v8, v10}, Lcom/dsh/mobile/TaskKeepAliveService;->deliverOutboxEntry(Lcom/dsh/mobile/TaskKeepAliveService$TargetConfig;Lcom/dsh/mobile/TaskKeepAliveService$OutboxEntry;)Lcom/dsh/mobile/TaskKeepAliveService$OutboxDelivery;

    .line 247
    .line 248
    .line 249
    move-result-object v8

    .line 250
    sget-object v9, Lcom/dsh/mobile/TaskKeepAliveService$OutboxDelivery$Accepted;->INSTANCE:Lcom/dsh/mobile/TaskKeepAliveService$OutboxDelivery$Accepted;

    .line 251
    .line 252
    invoke-static {v8, v9}, Lag1;->b(Ljava/lang/Object;Ljava/lang/Object;)Z

    .line 253
    .line 254
    .line 255
    move-result v9

    .line 256
    if-eqz v9, :cond_5

    .line 257
    .line 258
    new-instance v12, Lcom/dsh/mobile/TaskKeepAliveService$OutboxPatch;

    .line 259
    .line 260
    invoke-virtual {v10}, Lcom/dsh/mobile/TaskKeepAliveService$OutboxEntry;->getId()Ljava/lang/String;

    .line 261
    .line 262
    .line 263
    move-result-object v13

    .line 264
    const/16 v20, 0x7c

    .line 265
    .line 266
    const/16 v21, 0x0

    .line 267
    .line 268
    const/4 v14, 0x1

    .line 269
    const/4 v15, 0x0

    .line 270
    const/16 v16, 0x0

    .line 271
    .line 272
    const/16 v17, 0x0

    .line 273
    .line 274
    const/16 v18, 0x0

    .line 275
    .line 276
    const/16 v19, 0x0

    .line 277
    .line 278
    invoke-direct/range {v12 .. v21}, Lcom/dsh/mobile/TaskKeepAliveService$OutboxPatch;-><init>(Ljava/lang/String;ZZLjava/lang/String;Ljava/lang/Integer;Ljava/lang/Long;Ljava/lang/String;ILkotlin/jvm/internal/DefaultConstructorMarker;)V

    .line 279
    .line 280
    .line 281
    invoke-virtual {v3, v12}, Ljava/util/ArrayList;->add(Ljava/lang/Object;)Z

    .line 282
    .line 283
    .line 284
    invoke-virtual {v10}, Lcom/dsh/mobile/TaskKeepAliveService$OutboxEntry;->getId()Ljava/lang/String;

    .line 285
    .line 286
    .line 287
    move-result-object v8

    .line 288
    const-string v9, "accepted"

    .line 289
    .line 290
    invoke-direct {v1, v8, v9, v11}, Lcom/dsh/mobile/TaskKeepAliveService;->emitOutboxSignal(Ljava/lang/String;Ljava/lang/String;Ljava/lang/String;)V

    .line 291
    .line 292
    .line 293
    goto/16 :goto_1

    .line 294
    .line 295
    :cond_5
    instance-of v9, v8, Lcom/dsh/mobile/TaskKeepAliveService$OutboxDelivery$Blocked;

    .line 296
    .line 297
    if-eqz v9, :cond_6

    .line 298
    .line 299
    new-instance v12, Lcom/dsh/mobile/TaskKeepAliveService$OutboxPatch;

    .line 300
    .line 301
    invoke-virtual {v10}, Lcom/dsh/mobile/TaskKeepAliveService$OutboxEntry;->getId()Ljava/lang/String;

    .line 302
    .line 303
    .line 304
    move-result-object v13

    .line 305
    const-string v16, "blocked"

    .line 306
    .line 307
    move-object v9, v8

    .line 308
    check-cast v9, Lcom/dsh/mobile/TaskKeepAliveService$OutboxDelivery$Blocked;

    .line 309
    .line 310
    invoke-virtual {v9}, Lcom/dsh/mobile/TaskKeepAliveService$OutboxDelivery$Blocked;->getError()Ljava/lang/String;

    .line 311
    .line 312
    .line 313
    move-result-object v19

    .line 314
    const/16 v20, 0x36

    .line 315
    .line 316
    const/16 v21, 0x0

    .line 317
    .line 318
    const/4 v14, 0x0

    .line 319
    const/4 v15, 0x0

    .line 320
    const/16 v17, 0x0

    .line 321
    .line 322
    const/16 v18, 0x0

    .line 323
    .line 324
    invoke-direct/range {v12 .. v21}, Lcom/dsh/mobile/TaskKeepAliveService$OutboxPatch;-><init>(Ljava/lang/String;ZZLjava/lang/String;Ljava/lang/Integer;Ljava/lang/Long;Ljava/lang/String;ILkotlin/jvm/internal/DefaultConstructorMarker;)V

    .line 325
    .line 326
    .line 327
    invoke-virtual {v3, v12}, Ljava/util/ArrayList;->add(Ljava/lang/Object;)Z

    .line 328
    .line 329
    .line 330
    invoke-virtual {v10}, Lcom/dsh/mobile/TaskKeepAliveService$OutboxEntry;->getId()Ljava/lang/String;

    .line 331
    .line 332
    .line 333
    move-result-object v9

    .line 334
    const-string v10, "blocked"

    .line 335
    .line 336
    check-cast v8, Lcom/dsh/mobile/TaskKeepAliveService$OutboxDelivery$Blocked;

    .line 337
    .line 338
    invoke-virtual {v8}, Lcom/dsh/mobile/TaskKeepAliveService$OutboxDelivery$Blocked;->getError()Ljava/lang/String;

    .line 339
    .line 340
    .line 341
    move-result-object v8

    .line 342
    invoke-direct {v1, v9, v10, v8}, Lcom/dsh/mobile/TaskKeepAliveService;->emitOutboxSignal(Ljava/lang/String;Ljava/lang/String;Ljava/lang/String;)V

    .line 343
    .line 344
    .line 345
    goto/16 :goto_1

    .line 346
    .line 347
    :cond_6
    instance-of v9, v8, Lcom/dsh/mobile/TaskKeepAliveService$OutboxDelivery$Defer;

    .line 348
    .line 349
    if-eqz v9, :cond_7

    .line 350
    .line 351
    new-instance v12, Lcom/dsh/mobile/TaskKeepAliveService$OutboxPatch;

    .line 352
    .line 353
    invoke-virtual {v10}, Lcom/dsh/mobile/TaskKeepAliveService$OutboxEntry;->getId()Ljava/lang/String;

    .line 354
    .line 355
    .line 356
    move-result-object v13

    .line 357
    const/4 v9, 0x0

    .line 358
    invoke-static {v9}, Lcom/dsh/mobile/TaskKeepAliveServiceKt;->access$outboxBackoffMs(I)J

    .line 359
    .line 360
    .line 361
    move-result-wide v14

    .line 362
    add-long/2addr v14, v5

    .line 363
    invoke-static {v14, v15}, Ljava/lang/Long;->valueOf(J)Ljava/lang/Long;

    .line 364
    .line 365
    .line 366
    move-result-object v18

    .line 367
    move-object v9, v8

    .line 368
    check-cast v9, Lcom/dsh/mobile/TaskKeepAliveService$OutboxDelivery$Defer;

    .line 369
    .line 370
    invoke-virtual {v9}, Lcom/dsh/mobile/TaskKeepAliveService$OutboxDelivery$Defer;->getError()Ljava/lang/String;

    .line 371
    .line 372
    .line 373
    move-result-object v19

    .line 374
    const/16 v20, 0x1e

    .line 375
    .line 376
    const/16 v21, 0x0

    .line 377
    .line 378
    const/4 v14, 0x0

    .line 379
    const/4 v15, 0x0

    .line 380
    const/16 v16, 0x0

    .line 381
    .line 382
    const/16 v17, 0x0

    .line 383
    .line 384
    invoke-direct/range {v12 .. v21}, Lcom/dsh/mobile/TaskKeepAliveService$OutboxPatch;-><init>(Ljava/lang/String;ZZLjava/lang/String;Ljava/lang/Integer;Ljava/lang/Long;Ljava/lang/String;ILkotlin/jvm/internal/DefaultConstructorMarker;)V

    .line 385
    .line 386
    .line 387
    invoke-virtual {v3, v12}, Ljava/util/ArrayList;->add(Ljava/lang/Object;)Z

    .line 388
    .line 389
    .line 390
    invoke-virtual {v10}, Lcom/dsh/mobile/TaskKeepAliveService$OutboxEntry;->getId()Ljava/lang/String;

    .line 391
    .line 392
    .line 393
    move-result-object v9

    .line 394
    check-cast v8, Lcom/dsh/mobile/TaskKeepAliveService$OutboxDelivery$Defer;

    .line 395
    .line 396
    invoke-virtual {v8}, Lcom/dsh/mobile/TaskKeepAliveService$OutboxDelivery$Defer;->getError()Ljava/lang/String;

    .line 397
    .line 398
    .line 399
    move-result-object v8

    .line 400
    invoke-direct {v1, v9, v0, v8}, Lcom/dsh/mobile/TaskKeepAliveService;->emitOutboxSignal(Ljava/lang/String;Ljava/lang/String;Ljava/lang/String;)V

    .line 401
    .line 402
    .line 403
    goto/16 :goto_1

    .line 404
    .line 405
    :cond_7
    instance-of v9, v8, Lcom/dsh/mobile/TaskKeepAliveService$OutboxDelivery$Retry;

    .line 406
    .line 407
    if-eqz v9, :cond_8

    .line 408
    .line 409
    invoke-virtual {v10}, Lcom/dsh/mobile/TaskKeepAliveService$OutboxEntry;->getAttempts()I

    .line 410
    .line 411
    .line 412
    move-result v9

    .line 413
    add-int/lit8 v9, v9, 0x1

    .line 414
    .line 415
    new-instance v11, Lcom/dsh/mobile/TaskKeepAliveService$OutboxPatch;

    .line 416
    .line 417
    invoke-virtual {v10}, Lcom/dsh/mobile/TaskKeepAliveService$OutboxEntry;->getId()Ljava/lang/String;

    .line 418
    .line 419
    .line 420
    move-result-object v12

    .line 421
    invoke-static {v9}, Ljava/lang/Integer;->valueOf(I)Ljava/lang/Integer;

    .line 422
    .line 423
    .line 424
    move-result-object v16

    .line 425
    invoke-static {v9}, Lcom/dsh/mobile/TaskKeepAliveServiceKt;->access$outboxBackoffMs(I)J

    .line 426
    .line 427
    .line 428
    move-result-wide v13

    .line 429
    add-long/2addr v13, v5

    .line 430
    invoke-static {v13, v14}, Ljava/lang/Long;->valueOf(J)Ljava/lang/Long;

    .line 431
    .line 432
    .line 433
    move-result-object v17

    .line 434
    move-object v13, v8

    .line 435
    check-cast v13, Lcom/dsh/mobile/TaskKeepAliveService$OutboxDelivery$Retry;

    .line 436
    .line 437
    invoke-virtual {v13}, Lcom/dsh/mobile/TaskKeepAliveService$OutboxDelivery$Retry;->getError()Ljava/lang/String;

    .line 438
    .line 439
    .line 440
    move-result-object v18

    .line 441
    const/16 v19, 0xe

    .line 442
    .line 443
    const/16 v20, 0x0

    .line 444
    .line 445
    const/4 v13, 0x0

    .line 446
    const/4 v14, 0x0

    .line 447
    const/4 v15, 0x0

    .line 448
    invoke-direct/range {v11 .. v20}, Lcom/dsh/mobile/TaskKeepAliveService$OutboxPatch;-><init>(Ljava/lang/String;ZZLjava/lang/String;Ljava/lang/Integer;Ljava/lang/Long;Ljava/lang/String;ILkotlin/jvm/internal/DefaultConstructorMarker;)V

    .line 449
    .line 450
    .line 451
    invoke-virtual {v3, v11}, Ljava/util/ArrayList;->add(Ljava/lang/Object;)Z

    .line 452
    .line 453
    .line 454
    invoke-virtual {v10}, Lcom/dsh/mobile/TaskKeepAliveService$OutboxEntry;->getId()Ljava/lang/String;

    .line 455
    .line 456
    .line 457
    move-result-object v11

    .line 458
    move-object v12, v8

    .line 459
    check-cast v12, Lcom/dsh/mobile/TaskKeepAliveService$OutboxDelivery$Retry;

    .line 460
    .line 461
    invoke-virtual {v12}, Lcom/dsh/mobile/TaskKeepAliveService$OutboxDelivery$Retry;->getError()Ljava/lang/String;

    .line 462
    .line 463
    .line 464
    move-result-object v12

    .line 465
    invoke-direct {v1, v11, v0, v12}, Lcom/dsh/mobile/TaskKeepAliveService;->emitOutboxSignal(Ljava/lang/String;Ljava/lang/String;Ljava/lang/String;)V

    .line 466
    .line 467
    .line 468
    invoke-virtual {v10}, Lcom/dsh/mobile/TaskKeepAliveService$OutboxEntry;->getId()Ljava/lang/String;

    .line 469
    .line 470
    .line 471
    move-result-object v10

    .line 472
    const/16 v11, 0x8

    .line 473
    .line 474
    invoke-static {v11, v10}, Lrq2;->Q(ILjava/lang/String;)Ljava/lang/String;

    .line 475
    .line 476
    .line 477
    move-result-object v10

    .line 478
    check-cast v8, Lcom/dsh/mobile/TaskKeepAliveService$OutboxDelivery$Retry;

    .line 479
    .line 480
    invoke-virtual {v8}, Lcom/dsh/mobile/TaskKeepAliveService$OutboxDelivery$Retry;->getError()Ljava/lang/String;

    .line 481
    .line 482
    .line 483
    move-result-object v8

    .line 484
    new-instance v11, Ljava/lang/StringBuilder;

    .line 485
    .line 486
    invoke-direct {v11}, Ljava/lang/StringBuilder;-><init>()V

    .line 487
    .line 488
    .line 489
    const-string v12, "\u53d1\u4ef6\u7bb1\u91cd\u8bd5 "

    .line 490
    .line 491
    invoke-virtual {v11, v12}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 492
    .line 493
    .line 494
    invoke-virtual {v11, v10}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 495
    .line 496
    .line 497
    const-string v10, " \u7b2c "

    .line 498
    .line 499
    invoke-virtual {v11, v10}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 500
    .line 501
    .line 502
    invoke-virtual {v11, v9}, Ljava/lang/StringBuilder;->append(I)Ljava/lang/StringBuilder;

    .line 503
    .line 504
    .line 505
    const-string v9, " \u6b21\uff1a"

    .line 506
    .line 507
    invoke-virtual {v11, v9}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 508
    .line 509
    .line 510
    invoke-virtual {v11, v8}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 511
    .line 512
    .line 513
    invoke-virtual {v11}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    .line 514
    .line 515
    .line 516
    move-result-object v8

    .line 517
    invoke-static {v2, v8}, Landroid/util/Log;->d(Ljava/lang/String;Ljava/lang/String;)I

    .line 518
    .line 519
    .line 520
    goto/16 :goto_1

    .line 521
    .line 522
    :cond_8
    invoke-static {v8}, Loy3;->c(Ljava/lang/Object;)V

    .line 523
    .line 524
    .line 525
    throw v11
    :try_end_0
    .catch Ljava/lang/Exception; {:try_start_0 .. :try_end_0} :catch_0
    .catchall {:try_start_0 .. :try_end_0} :catchall_0

    .line 526
    :cond_9
    iget-object v0, v1, Lcom/dsh/mobile/TaskKeepAliveService;->handler:Landroid/os/Handler;

    .line 527
    .line 528
    new-instance v2, Lsu2;

    .line 529
    .line 530
    invoke-direct {v2, v1, v3, v4}, Lsu2;-><init>(Ljava/lang/Object;Ljava/lang/Object;B)V

    .line 531
    .line 532
    .line 533
    :goto_3
    invoke-virtual {v0, v2}, Landroid/os/Handler;->post(Ljava/lang/Runnable;)Z

    .line 534
    .line 535
    .line 536
    return-void

    .line 537
    :catch_0
    move-exception v0

    .line 538
    :try_start_1
    invoke-virtual {v0}, Ljava/lang/Throwable;->getMessage()Ljava/lang/String;

    .line 539
    .line 540
    .line 541
    move-result-object v0

    .line 542
    new-instance v5, Ljava/lang/StringBuilder;

    .line 543
    .line 544
    invoke-direct {v5}, Ljava/lang/StringBuilder;-><init>()V

    .line 545
    .line 546
    .line 547
    const-string v6, "\u53d1\u4ef6\u7bb1\u8fd9\u4e00\u62cd\u5931\u8d25\uff1a"

    .line 548
    .line 549
    invoke-virtual {v5, v6}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 550
    .line 551
    .line 552
    invoke-virtual {v5, v0}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 553
    .line 554
    .line 555
    invoke-virtual {v5}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    .line 556
    .line 557
    .line 558
    move-result-object v0

    .line 559
    invoke-static {v2, v0}, Landroid/util/Log;->w(Ljava/lang/String;Ljava/lang/String;)I
    :try_end_1
    .catchall {:try_start_1 .. :try_end_1} :catchall_0

    .line 560
    .line 561
    .line 562
    iget-object v0, v1, Lcom/dsh/mobile/TaskKeepAliveService;->handler:Landroid/os/Handler;

    .line 563
    .line 564
    new-instance v2, Lsu2;

    .line 565
    .line 566
    invoke-direct {v2, v1, v3, v4}, Lsu2;-><init>(Ljava/lang/Object;Ljava/lang/Object;B)V

    .line 567
    .line 568
    .line 569
    goto :goto_3

    .line 570
    :catchall_0
    move-exception v0

    .line 571
    iget-object v2, v1, Lcom/dsh/mobile/TaskKeepAliveService;->handler:Landroid/os/Handler;

    .line 572
    .line 573
    new-instance v5, Lsu2;

    .line 574
    .line 575
    invoke-direct {v5, v1, v3, v4}, Lsu2;-><init>(Ljava/lang/Object;Ljava/lang/Object;B)V

    .line 576
    .line 577
    .line 578
    invoke-virtual {v2, v5}, Landroid/os/Handler;->post(Ljava/lang/Runnable;)Z

    .line 579
    .line 580
    .line 581
    throw v0
.end method

.method private static final pumpOutbox$lambda$1$1(Lcom/dsh/mobile/TaskKeepAliveService;Ljava/util/List;)V
    .locals 2

    .line 1
    const/4 v0, 0x0

    .line 2
    iput-boolean v0, p0, Lcom/dsh/mobile/TaskKeepAliveService;->outboxInFlight:Z

    .line 3
    .line 4
    invoke-interface {p1}, Ljava/util/Collection;->isEmpty()Z

    .line 5
    .line 6
    .line 7
    move-result v1

    .line 8
    if-nez v1, :cond_0

    .line 9
    .line 10
    invoke-direct {p0, p1}, Lcom/dsh/mobile/TaskKeepAliveService;->applyOutboxPatches(Ljava/util/List;)Ljava/util/List;

    .line 11
    .line 12
    .line 13
    move-result-object p1

    .line 14
    invoke-direct {p0, p1}, Lcom/dsh/mobile/TaskKeepAliveService;->commitOutbox(Ljava/util/List;)V

    .line 15
    .line 16
    .line 17
    :cond_0
    iget-boolean p1, p0, Lcom/dsh/mobile/TaskKeepAliveService;->outboxAgain:Z

    .line 18
    .line 19
    if-eqz p1, :cond_1

    .line 20
    .line 21
    iput-boolean v0, p0, Lcom/dsh/mobile/TaskKeepAliveService;->outboxAgain:Z

    .line 22
    .line 23
    invoke-direct {p0}, Lcom/dsh/mobile/TaskKeepAliveService;->pumpOutbox()V

    .line 24
    .line 25
    .line 26
    return-void

    .line 27
    :cond_1
    invoke-direct {p0}, Lcom/dsh/mobile/TaskKeepAliveService;->scheduleOutboxWake()V

    .line 28
    .line 29
    .line 30
    return-void
.end method

.method public static synthetic q(Lcom/dsh/mobile/UploadJob;)V
    .locals 0

    .line 1
    invoke-static {p0}, Lcom/dsh/mobile/TaskKeepAliveService;->prepareOutboxContent$lambda$4(Lcom/dsh/mobile/UploadJob;)V

    .line 2
    .line 3
    .line 4
    return-void
.end method

.method private final queryDelivery(Ljava/lang/String;Lcom/dsh/mobile/TaskKeepAliveService$TargetConfig;Ljava/lang/String;Ljava/lang/String;J)Lcom/dsh/mobile/TaskKeepAliveService$DeliveryVerdict;
    .locals 13

    .line 1
    move-object/from16 v0, p4

    .line 2
    .line 3
    const/4 v1, 0x0

    .line 4
    :try_start_0
    new-instance v2, Ljava/lang/StringBuilder;

    .line 5
    .line 6
    invoke-direct {v2}, Ljava/lang/StringBuilder;-><init>()V

    .line 7
    .line 8
    .line 9
    invoke-virtual {v2, p1}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 10
    .line 11
    .line 12
    move-object/from16 p1, p3

    .line 13
    .line 14
    invoke-virtual {v2, p1}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 15
    .line 16
    .line 17
    invoke-virtual {v2}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    .line 18
    .line 19
    .line 20
    move-result-object v4

    .line 21
    const/4 v7, 0x4

    .line 22
    const/4 v8, 0x0

    .line 23
    const/4 v6, 0x0

    .line 24
    move-object v3, p0

    .line 25
    move-object v5, p2

    .line 26
    invoke-static/range {v3 .. v8}, Lcom/dsh/mobile/TaskKeepAliveService;->openJson$default(Lcom/dsh/mobile/TaskKeepAliveService;Ljava/lang/String;Lcom/dsh/mobile/TaskKeepAliveService$TargetConfig;IILjava/lang/Object;)Li12;

    .line 27
    .line 28
    .line 29
    move-result-object p1

    .line 30
    iget-object v3, p1, Li12;->W:Ljava/lang/Object;

    .line 31
    .line 32
    check-cast v3, Ljava/net/HttpURLConnection;

    .line 33
    .line 34
    iget-object p1, p1, Li12;->X:Ljava/lang/Object;

    .line 35
    .line 36
    move-object v4, p1

    .line 37
    check-cast v4, Lcom/dsh/mobile/TaskKeepAliveService$RequestSeal;
    :try_end_0
    .catch Ljava/lang/Exception; {:try_start_0 .. :try_end_0} :catch_4
    .catchall {:try_start_0 .. :try_end_0} :catchall_0

    .line 38
    .line 39
    :try_start_1
    new-instance p1, Li12;

    .line 40
    .line 41
    invoke-direct {p1, v0, v3}, Li12;-><init>(Ljava/lang/Object;Ljava/lang/Object;)V

    .line 42
    .line 43
    .line 44
    iput-object p1, p0, Lcom/dsh/mobile/TaskKeepAliveService;->outboxConnection:Li12;

    .line 45
    .line 46
    invoke-static {}, Landroid/os/SystemClock;->elapsedRealtime()J

    .line 47
    .line 48
    .line 49
    move-result-wide v5

    .line 50
    sub-long v7, p5, v5

    .line 51
    .line 52
    const-wide/16 v9, 0x1

    .line 53
    .line 54
    const-wide/16 v11, 0x2710

    .line 55
    .line 56
    invoke-static/range {v7 .. v12}, Lhw3;->d(JJJ)J

    .line 57
    .line 58
    .line 59
    move-result-wide v5

    .line 60
    long-to-int p1, v5

    .line 61
    const/16 v5, 0xfa0

    .line 62
    .line 63
    invoke-static {v5, p1}, Ljava/lang/Math;->min(II)I

    .line 64
    .line 65
    .line 66
    move-result v5

    .line 67
    invoke-virtual {v3, v5}, Ljava/net/URLConnection;->setConnectTimeout(I)V

    .line 68
    .line 69
    .line 70
    invoke-virtual {v3, p1}, Ljava/net/URLConnection;->setReadTimeout(I)V

    .line 71
    .line 72
    .line 73
    iget-object p1, p0, Lcom/dsh/mobile/TaskKeepAliveService;->outboxEntries:Ljava/util/List;

    .line 74
    .line 75
    if-eqz p1, :cond_0

    .line 76
    .line 77
    invoke-interface {p1}, Ljava/util/Collection;->isEmpty()Z

    .line 78
    .line 79
    .line 80
    move-result v5

    .line 81
    if-nez v5, :cond_5

    .line 82
    .line 83
    :cond_0
    invoke-interface {p1}, Ljava/lang/Iterable;->iterator()Ljava/util/Iterator;

    .line 84
    .line 85
    .line 86
    move-result-object p1

    .line 87
    :cond_1
    invoke-interface {p1}, Ljava/util/Iterator;->hasNext()Z

    .line 88
    .line 89
    .line 90
    move-result v5

    .line 91
    if-eqz v5, :cond_5

    .line 92
    .line 93
    invoke-interface {p1}, Ljava/util/Iterator;->next()Ljava/lang/Object;

    .line 94
    .line 95
    .line 96
    move-result-object v5

    .line 97
    check-cast v5, Lcom/dsh/mobile/TaskKeepAliveService$OutboxEntry;

    .line 98
    .line 99
    invoke-virtual {v5}, Lcom/dsh/mobile/TaskKeepAliveService$OutboxEntry;->getId()Ljava/lang/String;

    .line 100
    .line 101
    .line 102
    move-result-object v5

    .line 103
    invoke-static {v5, v0}, Lag1;->b(Ljava/lang/Object;Ljava/lang/Object;)Z

    .line 104
    .line 105
    .line 106
    move-result v5

    .line 107
    if-eqz v5, :cond_1

    .line 108
    .line 109
    invoke-virtual {v3}, Ljava/net/HttpURLConnection;->getResponseCode()I

    .line 110
    .line 111
    .line 112
    move-result p1

    .line 113
    const/16 v0, 0x194

    .line 114
    .line 115
    if-ne p1, v0, :cond_2

    .line 116
    .line 117
    sget-object p0, Lcom/dsh/mobile/TaskKeepAliveService$DeliveryVerdict;->Absent:Lcom/dsh/mobile/TaskKeepAliveService$DeliveryVerdict;
    :try_end_1
    .catch Ljava/lang/Exception; {:try_start_1 .. :try_end_1} :catch_3
    .catchall {:try_start_1 .. :try_end_1} :catchall_1

    .line 118
    .line 119
    :try_start_2
    invoke-virtual {v3}, Ljava/net/HttpURLConnection;->disconnect()V
    :try_end_2
    .catch Ljava/lang/Exception; {:try_start_2 .. :try_end_2} :catch_0

    .line 120
    .line 121
    .line 122
    :catch_0
    return-object p0

    .line 123
    :cond_2
    const/16 v0, 0xc8

    .line 124
    .line 125
    if-gt v0, p1, :cond_4

    .line 126
    .line 127
    const/16 v0, 0x12c

    .line 128
    .line 129
    if-ge p1, v0, :cond_4

    .line 130
    .line 131
    const/4 v6, 0x4

    .line 132
    const/4 v7, 0x0

    .line 133
    const/4 v5, 0x0

    .line 134
    move-object v2, p0

    .line 135
    :try_start_3
    invoke-static/range {v2 .. v7}, Lcom/dsh/mobile/TaskKeepAliveService;->readJson$default(Lcom/dsh/mobile/TaskKeepAliveService;Ljava/net/HttpURLConnection;Lcom/dsh/mobile/TaskKeepAliveService$RequestSeal;Ljava/lang/String;ILjava/lang/Object;)Lorg/json/JSONObject;

    .line 136
    .line 137
    .line 138
    move-result-object p0

    .line 139
    const-string p1, "delivered"

    .line 140
    .line 141
    invoke-virtual {p0, p1}, Lorg/json/JSONObject;->opt(Ljava/lang/String;)Ljava/lang/Object;

    .line 142
    .line 143
    .line 144
    move-result-object p0

    .line 145
    sget-object p1, Ljava/lang/Boolean;->TRUE:Ljava/lang/Boolean;

    .line 146
    .line 147
    invoke-static {p0, p1}, Lag1;->b(Ljava/lang/Object;Ljava/lang/Object;)Z

    .line 148
    .line 149
    .line 150
    move-result p1

    .line 151
    if-eqz p1, :cond_3

    .line 152
    .line 153
    sget-object v1, Lcom/dsh/mobile/TaskKeepAliveService$DeliveryVerdict;->Delivered:Lcom/dsh/mobile/TaskKeepAliveService$DeliveryVerdict;

    .line 154
    .line 155
    goto :goto_2

    .line 156
    :cond_3
    sget-object p1, Ljava/lang/Boolean;->FALSE:Ljava/lang/Boolean;

    .line 157
    .line 158
    invoke-static {p0, p1}, Lag1;->b(Ljava/lang/Object;Ljava/lang/Object;)Z

    .line 159
    .line 160
    .line 161
    move-result p0

    .line 162
    if-eqz p0, :cond_6

    .line 163
    .line 164
    sget-object v1, Lcom/dsh/mobile/TaskKeepAliveService$DeliveryVerdict;->Absent:Lcom/dsh/mobile/TaskKeepAliveService$DeliveryVerdict;
    :try_end_3
    .catch Ljava/lang/Exception; {:try_start_3 .. :try_end_3} :catch_3
    .catchall {:try_start_3 .. :try_end_3} :catchall_1

    .line 165
    .line 166
    goto :goto_2

    .line 167
    :cond_4
    :try_start_4
    invoke-virtual {v3}, Ljava/net/HttpURLConnection;->disconnect()V
    :try_end_4
    .catch Ljava/lang/Exception; {:try_start_4 .. :try_end_4} :catch_1

    .line 168
    .line 169
    .line 170
    :catch_1
    return-object v1

    .line 171
    :cond_5
    :try_start_5
    invoke-virtual {v3}, Ljava/net/HttpURLConnection;->disconnect()V
    :try_end_5
    .catch Ljava/lang/Exception; {:try_start_5 .. :try_end_5} :catch_2

    .line 172
    .line 173
    .line 174
    :catch_2
    return-object v1

    .line 175
    :goto_0
    move-object v1, v3

    .line 176
    goto :goto_3

    .line 177
    :catch_3
    move-exception v0

    .line 178
    move-object p0, v0

    .line 179
    goto :goto_1

    .line 180
    :catchall_0
    move-exception v0

    .line 181
    move-object p0, v0

    .line 182
    goto :goto_3

    .line 183
    :catch_4
    move-exception v0

    .line 184
    move-object p0, v0

    .line 185
    move-object v3, v1

    .line 186
    :goto_1
    :try_start_6
    const-string p1, "DSH-TaskMonitor"

    .line 187
    .line 188
    invoke-virtual {p0}, Ljava/lang/Throwable;->getMessage()Ljava/lang/String;

    .line 189
    .line 190
    .line 191
    move-result-object p0

    .line 192
    new-instance v0, Ljava/lang/StringBuilder;

    .line 193
    .line 194
    invoke-direct {v0}, Ljava/lang/StringBuilder;-><init>()V

    .line 195
    .line 196
    .line 197
    const-string v2, "\u6295\u9012\u56de\u67e5\u5931\u8d25\uff1a"

    .line 198
    .line 199
    invoke-virtual {v0, v2}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 200
    .line 201
    .line 202
    invoke-virtual {v0, p0}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 203
    .line 204
    .line 205
    invoke-virtual {v0}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    .line 206
    .line 207
    .line 208
    move-result-object p0

    .line 209
    invoke-static {p1, p0}, Landroid/util/Log;->d(Ljava/lang/String;Ljava/lang/String;)I
    :try_end_6
    .catchall {:try_start_6 .. :try_end_6} :catchall_1

    .line 210
    .line 211
    .line 212
    if-eqz v3, :cond_7

    .line 213
    .line 214
    :cond_6
    :goto_2
    :try_start_7
    invoke-virtual {v3}, Ljava/net/HttpURLConnection;->disconnect()V
    :try_end_7
    .catch Ljava/lang/Exception; {:try_start_7 .. :try_end_7} :catch_5

    .line 215
    .line 216
    .line 217
    :catch_5
    :cond_7
    return-object v1

    .line 218
    :catchall_1
    move-exception v0

    .line 219
    move-object p0, v0

    .line 220
    goto :goto_0

    .line 221
    :goto_3
    if-eqz v1, :cond_8

    .line 222
    .line 223
    :try_start_8
    invoke-virtual {v1}, Ljava/net/HttpURLConnection;->disconnect()V
    :try_end_8
    .catch Ljava/lang/Exception; {:try_start_8 .. :try_end_8} :catch_6

    .line 224
    .line 225
    .line 226
    :catch_6
    :cond_8
    throw p0
.end method

.method public static synthetic r(Lcom/dsh/mobile/TaskKeepAliveService;)Ln13;
    .locals 0

    .line 1
    invoke-static {p0}, Lcom/dsh/mobile/TaskKeepAliveService;->memoryGuard$lambda$0(Lcom/dsh/mobile/TaskKeepAliveService;)Ln13;

    .line 2
    .line 3
    .line 4
    move-result-object p0

    .line 5
    return-object p0
.end method

.method private final readJson(Ljava/net/HttpURLConnection;Lcom/dsh/mobile/TaskKeepAliveService$RequestSeal;Ljava/lang/String;)Lorg/json/JSONObject;
    .locals 12

    .line 1
    invoke-virtual {p1}, Ljava/net/URLConnection;->getInputStream()Ljava/io/InputStream;

    .line 2
    .line 3
    .line 4
    move-result-object p0

    .line 5
    invoke-virtual {p0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 6
    .line 7
    .line 8
    sget-object p1, Lr00;->a:Ljava/nio/charset/Charset;

    .line 9
    .line 10
    new-instance v0, Ljava/io/InputStreamReader;

    .line 11
    .line 12
    invoke-direct {v0, p0, p1}, Ljava/io/InputStreamReader;-><init>(Ljava/io/InputStream;Ljava/nio/charset/Charset;)V

    .line 13
    .line 14
    .line 15
    new-instance p0, Ljava/io/BufferedReader;

    .line 16
    .line 17
    const/16 v1, 0x2000

    .line 18
    .line 19
    invoke-direct {p0, v0, v1}, Ljava/io/BufferedReader;-><init>(Ljava/io/Reader;I)V

    .line 20
    .line 21
    .line 22
    :try_start_0
    invoke-static {p0}, Lly3;->a(Ljava/io/Reader;)Ljava/lang/String;

    .line 23
    .line 24
    .line 25
    move-result-object v0
    :try_end_0
    .catchall {:try_start_0 .. :try_end_0} :catchall_0

    .line 26
    invoke-interface {p0}, Ljava/io/Closeable;->close()V

    .line 27
    .line 28
    .line 29
    new-instance v3, Lorg/json/JSONObject;

    .line 30
    .line 31
    invoke-direct {v3, v0}, Lorg/json/JSONObject;-><init>(Ljava/lang/String;)V

    .line 32
    .line 33
    .line 34
    if-eqz p2, :cond_3

    .line 35
    .line 36
    const-string p0, "env"

    .line 37
    .line 38
    invoke-virtual {v3, p0}, Lorg/json/JSONObject;->optJSONObject(Ljava/lang/String;)Lorg/json/JSONObject;

    .line 39
    .line 40
    .line 41
    move-result-object v6

    .line 42
    const/4 p0, 0x2

    .line 43
    const/4 v0, 0x0

    .line 44
    const-string v1, "v"

    .line 45
    .line 46
    if-eqz v6, :cond_2

    .line 47
    .line 48
    invoke-virtual {v6, v1, v0}, Lorg/json/JSONObject;->optInt(Ljava/lang/String;I)I

    .line 49
    .line 50
    .line 51
    move-result v2

    .line 52
    if-ne v2, p0, :cond_2

    .line 53
    .line 54
    new-instance p0, Lorg/json/JSONObject;

    .line 55
    .line 56
    new-instance v0, Ljava/lang/String;

    .line 57
    .line 58
    sget-object v4, Lcom/dsh/mobile/DeviceEnvelope;->INSTANCE:Lcom/dsh/mobile/DeviceEnvelope;

    .line 59
    .line 60
    invoke-virtual {p2}, Lcom/dsh/mobile/TaskKeepAliveService$RequestSeal;->getKeys()Lcom/dsh/mobile/DeviceEnvelope$Keys;

    .line 61
    .line 62
    .line 63
    move-result-object v5

    .line 64
    invoke-virtual {p2}, Lcom/dsh/mobile/TaskKeepAliveService$RequestSeal;->getUrl()Ljava/lang/String;

    .line 65
    .line 66
    .line 67
    move-result-object v8

    .line 68
    invoke-virtual {p2}, Lcom/dsh/mobile/TaskKeepAliveService$RequestSeal;->getTs()J

    .line 69
    .line 70
    .line 71
    move-result-wide v9

    .line 72
    invoke-virtual {p2}, Lcom/dsh/mobile/TaskKeepAliveService$RequestSeal;->getNonce()Ljava/lang/String;

    .line 73
    .line 74
    .line 75
    move-result-object v11

    .line 76
    move-object v7, p3

    .line 77
    invoke-virtual/range {v4 .. v11}, Lcom/dsh/mobile/DeviceEnvelope;->open(Lcom/dsh/mobile/DeviceEnvelope$Keys;Lorg/json/JSONObject;Ljava/lang/String;Ljava/lang/String;JLjava/lang/String;)[B

    .line 78
    .line 79
    .line 80
    move-result-object p2

    .line 81
    invoke-direct {v0, p2, p1}, Ljava/lang/String;-><init>([BLjava/nio/charset/Charset;)V

    .line 82
    .line 83
    .line 84
    invoke-direct {p0, v0}, Lorg/json/JSONObject;-><init>(Ljava/lang/String;)V

    .line 85
    .line 86
    .line 87
    const-string p1, "revision"

    .line 88
    .line 89
    const-string p2, "generatedAt"

    .line 90
    .line 91
    const-string p3, "ok"

    .line 92
    .line 93
    filled-new-array {p3, p1, p2}, [Ljava/lang/String;

    .line 94
    .line 95
    .line 96
    move-result-object p1

    .line 97
    invoke-static {p1}, Lq20;->g([Ljava/lang/Object;)Ljava/util/List;

    .line 98
    .line 99
    .line 100
    move-result-object p1

    .line 101
    invoke-interface {p1}, Ljava/util/List;->iterator()Ljava/util/Iterator;

    .line 102
    .line 103
    .line 104
    move-result-object p1

    .line 105
    :cond_0
    :goto_0
    invoke-interface {p1}, Ljava/util/Iterator;->hasNext()Z

    .line 106
    .line 107
    .line 108
    move-result p2

    .line 109
    if-eqz p2, :cond_1

    .line 110
    .line 111
    invoke-interface {p1}, Ljava/util/Iterator;->next()Ljava/lang/Object;

    .line 112
    .line 113
    .line 114
    move-result-object p2

    .line 115
    check-cast p2, Ljava/lang/String;

    .line 116
    .line 117
    invoke-virtual {v3, p2}, Lorg/json/JSONObject;->has(Ljava/lang/String;)Z

    .line 118
    .line 119
    .line 120
    move-result p3

    .line 121
    if-eqz p3, :cond_0

    .line 122
    .line 123
    invoke-virtual {p0, p2}, Lorg/json/JSONObject;->has(Ljava/lang/String;)Z

    .line 124
    .line 125
    .line 126
    move-result p3

    .line 127
    if-nez p3, :cond_0

    .line 128
    .line 129
    invoke-virtual {v3, p2}, Lorg/json/JSONObject;->get(Ljava/lang/String;)Ljava/lang/Object;

    .line 130
    .line 131
    .line 132
    move-result-object p3

    .line 133
    invoke-virtual {p0, p2, p3}, Lorg/json/JSONObject;->put(Ljava/lang/String;Ljava/lang/Object;)Lorg/json/JSONObject;

    .line 134
    .line 135
    .line 136
    goto :goto_0

    .line 137
    :cond_1
    return-object p0

    .line 138
    :cond_2
    move-object v4, p3

    .line 139
    invoke-virtual {v3, v1, v0}, Lorg/json/JSONObject;->optInt(Ljava/lang/String;I)I

    .line 140
    .line 141
    .line 142
    move-result p3

    .line 143
    if-eq p3, p0, :cond_4

    .line 144
    .line 145
    :cond_3
    return-object v3

    .line 146
    :cond_4
    new-instance p0, Lorg/json/JSONObject;

    .line 147
    .line 148
    new-instance p3, Ljava/lang/String;

    .line 149
    .line 150
    sget-object v1, Lcom/dsh/mobile/DeviceEnvelope;->INSTANCE:Lcom/dsh/mobile/DeviceEnvelope;

    .line 151
    .line 152
    invoke-virtual {p2}, Lcom/dsh/mobile/TaskKeepAliveService$RequestSeal;->getKeys()Lcom/dsh/mobile/DeviceEnvelope$Keys;

    .line 153
    .line 154
    .line 155
    move-result-object v2

    .line 156
    invoke-virtual {p2}, Lcom/dsh/mobile/TaskKeepAliveService$RequestSeal;->getUrl()Ljava/lang/String;

    .line 157
    .line 158
    .line 159
    move-result-object v5

    .line 160
    invoke-virtual {p2}, Lcom/dsh/mobile/TaskKeepAliveService$RequestSeal;->getTs()J

    .line 161
    .line 162
    .line 163
    move-result-wide v6

    .line 164
    invoke-virtual {p2}, Lcom/dsh/mobile/TaskKeepAliveService$RequestSeal;->getNonce()Ljava/lang/String;

    .line 165
    .line 166
    .line 167
    move-result-object v8

    .line 168
    invoke-virtual/range {v1 .. v8}, Lcom/dsh/mobile/DeviceEnvelope;->open(Lcom/dsh/mobile/DeviceEnvelope$Keys;Lorg/json/JSONObject;Ljava/lang/String;Ljava/lang/String;JLjava/lang/String;)[B

    .line 169
    .line 170
    .line 171
    move-result-object p2

    .line 172
    invoke-direct {p3, p2, p1}, Ljava/lang/String;-><init>([BLjava/nio/charset/Charset;)V

    .line 173
    .line 174
    .line 175
    invoke-direct {p0, p3}, Lorg/json/JSONObject;-><init>(Ljava/lang/String;)V

    .line 176
    .line 177
    .line 178
    return-object p0

    .line 179
    :catchall_0
    move-exception v0

    .line 180
    move-object p1, v0

    .line 181
    :try_start_1
    throw p1
    :try_end_1
    .catchall {:try_start_1 .. :try_end_1} :catchall_1

    .line 182
    :catchall_1
    move-exception v0

    .line 183
    move-object p2, v0

    .line 184
    invoke-static {p0, p1}, Lfy3;->a(Ljava/io/Closeable;Ljava/lang/Throwable;)V

    .line 185
    .line 186
    .line 187
    throw p2
.end method

.method public static synthetic readJson$default(Lcom/dsh/mobile/TaskKeepAliveService;Ljava/net/HttpURLConnection;Lcom/dsh/mobile/TaskKeepAliveService$RequestSeal;Ljava/lang/String;ILjava/lang/Object;)Lorg/json/JSONObject;
    .locals 0

    .line 1
    and-int/lit8 p4, p4, 0x4

    .line 2
    .line 3
    if-eqz p4, :cond_0

    .line 4
    .line 5
    const-string p3, "GET"

    .line 6
    .line 7
    :cond_0
    invoke-direct {p0, p1, p2, p3}, Lcom/dsh/mobile/TaskKeepAliveService;->readJson(Ljava/net/HttpURLConnection;Lcom/dsh/mobile/TaskKeepAliveService$RequestSeal;Ljava/lang/String;)Lorg/json/JSONObject;

    .line 8
    .line 9
    .line 10
    move-result-object p0

    .line 11
    return-object p0
.end method

.method private final readOutboxAcceptance(Ljava/net/HttpURLConnection;Lcom/dsh/mobile/TaskKeepAliveService$RequestSeal;Z)Z
    .locals 10

    .line 1
    invoke-virtual {p1}, Ljava/net/URLConnection;->getInputStream()Ljava/io/InputStream;

    .line 2
    .line 3
    .line 4
    move-result-object p1

    .line 5
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 6
    .line 7
    .line 8
    sget-object v0, Lr00;->a:Ljava/nio/charset/Charset;

    .line 9
    .line 10
    new-instance v1, Ljava/io/InputStreamReader;

    .line 11
    .line 12
    invoke-direct {v1, p1, v0}, Ljava/io/InputStreamReader;-><init>(Ljava/io/InputStream;Ljava/nio/charset/Charset;)V

    .line 13
    .line 14
    .line 15
    new-instance p1, Ljava/io/BufferedReader;

    .line 16
    .line 17
    const/16 v2, 0x2000

    .line 18
    .line 19
    invoke-direct {p1, v1, v2}, Ljava/io/BufferedReader;-><init>(Ljava/io/Reader;I)V

    .line 20
    .line 21
    .line 22
    :try_start_0
    invoke-static {p1}, Lly3;->a(Ljava/io/Reader;)Ljava/lang/String;

    .line 23
    .line 24
    .line 25
    move-result-object v1
    :try_end_0
    .catchall {:try_start_0 .. :try_end_0} :catchall_0

    .line 26
    invoke-interface {p1}, Ljava/io/Closeable;->close()V

    .line 27
    .line 28
    .line 29
    new-instance p1, Lorg/json/JSONObject;

    .line 30
    .line 31
    invoke-direct {p1, v1}, Lorg/json/JSONObject;-><init>(Ljava/lang/String;)V

    .line 32
    .line 33
    .line 34
    if-nez p2, :cond_0

    .line 35
    .line 36
    invoke-direct {p0, p1, p3}, Lcom/dsh/mobile/TaskKeepAliveService;->outboxAcceptedBody(Lorg/json/JSONObject;Z)Z

    .line 37
    .line 38
    .line 39
    move-result p0

    .line 40
    return p0

    .line 41
    :cond_0
    const-string v1, "env"

    .line 42
    .line 43
    invoke-virtual {p1, v1}, Lorg/json/JSONObject;->optJSONObject(Ljava/lang/String;)Lorg/json/JSONObject;

    .line 44
    .line 45
    .line 46
    move-result-object v1

    .line 47
    if-nez v1, :cond_1

    .line 48
    .line 49
    move-object v4, p1

    .line 50
    goto :goto_0

    .line 51
    :cond_1
    move-object v4, v1

    .line 52
    :goto_0
    new-instance p1, Lorg/json/JSONObject;

    .line 53
    .line 54
    new-instance v1, Ljava/lang/String;

    .line 55
    .line 56
    sget-object v2, Lcom/dsh/mobile/DeviceEnvelope;->INSTANCE:Lcom/dsh/mobile/DeviceEnvelope;

    .line 57
    .line 58
    invoke-virtual {p2}, Lcom/dsh/mobile/TaskKeepAliveService$RequestSeal;->getKeys()Lcom/dsh/mobile/DeviceEnvelope$Keys;

    .line 59
    .line 60
    .line 61
    move-result-object v3

    .line 62
    invoke-virtual {p2}, Lcom/dsh/mobile/TaskKeepAliveService$RequestSeal;->getUrl()Ljava/lang/String;

    .line 63
    .line 64
    .line 65
    move-result-object v6

    .line 66
    invoke-virtual {p2}, Lcom/dsh/mobile/TaskKeepAliveService$RequestSeal;->getTs()J

    .line 67
    .line 68
    .line 69
    move-result-wide v7

    .line 70
    invoke-virtual {p2}, Lcom/dsh/mobile/TaskKeepAliveService$RequestSeal;->getNonce()Ljava/lang/String;

    .line 71
    .line 72
    .line 73
    move-result-object v9

    .line 74
    const-string v5, "POST"

    .line 75
    .line 76
    invoke-virtual/range {v2 .. v9}, Lcom/dsh/mobile/DeviceEnvelope;->open(Lcom/dsh/mobile/DeviceEnvelope$Keys;Lorg/json/JSONObject;Ljava/lang/String;Ljava/lang/String;JLjava/lang/String;)[B

    .line 77
    .line 78
    .line 79
    move-result-object p2

    .line 80
    invoke-direct {v1, p2, v0}, Ljava/lang/String;-><init>([BLjava/nio/charset/Charset;)V

    .line 81
    .line 82
    .line 83
    invoke-direct {p1, v1}, Lorg/json/JSONObject;-><init>(Ljava/lang/String;)V

    .line 84
    .line 85
    .line 86
    invoke-direct {p0, p1, p3}, Lcom/dsh/mobile/TaskKeepAliveService;->outboxAcceptedBody(Lorg/json/JSONObject;Z)Z

    .line 87
    .line 88
    .line 89
    move-result p0

    .line 90
    return p0

    .line 91
    :catchall_0
    move-exception v0

    .line 92
    move-object p0, v0

    .line 93
    :try_start_1
    throw p0
    :try_end_1
    .catchall {:try_start_1 .. :try_end_1} :catchall_1

    .line 94
    :catchall_1
    move-exception v0

    .line 95
    move-object p2, v0

    .line 96
    invoke-static {p1, p0}, Lfy3;->a(Ljava/io/Closeable;Ljava/lang/Throwable;)V

    .line 97
    .line 98
    .line 99
    throw p2
.end method

.method private final readOutboxFailure(Ljava/net/HttpURLConnection;)Lcom/dsh/mobile/TaskKeepAliveService$OutboxFailure;
    .locals 4

    .line 1
    const/4 p0, 0x0

    .line 2
    :try_start_0
    invoke-virtual {p1}, Ljava/net/HttpURLConnection;->getErrorStream()Ljava/io/InputStream;

    .line 3
    .line 4
    .line 5
    move-result-object v0

    .line 6
    if-nez v0, :cond_0

    .line 7
    .line 8
    invoke-virtual {p1}, Ljava/net/URLConnection;->getInputStream()Ljava/io/InputStream;

    .line 9
    .line 10
    .line 11
    move-result-object v0

    .line 12
    :cond_0
    if-eqz v0, :cond_1

    .line 13
    .line 14
    sget-object p1, Lr00;->a:Ljava/nio/charset/Charset;

    .line 15
    .line 16
    new-instance v1, Ljava/io/InputStreamReader;

    .line 17
    .line 18
    invoke-direct {v1, v0, p1}, Ljava/io/InputStreamReader;-><init>(Ljava/io/InputStream;Ljava/nio/charset/Charset;)V

    .line 19
    .line 20
    .line 21
    new-instance p1, Ljava/io/BufferedReader;

    .line 22
    .line 23
    const/16 v0, 0x2000

    .line 24
    .line 25
    invoke-direct {p1, v1, v0}, Ljava/io/BufferedReader;-><init>(Ljava/io/Reader;I)V
    :try_end_0
    .catch Ljava/lang/Exception; {:try_start_0 .. :try_end_0} :catch_0

    .line 26
    .line 27
    .line 28
    :try_start_1
    invoke-static {p1}, Lly3;->a(Ljava/io/Reader;)Ljava/lang/String;

    .line 29
    .line 30
    .line 31
    move-result-object v0
    :try_end_1
    .catchall {:try_start_1 .. :try_end_1} :catchall_0

    .line 32
    :try_start_2
    invoke-interface {p1}, Ljava/io/Closeable;->close()V
    :try_end_2
    .catch Ljava/lang/Exception; {:try_start_2 .. :try_end_2} :catch_0

    .line 33
    .line 34
    .line 35
    goto :goto_0

    .line 36
    :catchall_0
    move-exception v0

    .line 37
    :try_start_3
    throw v0
    :try_end_3
    .catchall {:try_start_3 .. :try_end_3} :catchall_1

    .line 38
    :catchall_1
    move-exception v1

    .line 39
    :try_start_4
    invoke-static {p1, v0}, Lfy3;->a(Ljava/io/Closeable;Ljava/lang/Throwable;)V

    .line 40
    .line 41
    .line 42
    throw v1

    .line 43
    :cond_1
    move-object v0, p0

    .line 44
    :goto_0
    if-nez v0, :cond_2

    .line 45
    .line 46
    const-string v0, ""

    .line 47
    .line 48
    :cond_2
    invoke-static {v0}, Lrq2;->U(Ljava/lang/String;)Ljava/lang/CharSequence;

    .line 49
    .line 50
    .line 51
    move-result-object p1

    .line 52
    invoke-virtual {p1}, Ljava/lang/Object;->toString()Ljava/lang/String;

    .line 53
    .line 54
    .line 55
    move-result-object p1

    .line 56
    const-string v1, "{"

    .line 57
    .line 58
    const/4 v2, 0x0

    .line 59
    invoke-static {p1, v1, v2}, Lzq2;->o(Ljava/lang/String;Ljava/lang/String;Z)Z

    .line 60
    .line 61
    .line 62
    move-result p1

    .line 63
    if-nez p1, :cond_3

    .line 64
    .line 65
    new-instance p1, Lcom/dsh/mobile/TaskKeepAliveService$OutboxFailure;

    .line 66
    .line 67
    invoke-direct {p1, p0, p0}, Lcom/dsh/mobile/TaskKeepAliveService$OutboxFailure;-><init>(Ljava/lang/String;Ljava/lang/String;)V

    .line 68
    .line 69
    .line 70
    return-object p1

    .line 71
    :cond_3
    new-instance p1, Lorg/json/JSONObject;

    .line 72
    .line 73
    invoke-direct {p1, v0}, Lorg/json/JSONObject;-><init>(Ljava/lang/String;)V

    .line 74
    .line 75
    .line 76
    const-string v0, "error"

    .line 77
    .line 78
    invoke-virtual {p1, v0}, Lorg/json/JSONObject;->optJSONObject(Ljava/lang/String;)Lorg/json/JSONObject;

    .line 79
    .line 80
    .line 81
    move-result-object v0

    .line 82
    if-eqz v0, :cond_4

    .line 83
    .line 84
    const-string v1, "code"

    .line 85
    .line 86
    invoke-virtual {v0, v1}, Lorg/json/JSONObject;->optString(Ljava/lang/String;)Ljava/lang/String;

    .line 87
    .line 88
    .line 89
    move-result-object v1

    .line 90
    if-eqz v1, :cond_4

    .line 91
    .line 92
    invoke-static {v1}, Lrq2;->x(Ljava/lang/CharSequence;)Z

    .line 93
    .line 94
    .line 95
    move-result v2
    :try_end_4
    .catch Ljava/lang/Exception; {:try_start_4 .. :try_end_4} :catch_0

    .line 96
    if-eqz v2, :cond_5

    .line 97
    .line 98
    :cond_4
    move-object v1, p0

    .line 99
    :cond_5
    const-string v2, "message"

    .line 100
    .line 101
    if-eqz v0, :cond_7

    .line 102
    .line 103
    :try_start_5
    invoke-virtual {v0, v2}, Lorg/json/JSONObject;->optString(Ljava/lang/String;)Ljava/lang/String;

    .line 104
    .line 105
    .line 106
    move-result-object v0

    .line 107
    if-eqz v0, :cond_7

    .line 108
    .line 109
    invoke-static {v0}, Lrq2;->x(Ljava/lang/CharSequence;)Z

    .line 110
    .line 111
    .line 112
    move-result v3

    .line 113
    if-eqz v3, :cond_6

    .line 114
    .line 115
    move-object v0, p0

    .line 116
    :cond_6
    if-nez v0, :cond_8

    .line 117
    .line 118
    :cond_7
    invoke-virtual {p1, v2}, Lorg/json/JSONObject;->optString(Ljava/lang/String;)Ljava/lang/String;

    .line 119
    .line 120
    .line 121
    move-result-object v0

    .line 122
    invoke-virtual {v0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 123
    .line 124
    .line 125
    invoke-static {v0}, Lrq2;->x(Ljava/lang/CharSequence;)Z

    .line 126
    .line 127
    .line 128
    move-result p1

    .line 129
    if-eqz p1, :cond_8

    .line 130
    .line 131
    move-object v0, p0

    .line 132
    :cond_8
    new-instance p1, Lcom/dsh/mobile/TaskKeepAliveService$OutboxFailure;

    .line 133
    .line 134
    invoke-direct {p1, v1, v0}, Lcom/dsh/mobile/TaskKeepAliveService$OutboxFailure;-><init>(Ljava/lang/String;Ljava/lang/String;)V
    :try_end_5
    .catch Ljava/lang/Exception; {:try_start_5 .. :try_end_5} :catch_0

    .line 135
    .line 136
    .line 137
    return-object p1

    .line 138
    :catch_0
    new-instance p1, Lcom/dsh/mobile/TaskKeepAliveService$OutboxFailure;

    .line 139
    .line 140
    invoke-direct {p1, p0, p0}, Lcom/dsh/mobile/TaskKeepAliveService$OutboxFailure;-><init>(Ljava/lang/String;Ljava/lang/String;)V

    .line 141
    .line 142
    .line 143
    return-object p1
.end method

.method private final refreshForegroundNotification()V
    .locals 3

    .line 1
    iget-object v0, p0, Lcom/dsh/mobile/TaskKeepAliveService;->handler:Landroid/os/Handler;

    .line 2
    .line 3
    new-instance v1, Lsv2;

    .line 4
    .line 5
    const/16 v2, 0x8

    .line 6
    .line 7
    invoke-direct {v1, p0, v2}, Lsv2;-><init>(Lcom/dsh/mobile/TaskKeepAliveService;B)V

    .line 8
    .line 9
    .line 10
    invoke-virtual {v0, v1}, Landroid/os/Handler;->post(Ljava/lang/Runnable;)Z

    .line 11
    .line 12
    .line 13
    return-void
.end method

.method private static final refreshForegroundNotification$lambda$0(Lcom/dsh/mobile/TaskKeepAliveService;)V
    .locals 7

    .line 1
    const/4 v0, -0x1

    .line 2
    sput v0, Lcom/dsh/mobile/TaskKeepAliveService;->shownRunningCount:I

    .line 3
    .line 4
    sput v0, Lcom/dsh/mobile/TaskKeepAliveService;->shownPendingCount:I

    .line 5
    .line 6
    iget v2, p0, Lcom/dsh/mobile/TaskKeepAliveService;->lastRunningCount:I

    .line 7
    .line 8
    iget v3, p0, Lcom/dsh/mobile/TaskKeepAliveService;->lastPendingCount:I

    .line 9
    .line 10
    const/4 v5, 0x4

    .line 11
    const/4 v6, 0x0

    .line 12
    const/4 v4, 0x0

    .line 13
    move-object v1, p0

    .line 14
    invoke-static/range {v1 .. v6}, Lcom/dsh/mobile/TaskKeepAliveService;->updateForegroundNotification$default(Lcom/dsh/mobile/TaskKeepAliveService;IIZILjava/lang/Object;)V

    .line 15
    .line 16
    .line 17
    iget p0, v1, Lcom/dsh/mobile/TaskKeepAliveService;->lastRunningCount:I

    .line 18
    .line 19
    iget v0, v1, Lcom/dsh/mobile/TaskKeepAliveService;->lastPendingCount:I

    .line 20
    .line 21
    invoke-direct {v1, p0, v0}, Lcom/dsh/mobile/TaskKeepAliveService;->writeWidgetSnapshot(II)V

    .line 22
    .line 23
    .line 24
    return-void
.end method

.method private final registerOutboxNetwork()V
    .locals 2

    .line 1
    const-string v0, "connectivity"

    .line 2
    .line 3
    invoke-virtual {p0, v0}, Landroid/content/Context;->getSystemService(Ljava/lang/String;)Ljava/lang/Object;

    .line 4
    .line 5
    .line 6
    move-result-object v0

    .line 7
    invoke-virtual {v0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 8
    .line 9
    .line 10
    check-cast v0, Landroid/net/ConnectivityManager;

    .line 11
    .line 12
    new-instance v1, Lcom/dsh/mobile/TaskKeepAliveService$registerOutboxNetwork$callback$1;

    .line 13
    .line 14
    invoke-direct {v1, v0, p0}, Lcom/dsh/mobile/TaskKeepAliveService$registerOutboxNetwork$callback$1;-><init>(Landroid/net/ConnectivityManager;Lcom/dsh/mobile/TaskKeepAliveService;)V

    .line 15
    .line 16
    .line 17
    :try_start_0
    invoke-virtual {v0, v1}, Landroid/net/ConnectivityManager;->registerDefaultNetworkCallback(Landroid/net/ConnectivityManager$NetworkCallback;)V

    .line 18
    .line 19
    .line 20
    iput-object v1, p0, Lcom/dsh/mobile/TaskKeepAliveService;->outboxNetworkCallback:Landroid/net/ConnectivityManager$NetworkCallback;
    :try_end_0
    .catchall {:try_start_0 .. :try_end_0} :catchall_0

    .line 21
    .line 22
    :catchall_0
    return-void
.end method

.method private static final registerOutboxNetwork$changed(Landroid/net/ConnectivityManager;Lcom/dsh/mobile/TaskKeepAliveService;)V
    .locals 4

    .line 1
    invoke-virtual {p0}, Landroid/net/ConnectivityManager;->getActiveNetwork()Landroid/net/Network;

    .line 2
    .line 3
    .line 4
    move-result-object v0

    .line 5
    invoke-virtual {p0, v0}, Landroid/net/ConnectivityManager;->getNetworkCapabilities(Landroid/net/Network;)Landroid/net/NetworkCapabilities;

    .line 6
    .line 7
    .line 8
    move-result-object p0

    .line 9
    const/4 v1, 0x1

    .line 10
    if-eqz p0, :cond_0

    .line 11
    .line 12
    invoke-virtual {p0, v1}, Landroid/net/NetworkCapabilities;->hasTransport(I)Z

    .line 13
    .line 14
    .line 15
    move-result v2

    .line 16
    invoke-static {v2}, Ljava/lang/Boolean;->valueOf(Z)Ljava/lang/Boolean;

    .line 17
    .line 18
    .line 19
    move-result-object v2

    .line 20
    const/4 v3, 0x0

    .line 21
    invoke-virtual {p0, v3}, Landroid/net/NetworkCapabilities;->hasTransport(I)Z

    .line 22
    .line 23
    .line 24
    move-result p0

    .line 25
    invoke-static {p0}, Ljava/lang/Boolean;->valueOf(Z)Ljava/lang/Boolean;

    .line 26
    .line 27
    .line 28
    move-result-object p0

    .line 29
    goto :goto_0

    .line 30
    :cond_0
    const/4 v2, 0x0

    .line 31
    move-object p0, v2

    .line 32
    :goto_0
    new-instance v3, Ljava/lang/StringBuilder;

    .line 33
    .line 34
    invoke-direct {v3}, Ljava/lang/StringBuilder;-><init>()V

    .line 35
    .line 36
    .line 37
    invoke-virtual {v3, v0}, Ljava/lang/StringBuilder;->append(Ljava/lang/Object;)Ljava/lang/StringBuilder;

    .line 38
    .line 39
    .line 40
    const-string v0, ":"

    .line 41
    .line 42
    invoke-virtual {v3, v0}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 43
    .line 44
    .line 45
    invoke-virtual {v3, v2}, Ljava/lang/StringBuilder;->append(Ljava/lang/Object;)Ljava/lang/StringBuilder;

    .line 46
    .line 47
    .line 48
    const-string v0, ":"

    .line 49
    .line 50
    invoke-virtual {v3, v0}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 51
    .line 52
    .line 53
    invoke-virtual {v3, p0}, Ljava/lang/StringBuilder;->append(Ljava/lang/Object;)Ljava/lang/StringBuilder;

    .line 54
    .line 55
    .line 56
    invoke-virtual {v3}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    .line 57
    .line 58
    .line 59
    move-result-object p0

    .line 60
    iget-object v0, p1, Lcom/dsh/mobile/TaskKeepAliveService;->outboxRoutes:Ljava/util/HashMap;

    .line 61
    .line 62
    monitor-enter v0

    .line 63
    :try_start_0
    iget-object v2, p1, Lcom/dsh/mobile/TaskKeepAliveService;->outboxNetwork:Ljava/lang/String;

    .line 64
    .line 65
    invoke-virtual {p0, v2}, Ljava/lang/Object;->equals(Ljava/lang/Object;)Z

    .line 66
    .line 67
    .line 68
    move-result v2
    :try_end_0
    .catchall {:try_start_0 .. :try_end_0} :catchall_0

    .line 69
    if-eqz v2, :cond_1

    .line 70
    .line 71
    monitor-exit v0

    .line 72
    return-void

    .line 73
    :cond_1
    :try_start_1
    iput-object p0, p1, Lcom/dsh/mobile/TaskKeepAliveService;->outboxNetwork:Ljava/lang/String;

    .line 74
    .line 75
    iget-object p0, p1, Lcom/dsh/mobile/TaskKeepAliveService;->outboxRoutes:Ljava/util/HashMap;

    .line 76
    .line 77
    invoke-virtual {p0}, Ljava/util/HashMap;->clear()V

    .line 78
    .line 79
    .line 80
    iget-object p0, p1, Lcom/dsh/mobile/TaskKeepAliveService;->outboxPreferred:Ljava/util/HashMap;

    .line 81
    .line 82
    invoke-virtual {p0}, Ljava/util/HashMap;->clear()V
    :try_end_1
    .catchall {:try_start_1 .. :try_end_1} :catchall_0

    .line 83
    .line 84
    .line 85
    monitor-exit v0

    .line 86
    iget-object p0, p1, Lcom/dsh/mobile/TaskKeepAliveService;->handler:Landroid/os/Handler;

    .line 87
    .line 88
    new-instance v0, Lsv2;

    .line 89
    .line 90
    invoke-direct {v0, p1, v1}, Lsv2;-><init>(Lcom/dsh/mobile/TaskKeepAliveService;B)V

    .line 91
    .line 92
    .line 93
    invoke-virtual {p0, v0}, Landroid/os/Handler;->post(Ljava/lang/Runnable;)Z

    .line 94
    .line 95
    .line 96
    return-void

    .line 97
    :catchall_0
    move-exception p0

    .line 98
    monitor-exit v0

    .line 99
    throw p0
.end method

.method private static final registerOutboxNetwork$changed$lambda$1(Lcom/dsh/mobile/TaskKeepAliveService;)V
    .locals 1

    .line 1
    iget-boolean v0, p0, Lcom/dsh/mobile/TaskKeepAliveService;->polling:Z

    .line 2
    .line 3
    if-eqz v0, :cond_0

    .line 4
    .line 5
    invoke-direct {p0}, Lcom/dsh/mobile/TaskKeepAliveService;->pumpOutbox()V

    .line 6
    .line 7
    .line 8
    :cond_0
    return-void
.end method

.method private final registerScreenReceiver()V
    .locals 4

    .line 1
    iget-object v0, p0, Lcom/dsh/mobile/TaskKeepAliveService;->screenReceiver:Landroid/content/BroadcastReceiver;

    .line 2
    .line 3
    if-eqz v0, :cond_0

    .line 4
    .line 5
    return-void

    .line 6
    :cond_0
    new-instance v0, Lcom/dsh/mobile/TaskKeepAliveService$registerScreenReceiver$receiver$1;

    .line 7
    .line 8
    invoke-direct {v0, p0}, Lcom/dsh/mobile/TaskKeepAliveService$registerScreenReceiver$receiver$1;-><init>(Lcom/dsh/mobile/TaskKeepAliveService;)V

    .line 9
    .line 10
    .line 11
    :try_start_0
    new-instance v1, Landroid/content/IntentFilter;

    .line 12
    .line 13
    invoke-direct {v1}, Landroid/content/IntentFilter;-><init>()V

    .line 14
    .line 15
    .line 16
    const-string v2, "android.intent.action.SCREEN_OFF"

    .line 17
    .line 18
    invoke-virtual {v1, v2}, Landroid/content/IntentFilter;->addAction(Ljava/lang/String;)V

    .line 19
    .line 20
    .line 21
    const-string v2, "android.intent.action.USER_PRESENT"

    .line 22
    .line 23
    invoke-virtual {v1, v2}, Landroid/content/IntentFilter;->addAction(Ljava/lang/String;)V

    .line 24
    .line 25
    .line 26
    sget v2, Landroid/os/Build$VERSION;->SDK_INT:I

    .line 27
    .line 28
    const/16 v3, 0x21

    .line 29
    .line 30
    if-lt v2, v3, :cond_1

    .line 31
    .line 32
    invoke-static {p0, v0, v1}, Lta2;->p(Lcom/dsh/mobile/TaskKeepAliveService;Lcom/dsh/mobile/TaskKeepAliveService$registerScreenReceiver$receiver$1;Landroid/content/IntentFilter;)V

    .line 33
    .line 34
    .line 35
    goto :goto_0

    .line 36
    :cond_1
    invoke-virtual {p0, v0, v1}, Landroid/content/Context;->registerReceiver(Landroid/content/BroadcastReceiver;Landroid/content/IntentFilter;)Landroid/content/Intent;

    .line 37
    .line 38
    .line 39
    :goto_0
    iput-object v0, p0, Lcom/dsh/mobile/TaskKeepAliveService;->screenReceiver:Landroid/content/BroadcastReceiver;
    :try_end_0
    .catchall {:try_start_0 .. :try_end_0} :catchall_0

    .line 40
    .line 41
    return-void

    .line 42
    :catchall_0
    move-exception p0

    .line 43
    invoke-virtual {p0}, Ljava/lang/Throwable;->getMessage()Ljava/lang/String;

    .line 44
    .line 45
    .line 46
    move-result-object p0

    .line 47
    const-string v0, "screen receiver failed: "

    .line 48
    .line 49
    const-string v1, "DSH-TaskMonitor"

    .line 50
    .line 51
    invoke-static {v0, p0, v1}, Lc70;->u(Ljava/lang/String;Ljava/lang/String;Ljava/lang/String;)V

    .line 52
    .line 53
    .line 54
    return-void
.end method

.method private final replaceOutboxInConfig(Ljava/lang/String;Ljava/util/List;)Ljava/lang/String;
    .locals 4
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "(",
            "Ljava/lang/String;",
            "Ljava/util/List<",
            "Lcom/dsh/mobile/TaskKeepAliveService$OutboxEntry;",
            ">;)",
            "Ljava/lang/String;"
        }
    .end annotation

    .line 1
    :try_start_0
    new-instance v0, Lorg/json/JSONObject;

    .line 2
    .line 3
    invoke-direct {v0, p1}, Lorg/json/JSONObject;-><init>(Ljava/lang/String;)V

    .line 4
    .line 5
    .line 6
    const-string v1, "outbox"

    .line 7
    .line 8
    new-instance v2, Lorg/json/JSONObject;

    .line 9
    .line 10
    invoke-direct {v2}, Lorg/json/JSONObject;-><init>()V

    .line 11
    .line 12
    .line 13
    const-string v3, "entries"

    .line 14
    .line 15
    invoke-direct {p0, p2}, Lcom/dsh/mobile/TaskKeepAliveService;->outboxEntriesJson(Ljava/util/List;)Lorg/json/JSONArray;

    .line 16
    .line 17
    .line 18
    move-result-object p0

    .line 19
    invoke-virtual {v2, v3, p0}, Lorg/json/JSONObject;->put(Ljava/lang/String;Ljava/lang/Object;)Lorg/json/JSONObject;

    .line 20
    .line 21
    .line 22
    move-result-object p0

    .line 23
    invoke-virtual {v0, v1, p0}, Lorg/json/JSONObject;->put(Ljava/lang/String;Ljava/lang/Object;)Lorg/json/JSONObject;

    .line 24
    .line 25
    .line 26
    invoke-virtual {v0}, Lorg/json/JSONObject;->toString()Ljava/lang/String;

    .line 27
    .line 28
    .line 29
    move-result-object p0

    .line 30
    invoke-virtual {p0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;
    :try_end_0
    .catch Ljava/lang/Exception; {:try_start_0 .. :try_end_0} :catch_0

    .line 31
    .line 32
    .line 33
    return-object p0

    .line 34
    :catch_0
    return-object p1
.end method

.method private final repostForegroundNotification()V
    .locals 3

    .line 1
    iget-object v0, p0, Lcom/dsh/mobile/TaskKeepAliveService;->handler:Landroid/os/Handler;

    .line 2
    .line 3
    new-instance v1, Lsv2;

    .line 4
    .line 5
    const/4 v2, 0x0

    .line 6
    invoke-direct {v1, p0, v2}, Lsv2;-><init>(Lcom/dsh/mobile/TaskKeepAliveService;B)V

    .line 7
    .line 8
    .line 9
    invoke-virtual {v0, v1}, Landroid/os/Handler;->post(Ljava/lang/Runnable;)Z

    .line 10
    .line 11
    .line 12
    return-void
.end method

.method private static final repostForegroundNotification$lambda$0(Lcom/dsh/mobile/TaskKeepAliveService;)V
    .locals 10

    .line 1
    iget-boolean v0, p0, Lcom/dsh/mobile/TaskKeepAliveService;->polling:Z

    .line 2
    .line 3
    if-nez v0, :cond_0

    .line 4
    .line 5
    return-void

    .line 6
    :cond_0
    const/4 v0, -0x1

    .line 7
    sput v0, Lcom/dsh/mobile/TaskKeepAliveService;->shownRunningCount:I

    .line 8
    .line 9
    sput v0, Lcom/dsh/mobile/TaskKeepAliveService;->shownPendingCount:I

    .line 10
    .line 11
    iget-object v0, p0, Lcom/dsh/mobile/TaskKeepAliveService;->states:Ljava/util/Map;

    .line 12
    .line 13
    invoke-interface {v0}, Ljava/util/Map;->values()Ljava/util/Collection;

    .line 14
    .line 15
    .line 16
    move-result-object v0

    .line 17
    const/4 v1, 0x0

    .line 18
    const/4 v2, 0x0

    .line 19
    if-eqz v0, :cond_1

    .line 20
    .line 21
    invoke-interface {v0}, Ljava/util/Collection;->isEmpty()Z

    .line 22
    .line 23
    .line 24
    move-result v3

    .line 25
    if-eqz v3, :cond_1

    .line 26
    .line 27
    move v5, v2

    .line 28
    goto :goto_0

    .line 29
    :cond_1
    invoke-interface {v0}, Ljava/lang/Iterable;->iterator()Ljava/util/Iterator;

    .line 30
    .line 31
    .line 32
    move-result-object v0

    .line 33
    move v3, v2

    .line 34
    :cond_2
    invoke-interface {v0}, Ljava/util/Iterator;->hasNext()Z

    .line 35
    .line 36
    .line 37
    move-result v4

    .line 38
    if-eqz v4, :cond_3

    .line 39
    .line 40
    invoke-interface {v0}, Ljava/util/Iterator;->next()Ljava/lang/Object;

    .line 41
    .line 42
    .line 43
    move-result-object v4

    .line 44
    check-cast v4, Lcom/dsh/mobile/TaskKeepAliveService$SessionState;

    .line 45
    .line 46
    invoke-virtual {v4}, Lcom/dsh/mobile/TaskKeepAliveService$SessionState;->getRunning()Z

    .line 47
    .line 48
    .line 49
    move-result v5

    .line 50
    if-eqz v5, :cond_2

    .line 51
    .line 52
    invoke-virtual {v4}, Lcom/dsh/mobile/TaskKeepAliveService$SessionState;->getPending()Ljava/lang/String;

    .line 53
    .line 54
    .line 55
    move-result-object v4

    .line 56
    if-nez v4, :cond_2

    .line 57
    .line 58
    add-int/lit8 v3, v3, 0x1

    .line 59
    .line 60
    if-gez v3, :cond_2

    .line 61
    .line 62
    invoke-static {}, Lq20;->k()V

    .line 63
    .line 64
    .line 65
    throw v1

    .line 66
    :cond_3
    move v5, v3

    .line 67
    :goto_0
    iget-object v0, p0, Lcom/dsh/mobile/TaskKeepAliveService;->states:Ljava/util/Map;

    .line 68
    .line 69
    invoke-interface {v0}, Ljava/util/Map;->values()Ljava/util/Collection;

    .line 70
    .line 71
    .line 72
    move-result-object v0

    .line 73
    if-eqz v0, :cond_4

    .line 74
    .line 75
    invoke-interface {v0}, Ljava/util/Collection;->isEmpty()Z

    .line 76
    .line 77
    .line 78
    move-result v3

    .line 79
    if-nez v3, :cond_6

    .line 80
    .line 81
    :cond_4
    invoke-interface {v0}, Ljava/lang/Iterable;->iterator()Ljava/util/Iterator;

    .line 82
    .line 83
    .line 84
    move-result-object v0

    .line 85
    :cond_5
    invoke-interface {v0}, Ljava/util/Iterator;->hasNext()Z

    .line 86
    .line 87
    .line 88
    move-result v3

    .line 89
    if-eqz v3, :cond_6

    .line 90
    .line 91
    invoke-interface {v0}, Ljava/util/Iterator;->next()Ljava/lang/Object;

    .line 92
    .line 93
    .line 94
    move-result-object v3

    .line 95
    check-cast v3, Lcom/dsh/mobile/TaskKeepAliveService$SessionState;

    .line 96
    .line 97
    invoke-virtual {v3}, Lcom/dsh/mobile/TaskKeepAliveService$SessionState;->getPending()Ljava/lang/String;

    .line 98
    .line 99
    .line 100
    move-result-object v3

    .line 101
    if-eqz v3, :cond_5

    .line 102
    .line 103
    add-int/lit8 v2, v2, 0x1

    .line 104
    .line 105
    if-gez v2, :cond_5

    .line 106
    .line 107
    invoke-static {}, Lq20;->k()V

    .line 108
    .line 109
    .line 110
    throw v1

    .line 111
    :cond_6
    move v6, v2

    .line 112
    const/4 v8, 0x4

    .line 113
    const/4 v9, 0x0

    .line 114
    const/4 v7, 0x0

    .line 115
    move-object v4, p0

    .line 116
    invoke-static/range {v4 .. v9}, Lcom/dsh/mobile/TaskKeepAliveService;->updateForegroundNotification$default(Lcom/dsh/mobile/TaskKeepAliveService;IIZILjava/lang/Object;)V

    .line 117
    .line 118
    .line 119
    sget-object p0, Lcom/dsh/mobile/TaskKeepAliveService;->Companion:Lcom/dsh/mobile/TaskKeepAliveService$Companion;

    .line 120
    .line 121
    invoke-static {p0, v4}, Lcom/dsh/mobile/TaskKeepAliveService$Companion;->access$flushStaleChannels(Lcom/dsh/mobile/TaskKeepAliveService$Companion;Landroid/content/Context;)V

    .line 122
    .line 123
    .line 124
    return-void
.end method

.method private final restorePersistedConfigs(Lkotlin/jvm/functions/Function1;)V
    .locals 4
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "(",
            "Lkotlin/jvm/functions/Function1;",
            ")V"
        }
    .end annotation

    .line 1
    sget-object v0, Lcom/dsh/mobile/KeepAliveConfigStore;->INSTANCE:Lcom/dsh/mobile/KeepAliveConfigStore;

    .line 2
    .line 3
    invoke-virtual {v0, p0}, Lcom/dsh/mobile/KeepAliveConfigStore;->quotaWindowPassed(Landroid/content/Context;)Z

    .line 4
    .line 5
    .line 6
    move-result v1

    .line 7
    if-nez v1, :cond_0

    .line 8
    .line 9
    sget-object p0, Ljava/lang/Boolean;->FALSE:Ljava/lang/Boolean;

    .line 10
    .line 11
    invoke-interface {p1, p0}, Lkotlin/jvm/functions/Function1;->invoke(Ljava/lang/Object;)Ljava/lang/Object;

    .line 12
    .line 13
    .line 14
    return-void

    .line 15
    :cond_0
    iget-wide v1, p0, Lcom/dsh/mobile/TaskKeepAliveService;->configSubmitSeq:J

    .line 16
    .line 17
    new-instance v3, Ltv2;

    .line 18
    .line 19
    invoke-direct {v3, v1, v2, p0, p1}, Ltv2;-><init>(JLcom/dsh/mobile/TaskKeepAliveService;Lkotlin/jvm/functions/Function1;)V

    .line 20
    .line 21
    .line 22
    invoke-virtual {v0, p0, v3}, Lcom/dsh/mobile/KeepAliveConfigStore;->loadAsync(Landroid/content/Context;Lkotlin/jvm/functions/Function1;)V

    .line 23
    .line 24
    .line 25
    return-void
.end method

.method private static final restorePersistedConfigs$lambda$0(JLcom/dsh/mobile/TaskKeepAliveService;Lkotlin/jvm/functions/Function1;Ljava/lang/String;)Ln13;
    .locals 2

    .line 1
    iget-wide v0, p2, Lcom/dsh/mobile/TaskKeepAliveService;->configSubmitSeq:J

    .line 2
    .line 3
    cmp-long p0, p0, v0

    .line 4
    .line 5
    sget-object p1, Ln13;->a:Ln13;

    .line 6
    .line 7
    if-eqz p0, :cond_0

    .line 8
    .line 9
    sget-object p0, Ljava/lang/Boolean;->TRUE:Ljava/lang/Boolean;

    .line 10
    .line 11
    invoke-interface {p3, p0}, Lkotlin/jvm/functions/Function1;->invoke(Ljava/lang/Object;)Ljava/lang/Object;

    .line 12
    .line 13
    .line 14
    return-object p1

    .line 15
    :cond_0
    if-eqz p4, :cond_1

    .line 16
    .line 17
    invoke-static {p4}, Lrq2;->x(Ljava/lang/CharSequence;)Z

    .line 18
    .line 19
    .line 20
    move-result p0

    .line 21
    if-nez p0, :cond_1

    .line 22
    .line 23
    const-string p0, "\u4ece\u843d\u76d8\u914d\u7f6e\u6062\u590d\u76d1\u63a7"

    .line 24
    .line 25
    invoke-static {p0}, Lcom/dsh/mobile/TaskKeepAliveServiceKt;->access$notifyDebugNote(Ljava/lang/String;)V

    .line 26
    .line 27
    .line 28
    invoke-direct {p2, p4, p3}, Lcom/dsh/mobile/TaskKeepAliveService;->setConfig(Ljava/lang/String;Lkotlin/jvm/functions/Function1;)V

    .line 29
    .line 30
    .line 31
    return-object p1

    .line 32
    :cond_1
    sget-object p0, Ljava/lang/Boolean;->FALSE:Ljava/lang/Boolean;

    .line 33
    .line 34
    invoke-interface {p3, p0}, Lkotlin/jvm/functions/Function1;->invoke(Ljava/lang/Object;)Ljava/lang/Object;

    .line 35
    .line 36
    .line 37
    return-object p1
.end method

.method private final retryOutboxEntry(Ljava/lang/String;)V
    .locals 3

    .line 1
    iget-object v0, p0, Lcom/dsh/mobile/TaskKeepAliveService;->handler:Landroid/os/Handler;

    .line 2
    .line 3
    new-instance v1, Lxv2;

    .line 4
    .line 5
    const/4 v2, 0x0

    .line 6
    invoke-direct {v1, p0, p1, v2}, Lxv2;-><init>(Lcom/dsh/mobile/TaskKeepAliveService;Ljava/lang/String;B)V

    .line 7
    .line 8
    .line 9
    invoke-virtual {v0, v1}, Landroid/os/Handler;->post(Ljava/lang/Runnable;)Z

    .line 10
    .line 11
    .line 12
    return-void
.end method

.method private static final retryOutboxEntry$lambda$0(Lcom/dsh/mobile/TaskKeepAliveService;Ljava/lang/String;)V
    .locals 28

    .line 1
    move-object/from16 v0, p0

    .line 2
    .line 3
    move-object/from16 v1, p1

    .line 4
    .line 5
    invoke-static {}, Ljava/lang/System;->currentTimeMillis()J

    .line 6
    .line 7
    .line 8
    move-result-wide v17

    .line 9
    iget-object v2, v0, Lcom/dsh/mobile/TaskKeepAliveService;->outboxEntries:Ljava/util/List;

    .line 10
    .line 11
    new-instance v3, Ljava/util/ArrayList;

    .line 12
    .line 13
    const/16 v4, 0xa

    .line 14
    .line 15
    invoke-static {v2, v4}, Lr20;->m(Ljava/lang/Iterable;I)I

    .line 16
    .line 17
    .line 18
    move-result v4

    .line 19
    invoke-direct {v3, v4}, Ljava/util/ArrayList;-><init>(I)V

    .line 20
    .line 21
    .line 22
    invoke-interface {v2}, Ljava/lang/Iterable;->iterator()Ljava/util/Iterator;

    .line 23
    .line 24
    .line 25
    move-result-object v26

    .line 26
    :goto_0
    invoke-interface/range {v26 .. v26}, Ljava/util/Iterator;->hasNext()Z

    .line 27
    .line 28
    .line 29
    move-result v2

    .line 30
    if-eqz v2, :cond_1

    .line 31
    .line 32
    invoke-interface/range {v26 .. v26}, Ljava/util/Iterator;->next()Ljava/lang/Object;

    .line 33
    .line 34
    .line 35
    move-result-object v2

    .line 36
    check-cast v2, Lcom/dsh/mobile/TaskKeepAliveService$OutboxEntry;

    .line 37
    .line 38
    invoke-virtual {v2}, Lcom/dsh/mobile/TaskKeepAliveService$OutboxEntry;->getId()Ljava/lang/String;

    .line 39
    .line 40
    .line 41
    move-result-object v4

    .line 42
    invoke-static {v4, v1}, Lag1;->b(Ljava/lang/Object;Ljava/lang/Object;)Z

    .line 43
    .line 44
    .line 45
    move-result v4

    .line 46
    if-nez v4, :cond_0

    .line 47
    .line 48
    move-object v1, v3

    .line 49
    goto :goto_1

    .line 50
    :cond_0
    const v24, 0x39fff

    .line 51
    .line 52
    .line 53
    const/16 v25, 0x0

    .line 54
    .line 55
    move-object v4, v3

    .line 56
    const/4 v3, 0x0

    .line 57
    move-object v5, v4

    .line 58
    const/4 v4, 0x0

    .line 59
    move-object v6, v5

    .line 60
    const/4 v5, 0x0

    .line 61
    move-object v7, v6

    .line 62
    const/4 v6, 0x0

    .line 63
    move-object v8, v7

    .line 64
    const/4 v7, 0x0

    .line 65
    move-object v9, v8

    .line 66
    const/4 v8, 0x0

    .line 67
    move-object v10, v9

    .line 68
    const/4 v9, 0x0

    .line 69
    move-object v11, v10

    .line 70
    const/4 v10, 0x0

    .line 71
    move-object v12, v11

    .line 72
    const/4 v11, 0x0

    .line 73
    move-object v13, v12

    .line 74
    const/4 v12, 0x0

    .line 75
    move-object v14, v13

    .line 76
    const/4 v13, 0x0

    .line 77
    move-object/from16 v16, v14

    .line 78
    .line 79
    const-wide/16 v14, 0x0

    .line 80
    .line 81
    move-object/from16 v19, v16

    .line 82
    .line 83
    const/16 v16, 0x0

    .line 84
    .line 85
    move-object/from16 v20, v19

    .line 86
    .line 87
    const-string v19, "waiting"

    .line 88
    .line 89
    move-object/from16 v21, v20

    .line 90
    .line 91
    const/16 v20, 0x0

    .line 92
    .line 93
    move-object/from16 v22, v21

    .line 94
    .line 95
    const/16 v21, 0x0

    .line 96
    .line 97
    move-object/from16 v27, v22

    .line 98
    .line 99
    const-wide/16 v22, 0x0

    .line 100
    .line 101
    move-object/from16 v1, v27

    .line 102
    .line 103
    invoke-static/range {v2 .. v25}, Lcom/dsh/mobile/TaskKeepAliveService$OutboxEntry;->copy$default(Lcom/dsh/mobile/TaskKeepAliveService$OutboxEntry;Ljava/lang/String;Ljava/lang/String;Ljava/lang/String;Ljava/lang/String;Ljava/lang/String;Ljava/lang/String;Ljava/lang/Long;Ljava/lang/Long;Ljava/lang/String;Ljava/lang/String;Ljava/lang/String;JIJLjava/lang/String;Ljava/lang/String;Ljava/util/List;JILjava/lang/Object;)Lcom/dsh/mobile/TaskKeepAliveService$OutboxEntry;

    .line 104
    .line 105
    .line 106
    move-result-object v2

    .line 107
    :goto_1
    invoke-interface {v1, v2}, Ljava/util/Collection;->add(Ljava/lang/Object;)Z

    .line 108
    .line 109
    .line 110
    move-object v3, v1

    .line 111
    move-object/from16 v1, p1

    .line 112
    .line 113
    goto :goto_0

    .line 114
    :cond_1
    move-object v1, v3

    .line 115
    iget-object v2, v0, Lcom/dsh/mobile/TaskKeepAliveService;->outboxEntries:Ljava/util/List;

    .line 116
    .line 117
    invoke-virtual {v1, v2}, Ljava/lang/Object;->equals(Ljava/lang/Object;)Z

    .line 118
    .line 119
    .line 120
    move-result v2

    .line 121
    if-eqz v2, :cond_2

    .line 122
    .line 123
    const-string v1, "waiting"

    .line 124
    .line 125
    const-string v2, "\u539f\u751f\u961f\u5217\u91cc\u6ca1\u6709\u8fd9\u4e00\u6761"

    .line 126
    .line 127
    move-object/from16 v3, p1

    .line 128
    .line 129
    invoke-direct {v0, v3, v1, v2}, Lcom/dsh/mobile/TaskKeepAliveService;->emitOutboxSignal(Ljava/lang/String;Ljava/lang/String;Ljava/lang/String;)V

    .line 130
    .line 131
    .line 132
    return-void

    .line 133
    :cond_2
    invoke-direct {v0, v1}, Lcom/dsh/mobile/TaskKeepAliveService;->commitOutbox(Ljava/util/List;)V

    .line 134
    .line 135
    .line 136
    invoke-direct {v0}, Lcom/dsh/mobile/TaskKeepAliveService;->pumpOutbox()V

    .line 137
    .line 138
    .line 139
    return-void
.end method

.method public static synthetic s(Lpc2;Lcom/dsh/mobile/TaskKeepAliveService;Lcom/dsh/mobile/TaskKeepAliveService$OutboxEntry;Ljava/net/HttpURLConnection;)Ln13;
    .locals 0

    .line 1
    invoke-static {p0, p1, p2, p3}, Lcom/dsh/mobile/TaskKeepAliveService;->sendOutboxEntry$lambda$1(Lpc2;Lcom/dsh/mobile/TaskKeepAliveService;Lcom/dsh/mobile/TaskKeepAliveService$OutboxEntry;Ljava/net/HttpURLConnection;)Ln13;

    .line 2
    .line 3
    .line 4
    move-result-object p0

    .line 5
    return-object p0
.end method

.method private final scheduleFinishedRelease(J)V
    .locals 3

    .line 1
    iget-object v0, p0, Lcom/dsh/mobile/TaskKeepAliveService;->handler:Landroid/os/Handler;

    .line 2
    .line 3
    new-instance v1, Lrv2;

    .line 4
    .line 5
    const/4 v2, 0x1

    .line 6
    invoke-direct {v1, p0, p1, p2, v2}, Lrv2;-><init>(Lcom/dsh/mobile/TaskKeepAliveService;JB)V

    .line 7
    .line 8
    .line 9
    iget-boolean p0, p0, Lcom/dsh/mobile/TaskKeepAliveService;->liveFinishedFailed:Z
    invoke-static {p0}, Lcom/dsh/mobile/QuestionIsland;->finishedWindow(Z)J
    move-result-wide p0

    .line 10
    .line 11
    .line 12
    invoke-virtual {v0, v1, p0, p1}, Landroid/os/Handler;->postDelayed(Ljava/lang/Runnable;J)Z

    .line 13
    .line 14
    .line 15
    return-void
.end method

.method private static final scheduleFinishedRelease$lambda$0(Lcom/dsh/mobile/TaskKeepAliveService;J)V
    .locals 2

    .line 1
    iget-boolean v0, p0, Lcom/dsh/mobile/TaskKeepAliveService;->polling:Z

    .line 2
    .line 3
    if-eqz v0, :cond_0

    .line 4
    .line 5
    iget-wide v0, p0, Lcom/dsh/mobile/TaskKeepAliveService;->liveFinishedAt:J

    .line 6
    .line 7
    cmp-long p1, v0, p1

    .line 8
    .line 9
    if-nez p1, :cond_0

    .line 10
    .line 11
    const-wide/16 p1, 0x0

    .line 12
    .line 13
    iput-wide p1, p0, Lcom/dsh/mobile/TaskKeepAliveService;->liveFinishedAt:J

    .line 14
    .line 15
    iget p1, p0, Lcom/dsh/mobile/TaskKeepAliveService;->lastRunningCount:I

    .line 16
    .line 17
    iget p2, p0, Lcom/dsh/mobile/TaskKeepAliveService;->lastPendingCount:I

    .line 18
    .line 19
    const/4 v0, 0x1

    .line 20
    invoke-direct {p0, p1, p2, v0}, Lcom/dsh/mobile/TaskKeepAliveService;->updateForegroundNotification(IIZ)V

    .line 21
    .line 22
    .line 23
    :cond_0
    return-void
.end method

.method private final scheduleOutboxWake()V
    .locals 13

    .line 1
    iget-object v0, p0, Lcom/dsh/mobile/TaskKeepAliveService;->scheduledOutbox:Ljava/lang/Runnable;

    .line 2
    .line 3
    if-eqz v0, :cond_0

    .line 4
    .line 5
    iget-object v1, p0, Lcom/dsh/mobile/TaskKeepAliveService;->handler:Landroid/os/Handler;

    .line 6
    .line 7
    invoke-virtual {v1, v0}, Landroid/os/Handler;->removeCallbacks(Ljava/lang/Runnable;)V

    .line 8
    .line 9
    .line 10
    :cond_0
    const/4 v0, 0x0

    .line 11
    iput-object v0, p0, Lcom/dsh/mobile/TaskKeepAliveService;->scheduledOutbox:Ljava/lang/Runnable;

    .line 12
    .line 13
    iget-boolean v1, p0, Lcom/dsh/mobile/TaskKeepAliveService;->polling:Z

    .line 14
    .line 15
    if-eqz v1, :cond_7

    .line 16
    .line 17
    iget-object v1, p0, Lcom/dsh/mobile/TaskKeepAliveService;->outboxEntries:Ljava/util/List;

    .line 18
    .line 19
    invoke-interface {v1}, Ljava/util/List;->isEmpty()Z

    .line 20
    .line 21
    .line 22
    move-result v2

    .line 23
    if-nez v2, :cond_7

    .line 24
    .line 25
    invoke-static {}, Ljava/lang/System;->currentTimeMillis()J

    .line 26
    .line 27
    .line 28
    move-result-wide v2

    .line 29
    new-instance v4, Ljava/util/ArrayList;

    .line 30
    .line 31
    invoke-direct {v4}, Ljava/util/ArrayList;-><init>()V

    .line 32
    .line 33
    .line 34
    invoke-interface {v1}, Ljava/lang/Iterable;->iterator()Ljava/util/Iterator;

    .line 35
    .line 36
    .line 37
    move-result-object v1

    .line 38
    :cond_1
    :goto_0
    invoke-interface {v1}, Ljava/util/Iterator;->hasNext()Z

    .line 39
    .line 40
    .line 41
    move-result v5

    .line 42
    if-eqz v5, :cond_2

    .line 43
    .line 44
    invoke-interface {v1}, Ljava/util/Iterator;->next()Ljava/lang/Object;

    .line 45
    .line 46
    .line 47
    move-result-object v5

    .line 48
    move-object v6, v5

    .line 49
    check-cast v6, Lcom/dsh/mobile/TaskKeepAliveService$OutboxEntry;

    .line 50
    .line 51
    invoke-virtual {v6}, Lcom/dsh/mobile/TaskKeepAliveService$OutboxEntry;->getState()Ljava/lang/String;

    .line 52
    .line 53
    .line 54
    move-result-object v6

    .line 55
    const-string v7, "waiting"

    .line 56
    .line 57
    invoke-static {v6, v7}, Lag1;->b(Ljava/lang/Object;Ljava/lang/Object;)Z

    .line 58
    .line 59
    .line 60
    move-result v6

    .line 61
    if-eqz v6, :cond_1

    .line 62
    .line 63
    invoke-virtual {v4, v5}, Ljava/util/ArrayList;->add(Ljava/lang/Object;)Z

    .line 64
    .line 65
    .line 66
    goto :goto_0

    .line 67
    :cond_2
    invoke-virtual {v4}, Ljava/util/ArrayList;->iterator()Ljava/util/Iterator;

    .line 68
    .line 69
    .line 70
    move-result-object v1

    .line 71
    invoke-interface {v1}, Ljava/util/Iterator;->hasNext()Z

    .line 72
    .line 73
    .line 74
    move-result v4

    .line 75
    if-eqz v4, :cond_6

    .line 76
    .line 77
    invoke-interface {v1}, Ljava/util/Iterator;->next()Ljava/lang/Object;

    .line 78
    .line 79
    .line 80
    move-result-object v0

    .line 81
    check-cast v0, Lcom/dsh/mobile/TaskKeepAliveService$OutboxEntry;

    .line 82
    .line 83
    invoke-virtual {v0}, Lcom/dsh/mobile/TaskKeepAliveService$OutboxEntry;->getNextAt()J

    .line 84
    .line 85
    .line 86
    move-result-wide v4

    .line 87
    invoke-virtual {v0}, Lcom/dsh/mobile/TaskKeepAliveService$OutboxEntry;->getInflightSince()J

    .line 88
    .line 89
    .line 90
    move-result-wide v6

    .line 91
    invoke-direct {p0, v6, v7, v2, v3}, Lcom/dsh/mobile/TaskKeepAliveService;->outboxInflightFresh(JJ)Z

    .line 92
    .line 93
    .line 94
    move-result v6

    .line 95
    const-wide/16 v7, 0x0

    .line 96
    .line 97
    const-wide/16 v9, 0x3a98

    .line 98
    .line 99
    if-eqz v6, :cond_3

    .line 100
    .line 101
    invoke-virtual {v0}, Lcom/dsh/mobile/TaskKeepAliveService$OutboxEntry;->getInflightSince()J

    .line 102
    .line 103
    .line 104
    move-result-wide v11

    .line 105
    add-long/2addr v11, v9

    .line 106
    goto :goto_1

    .line 107
    :cond_3
    move-wide v11, v7

    .line 108
    :goto_1
    invoke-static {v4, v5, v11, v12}, Ljava/lang/Math;->max(JJ)J

    .line 109
    .line 110
    .line 111
    move-result-wide v4

    .line 112
    invoke-static {v4, v5}, Ljava/lang/Long;->valueOf(J)Ljava/lang/Long;

    .line 113
    .line 114
    .line 115
    move-result-object v0

    .line 116
    :cond_4
    :goto_2
    invoke-interface {v1}, Ljava/util/Iterator;->hasNext()Z

    .line 117
    .line 118
    .line 119
    move-result v4

    .line 120
    if-eqz v4, :cond_6

    .line 121
    .line 122
    invoke-interface {v1}, Ljava/util/Iterator;->next()Ljava/lang/Object;

    .line 123
    .line 124
    .line 125
    move-result-object v4

    .line 126
    check-cast v4, Lcom/dsh/mobile/TaskKeepAliveService$OutboxEntry;

    .line 127
    .line 128
    invoke-virtual {v4}, Lcom/dsh/mobile/TaskKeepAliveService$OutboxEntry;->getNextAt()J

    .line 129
    .line 130
    .line 131
    move-result-wide v5

    .line 132
    invoke-virtual {v4}, Lcom/dsh/mobile/TaskKeepAliveService$OutboxEntry;->getInflightSince()J

    .line 133
    .line 134
    .line 135
    move-result-wide v11

    .line 136
    invoke-direct {p0, v11, v12, v2, v3}, Lcom/dsh/mobile/TaskKeepAliveService;->outboxInflightFresh(JJ)Z

    .line 137
    .line 138
    .line 139
    move-result v11

    .line 140
    if-eqz v11, :cond_5

    .line 141
    .line 142
    invoke-virtual {v4}, Lcom/dsh/mobile/TaskKeepAliveService$OutboxEntry;->getInflightSince()J

    .line 143
    .line 144
    .line 145
    move-result-wide v11

    .line 146
    add-long/2addr v11, v9

    .line 147
    goto :goto_3

    .line 148
    :cond_5
    move-wide v11, v7

    .line 149
    :goto_3
    invoke-static {v5, v6, v11, v12}, Ljava/lang/Math;->max(JJ)J

    .line 150
    .line 151
    .line 152
    move-result-wide v4

    .line 153
    invoke-static {v4, v5}, Ljava/lang/Long;->valueOf(J)Ljava/lang/Long;

    .line 154
    .line 155
    .line 156
    move-result-object v4

    .line 157
    invoke-virtual {v0, v4}, Ljava/lang/Long;->compareTo(Ljava/lang/Object;)I

    .line 158
    .line 159
    .line 160
    move-result v5

    .line 161
    if-lez v5, :cond_4

    .line 162
    .line 163
    move-object v0, v4

    .line 164
    goto :goto_2

    .line 165
    :cond_6
    if-eqz v0, :cond_7

    .line 166
    .line 167
    invoke-virtual {v0}, Ljava/lang/Long;->longValue()J

    .line 168
    .line 169
    .line 170
    move-result-wide v0

    .line 171
    new-instance v4, Lsv2;

    .line 172
    .line 173
    const/4 v5, 0x3

    .line 174
    invoke-direct {v4, p0, v5}, Lsv2;-><init>(Lcom/dsh/mobile/TaskKeepAliveService;B)V

    .line 175
    .line 176
    .line 177
    iput-object v4, p0, Lcom/dsh/mobile/TaskKeepAliveService;->scheduledOutbox:Ljava/lang/Runnable;

    .line 178
    .line 179
    iget-object p0, p0, Lcom/dsh/mobile/TaskKeepAliveService;->handler:Landroid/os/Handler;

    .line 180
    .line 181
    sub-long v5, v0, v2

    .line 182
    .line 183
    const-wide/16 v7, 0xfa

    .line 184
    .line 185
    const-wide/32 v9, 0xea60

    .line 186
    .line 187
    .line 188
    invoke-static/range {v5 .. v10}, Lhw3;->d(JJJ)J

    .line 189
    .line 190
    .line 191
    move-result-wide v0

    .line 192
    invoke-virtual {p0, v4, v0, v1}, Landroid/os/Handler;->postDelayed(Ljava/lang/Runnable;J)Z

    .line 193
    .line 194
    .line 195
    :cond_7
    return-void
.end method

.method private static final scheduleOutboxWake$lambda$3(Lcom/dsh/mobile/TaskKeepAliveService;)V
    .locals 1

    .line 1
    const/4 v0, 0x0

    .line 2
    iput-object v0, p0, Lcom/dsh/mobile/TaskKeepAliveService;->scheduledOutbox:Ljava/lang/Runnable;

    .line 3
    .line 4
    invoke-direct {p0}, Lcom/dsh/mobile/TaskKeepAliveService;->pumpOutbox()V

    .line 5
    .line 6
    .line 7
    return-void
.end method

.method private final schedulePoll(J)V
    .locals 2

    .line 1
    iget-boolean v0, p0, Lcom/dsh/mobile/TaskKeepAliveService;->polling:Z

    .line 2
    .line 3
    if-nez v0, :cond_0

    .line 4
    .line 5
    return-void

    .line 6
    :cond_0
    iget-object v0, p0, Lcom/dsh/mobile/TaskKeepAliveService;->configs:Ljava/util/List;

    .line 7
    .line 8
    invoke-interface {v0}, Ljava/util/List;->isEmpty()Z

    .line 9
    .line 10
    .line 11
    move-result v0

    .line 12
    if-eqz v0, :cond_1

    .line 13
    .line 14
    invoke-direct {p0}, Lcom/dsh/mobile/TaskKeepAliveService;->stopMonitor()V

    .line 15
    .line 16
    .line 17
    return-void

    .line 18
    :cond_1
    iget-object v0, p0, Lcom/dsh/mobile/TaskKeepAliveService;->scheduledPoll:Ljava/lang/Runnable;

    .line 19
    .line 20
    if-eqz v0, :cond_2

    .line 21
    .line 22
    iget-object v1, p0, Lcom/dsh/mobile/TaskKeepAliveService;->handler:Landroid/os/Handler;

    .line 23
    .line 24
    invoke-virtual {v1, v0}, Landroid/os/Handler;->removeCallbacks(Ljava/lang/Runnable;)V

    .line 25
    .line 26
    .line 27
    :cond_2
    new-instance v0, Lsv2;

    .line 28
    .line 29
    const/4 v1, 0x4

    .line 30
    invoke-direct {v0, p0, v1}, Lsv2;-><init>(Lcom/dsh/mobile/TaskKeepAliveService;B)V

    .line 31
    .line 32
    .line 33
    iput-object v0, p0, Lcom/dsh/mobile/TaskKeepAliveService;->scheduledPoll:Ljava/lang/Runnable;

    .line 34
    .line 35
    iget-object p0, p0, Lcom/dsh/mobile/TaskKeepAliveService;->handler:Landroid/os/Handler;

    .line 36
    .line 37
    invoke-virtual {p0, v0, p1, p2}, Landroid/os/Handler;->postDelayed(Ljava/lang/Runnable;J)Z

    .line 38
    .line 39
    .line 40
    return-void
.end method

.method private static final schedulePoll$lambda$1(Lcom/dsh/mobile/TaskKeepAliveService;)V
    .locals 1

    .line 1
    const/4 v0, 0x0

    .line 2
    iput-object v0, p0, Lcom/dsh/mobile/TaskKeepAliveService;->scheduledPoll:Ljava/lang/Runnable;

    .line 3
    .line 4
    iget-boolean v0, p0, Lcom/dsh/mobile/TaskKeepAliveService;->polling:Z

    .line 5
    .line 6
    if-eqz v0, :cond_0

    .line 7
    .line 8
    invoke-direct {p0}, Lcom/dsh/mobile/TaskKeepAliveService;->poll()V

    .line 9
    .line 10
    .line 11
    :cond_0
    return-void
.end method

.method private final sendOutboxEntry(Ljava/lang/String;Lcom/dsh/mobile/TaskKeepAliveService$TargetConfig;Lcom/dsh/mobile/TaskKeepAliveService$OutboxEntry;Lorg/json/JSONArray;J)Lcom/dsh/mobile/TaskKeepAliveService$OutboxSendResult;
    .locals 14

    .line 1
    const-string v0, "HTTP "

    .line 2
    .line 3
    new-instance v1, Lorg/json/JSONObject;

    .line 4
    .line 5
    invoke-direct {v1}, Lorg/json/JSONObject;-><init>()V

    .line 6
    .line 7
    .line 8
    invoke-virtual/range {p3 .. p3}, Lcom/dsh/mobile/TaskKeepAliveService$OutboxEntry;->getSubagentParentId()Ljava/lang/String;

    .line 9
    .line 10
    .line 11
    move-result-object v2

    .line 12
    if-eqz v2, :cond_1

    .line 13
    .line 14
    invoke-static {v2}, Lrq2;->x(Ljava/lang/CharSequence;)Z

    .line 15
    .line 16
    .line 17
    move-result v2

    .line 18
    if-nez v2, :cond_1

    .line 19
    .line 20
    const-string v2, "parentSessionId"

    .line 21
    .line 22
    invoke-virtual/range {p3 .. p3}, Lcom/dsh/mobile/TaskKeepAliveService$OutboxEntry;->getSubagentParentId()Ljava/lang/String;

    .line 23
    .line 24
    .line 25
    move-result-object v3

    .line 26
    invoke-virtual {v1, v2, v3}, Lorg/json/JSONObject;->put(Ljava/lang/String;Ljava/lang/Object;)Lorg/json/JSONObject;

    .line 27
    .line 28
    .line 29
    const-string v2, "childSessionId"

    .line 30
    .line 31
    invoke-virtual/range {p3 .. p3}, Lcom/dsh/mobile/TaskKeepAliveService$OutboxEntry;->getSessionId()Ljava/lang/String;

    .line 32
    .line 33
    .line 34
    move-result-object v3

    .line 35
    invoke-virtual {v1, v2, v3}, Lorg/json/JSONObject;->put(Ljava/lang/String;Ljava/lang/Object;)Lorg/json/JSONObject;

    .line 36
    .line 37
    .line 38
    invoke-virtual/range {p3 .. p3}, Lcom/dsh/mobile/TaskKeepAliveService$OutboxEntry;->getMode()Ljava/lang/String;

    .line 39
    .line 40
    .line 41
    move-result-object v2

    .line 42
    if-nez v2, :cond_0

    .line 43
    .line 44
    const-string v2, "queue"

    .line 45
    .line 46
    :cond_0
    const-string v3, "delivery"

    .line 47
    .line 48
    invoke-virtual {v1, v3, v2}, Lorg/json/JSONObject;->put(Ljava/lang/String;Ljava/lang/Object;)Lorg/json/JSONObject;

    .line 49
    .line 50
    .line 51
    const-string v2, "/api/mobile/v1/subagents/prompt"

    .line 52
    .line 53
    goto :goto_0

    .line 54
    :cond_1
    const-string v2, "sessionId"

    .line 55
    .line 56
    invoke-virtual/range {p3 .. p3}, Lcom/dsh/mobile/TaskKeepAliveService$OutboxEntry;->getSessionId()Ljava/lang/String;

    .line 57
    .line 58
    .line 59
    move-result-object v3

    .line 60
    invoke-virtual {v1, v2, v3}, Lorg/json/JSONObject;->put(Ljava/lang/String;Ljava/lang/Object;)Lorg/json/JSONObject;

    .line 61
    .line 62
    .line 63
    invoke-virtual/range {p3 .. p3}, Lcom/dsh/mobile/TaskKeepAliveService$OutboxEntry;->getMode()Ljava/lang/String;

    .line 64
    .line 65
    .line 66
    move-result-object v2

    .line 67
    if-eqz v2, :cond_2

    .line 68
    .line 69
    const-string v2, "mode"

    .line 70
    .line 71
    invoke-virtual/range {p3 .. p3}, Lcom/dsh/mobile/TaskKeepAliveService$OutboxEntry;->getMode()Ljava/lang/String;

    .line 72
    .line 73
    .line 74
    move-result-object v3

    .line 75
    invoke-virtual {v1, v2, v3}, Lorg/json/JSONObject;->put(Ljava/lang/String;Ljava/lang/Object;)Lorg/json/JSONObject;

    .line 76
    .line 77
    .line 78
    :cond_2
    const-string v2, "/api/mobile/v1/session/send"

    .line 79
    .line 80
    :goto_0
    const-string v3, "content"

    .line 81
    .line 82
    move-object/from16 v4, p4

    .line 83
    .line 84
    invoke-virtual {v1, v3, v4}, Lorg/json/JSONObject;->put(Ljava/lang/String;Ljava/lang/Object;)Lorg/json/JSONObject;

    .line 85
    .line 86
    .line 87
    const-string v3, "clientMessageId"

    .line 88
    .line 89
    invoke-virtual/range {p3 .. p3}, Lcom/dsh/mobile/TaskKeepAliveService$OutboxEntry;->getId()Ljava/lang/String;

    .line 90
    .line 91
    .line 92
    move-result-object v4

    .line 93
    invoke-virtual {v1, v3, v4}, Lorg/json/JSONObject;->put(Ljava/lang/String;Ljava/lang/Object;)Lorg/json/JSONObject;

    .line 94
    .line 95
    .line 96
    invoke-virtual/range {p3 .. p3}, Lcom/dsh/mobile/TaskKeepAliveService$OutboxEntry;->getSubagentParentId()Ljava/lang/String;

    .line 97
    .line 98
    .line 99
    move-result-object v3

    .line 100
    if-eqz v3, :cond_3

    .line 101
    .line 102
    invoke-static {v3}, Lrq2;->x(Ljava/lang/CharSequence;)Z

    .line 103
    .line 104
    .line 105
    move-result v3

    .line 106
    if-eqz v3, :cond_5

    .line 107
    .line 108
    :cond_3
    invoke-virtual/range {p3 .. p3}, Lcom/dsh/mobile/TaskKeepAliveService$OutboxEntry;->getModelProvider()Ljava/lang/String;

    .line 109
    .line 110
    .line 111
    move-result-object v3

    .line 112
    if-eqz v3, :cond_5

    .line 113
    .line 114
    invoke-static {v3}, Lrq2;->x(Ljava/lang/CharSequence;)Z

    .line 115
    .line 116
    .line 117
    move-result v3

    .line 118
    if-nez v3, :cond_5

    .line 119
    .line 120
    invoke-virtual/range {p3 .. p3}, Lcom/dsh/mobile/TaskKeepAliveService$OutboxEntry;->getModelId()Ljava/lang/String;

    .line 121
    .line 122
    .line 123
    move-result-object v3

    .line 124
    if-eqz v3, :cond_5

    .line 125
    .line 126
    invoke-static {v3}, Lrq2;->x(Ljava/lang/CharSequence;)Z

    .line 127
    .line 128
    .line 129
    move-result v3

    .line 130
    if-nez v3, :cond_5

    .line 131
    .line 132
    new-instance v3, Lorg/json/JSONObject;

    .line 133
    .line 134
    invoke-direct {v3}, Lorg/json/JSONObject;-><init>()V

    .line 135
    .line 136
    .line 137
    const-string v4, "provider"

    .line 138
    .line 139
    invoke-virtual/range {p3 .. p3}, Lcom/dsh/mobile/TaskKeepAliveService$OutboxEntry;->getModelProvider()Ljava/lang/String;

    .line 140
    .line 141
    .line 142
    move-result-object v5

    .line 143
    invoke-virtual {v3, v4, v5}, Lorg/json/JSONObject;->put(Ljava/lang/String;Ljava/lang/Object;)Lorg/json/JSONObject;

    .line 144
    .line 145
    .line 146
    move-result-object v3

    .line 147
    const-string v4, "model"

    .line 148
    .line 149
    invoke-virtual/range {p3 .. p3}, Lcom/dsh/mobile/TaskKeepAliveService$OutboxEntry;->getModelId()Ljava/lang/String;

    .line 150
    .line 151
    .line 152
    move-result-object v5

    .line 153
    invoke-virtual {v3, v4, v5}, Lorg/json/JSONObject;->put(Ljava/lang/String;Ljava/lang/Object;)Lorg/json/JSONObject;

    .line 154
    .line 155
    .line 156
    move-result-object v3

    .line 157
    invoke-virtual/range {p3 .. p3}, Lcom/dsh/mobile/TaskKeepAliveService$OutboxEntry;->getModelEffort()Ljava/lang/String;

    .line 158
    .line 159
    .line 160
    move-result-object v4

    .line 161
    if-eqz v4, :cond_4

    .line 162
    .line 163
    const-string v5, "reasoningEffort"

    .line 164
    .line 165
    invoke-virtual {v3, v5, v4}, Lorg/json/JSONObject;->put(Ljava/lang/String;Ljava/lang/Object;)Lorg/json/JSONObject;

    .line 166
    .line 167
    .line 168
    :cond_4
    const-string v4, "modelSelection"

    .line 169
    .line 170
    invoke-virtual {v1, v4, v3}, Lorg/json/JSONObject;->put(Ljava/lang/String;Ljava/lang/Object;)Lorg/json/JSONObject;

    .line 171
    .line 172
    .line 173
    :cond_5
    invoke-virtual {v1}, Lorg/json/JSONObject;->toString()Ljava/lang/String;

    .line 174
    .line 175
    .line 176
    move-result-object v1

    .line 177
    invoke-virtual {v1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 178
    .line 179
    .line 180
    sget-object v3, Lr00;->a:Ljava/nio/charset/Charset;

    .line 181
    .line 182
    invoke-virtual {v1, v3}, Ljava/lang/String;->getBytes(Ljava/nio/charset/Charset;)[B

    .line 183
    .line 184
    .line 185
    move-result-object v7

    .line 186
    invoke-virtual {v7}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 187
    .line 188
    .line 189
    new-instance v1, Lpc2;

    .line 190
    .line 191
    invoke-direct {v1}, Ljava/lang/Object;-><init>()V

    .line 192
    .line 193
    .line 194
    :try_start_0
    invoke-static {}, Landroid/os/SystemClock;->elapsedRealtime()J

    .line 195
    .line 196
    .line 197
    move-result-wide v3

    .line 198
    sub-long v8, p5, v3

    .line 199
    .line 200
    const-wide/16 v10, 0x1

    .line 201
    .line 202
    const-wide/16 v12, 0x2710

    .line 203
    .line 204
    invoke-static/range {v8 .. v13}, Lhw3;->d(JJJ)J

    .line 205
    .line 206
    .line 207
    move-result-wide v3

    .line 208
    long-to-int v8, v3

    .line 209
    new-instance v3, Ljava/lang/StringBuilder;

    .line 210
    .line 211
    invoke-direct {v3}, Ljava/lang/StringBuilder;-><init>()V

    .line 212
    .line 213
    .line 214
    invoke-virtual {v3, p1}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 215
    .line 216
    .line 217
    invoke-virtual {v3, v2}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 218
    .line 219
    .line 220
    invoke-virtual {v3}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    .line 221
    .line 222
    .line 223
    move-result-object v5

    .line 224
    new-instance v9, Lzk1;

    .line 225
    .line 226
    const/4 p1, 0x3

    .line 227
    move-object/from16 v2, p3

    .line 228
    .line 229
    invoke-direct {v9, v1, p0, v2, p1}, Lzk1;-><init>(Ljava/lang/Object;Ljava/lang/Object;Ljava/lang/Object;B)V

    .line 230
    .line 231
    .line 232
    move-object v4, p0

    .line 233
    move-object/from16 v6, p2

    .line 234
    .line 235
    invoke-direct/range {v4 .. v9}, Lcom/dsh/mobile/TaskKeepAliveService;->postJson(Ljava/lang/String;Lcom/dsh/mobile/TaskKeepAliveService$TargetConfig;[BILkotlin/jvm/functions/Function1;)Li12;

    .line 236
    .line 237
    .line 238
    move-result-object p1

    .line 239
    iget-object v3, p1, Li12;->W:Ljava/lang/Object;

    .line 240
    .line 241
    check-cast v3, Ljava/net/HttpURLConnection;

    .line 242
    .line 243
    iget-object p1, p1, Li12;->X:Ljava/lang/Object;

    .line 244
    .line 245
    check-cast p1, Lcom/dsh/mobile/TaskKeepAliveService$RequestSeal;

    .line 246
    .line 247
    iput-object v3, v1, Lpc2;->W:Ljava/lang/Object;

    .line 248
    .line 249
    invoke-virtual {v3}, Ljava/net/HttpURLConnection;->getResponseCode()I

    .line 250
    .line 251
    .line 252
    move-result v5

    .line 253
    const/16 v6, 0xc8

    .line 254
    .line 255
    if-gt v6, v5, :cond_8

    .line 256
    .line 257
    const/16 v6, 0x12c

    .line 258
    .line 259
    if-ge v5, v6, :cond_8

    .line 260
    .line 261
    invoke-virtual {v2}, Lcom/dsh/mobile/TaskKeepAliveService$OutboxEntry;->getSubagentParentId()Ljava/lang/String;

    .line 262
    .line 263
    .line 264
    move-result-object v0

    .line 265
    if-eqz v0, :cond_6

    .line 266
    .line 267
    invoke-static {v0}, Lrq2;->x(Ljava/lang/CharSequence;)Z

    .line 268
    .line 269
    .line 270
    move-result v0

    .line 271
    if-nez v0, :cond_6

    .line 272
    .line 273
    const/4 v0, 0x1

    .line 274
    goto :goto_1

    .line 275
    :cond_6
    const/4 v0, 0x0

    .line 276
    :goto_1
    invoke-direct {p0, v3, p1, v0}, Lcom/dsh/mobile/TaskKeepAliveService;->readOutboxAcceptance(Ljava/net/HttpURLConnection;Lcom/dsh/mobile/TaskKeepAliveService$RequestSeal;Z)Z

    .line 277
    .line 278
    .line 279
    move-result p0

    .line 280
    if-eqz p0, :cond_7

    .line 281
    .line 282
    sget-object p0, Lcom/dsh/mobile/TaskKeepAliveService$OutboxSendResult$Accepted;->INSTANCE:Lcom/dsh/mobile/TaskKeepAliveService$OutboxSendResult$Accepted;

    .line 283
    .line 284
    goto :goto_3

    .line 285
    :cond_7
    new-instance p0, Lcom/dsh/mobile/TaskKeepAliveService$OutboxSendResult$Transport;

    .line 286
    .line 287
    const-string p1, "\u53d1\u9001\u56de\u6267\u672a\u786e\u8ba4\uff0c\u7b49\u5f85\u56de\u67e5"

    .line 288
    .line 289
    invoke-direct {p0, p1}, Lcom/dsh/mobile/TaskKeepAliveService$OutboxSendResult$Transport;-><init>(Ljava/lang/String;)V

    .line 290
    .line 291
    .line 292
    goto :goto_3

    .line 293
    :cond_8
    invoke-direct {p0, v3}, Lcom/dsh/mobile/TaskKeepAliveService;->readOutboxFailure(Ljava/net/HttpURLConnection;)Lcom/dsh/mobile/TaskKeepAliveService$OutboxFailure;

    .line 294
    .line 295
    .line 296
    move-result-object p0

    .line 297
    const/16 p1, 0x1f4

    .line 298
    .line 299
    if-gt p1, v5, :cond_9

    .line 300
    .line 301
    const/16 v2, 0x258

    .line 302
    .line 303
    if-lt v5, v2, :cond_b

    .line 304
    .line 305
    :cond_9
    const/16 v2, 0x198

    .line 306
    .line 307
    if-eq v5, v2, :cond_b

    .line 308
    .line 309
    const/16 v2, 0x1ad

    .line 310
    .line 311
    if-eq v5, v2, :cond_b

    .line 312
    .line 313
    const/16 v2, 0x190

    .line 314
    .line 315
    if-gt v2, v5, :cond_b

    .line 316
    .line 317
    if-ge v5, p1, :cond_b

    .line 318
    .line 319
    new-instance p1, Lcom/dsh/mobile/TaskKeepAliveService$OutboxSendResult$Rejected;

    .line 320
    .line 321
    invoke-virtual {p0}, Lcom/dsh/mobile/TaskKeepAliveService$OutboxFailure;->getMessage()Ljava/lang/String;

    .line 322
    .line 323
    .line 324
    move-result-object v0

    .line 325
    if-nez v0, :cond_a

    .line 326
    .line 327
    invoke-virtual {p0}, Lcom/dsh/mobile/TaskKeepAliveService$OutboxFailure;->getCode()Ljava/lang/String;

    .line 328
    .line 329
    .line 330
    move-result-object v0

    .line 331
    :cond_a
    invoke-direct {p1, v0}, Lcom/dsh/mobile/TaskKeepAliveService$OutboxSendResult$Rejected;-><init>(Ljava/lang/String;)V

    .line 332
    .line 333
    .line 334
    goto :goto_2

    .line 335
    :cond_b
    new-instance p1, Lcom/dsh/mobile/TaskKeepAliveService$OutboxSendResult$Transport;

    .line 336
    .line 337
    invoke-virtual {p0}, Lcom/dsh/mobile/TaskKeepAliveService$OutboxFailure;->getMessage()Ljava/lang/String;

    .line 338
    .line 339
    .line 340
    move-result-object v2

    .line 341
    if-nez v2, :cond_c

    .line 342
    .line 343
    invoke-virtual {p0}, Lcom/dsh/mobile/TaskKeepAliveService$OutboxFailure;->getCode()Ljava/lang/String;

    .line 344
    .line 345
    .line 346
    move-result-object v2

    .line 347
    if-nez v2, :cond_c

    .line 348
    .line 349
    new-instance p0, Ljava/lang/StringBuilder;

    .line 350
    .line 351
    invoke-direct {p0, v0}, Ljava/lang/StringBuilder;-><init>(Ljava/lang/String;)V

    .line 352
    .line 353
    .line 354
    invoke-virtual {p0, v5}, Ljava/lang/StringBuilder;->append(I)Ljava/lang/StringBuilder;

    .line 355
    .line 356
    .line 357
    invoke-virtual {p0}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    .line 358
    .line 359
    .line 360
    move-result-object v2

    .line 361
    :cond_c
    invoke-direct {p1, v2}, Lcom/dsh/mobile/TaskKeepAliveService$OutboxSendResult$Transport;-><init>(Ljava/lang/String;)V
    :try_end_0
    .catch Ljava/lang/Exception; {:try_start_0 .. :try_end_0} :catch_0
    .catchall {:try_start_0 .. :try_end_0} :catchall_0

    .line 362
    .line 363
    .line 364
    :goto_2
    move-object p0, p1

    .line 365
    :goto_3
    :try_start_1
    iget-object p1, v1, Lpc2;->W:Ljava/lang/Object;

    .line 366
    .line 367
    check-cast p1, Ljava/net/HttpURLConnection;

    .line 368
    .line 369
    if-eqz p1, :cond_f

    .line 370
    .line 371
    invoke-virtual {p1}, Ljava/net/HttpURLConnection;->disconnect()V
    :try_end_1
    .catch Ljava/lang/Exception; {:try_start_1 .. :try_end_1} :catch_2

    .line 372
    .line 373
    .line 374
    goto :goto_4

    .line 375
    :catch_0
    move-exception v0

    .line 376
    move-object p0, v0

    .line 377
    :try_start_2
    new-instance p1, Lcom/dsh/mobile/TaskKeepAliveService$OutboxSendResult$Transport;

    .line 378
    .line 379
    invoke-virtual {p0}, Ljava/lang/Throwable;->getMessage()Ljava/lang/String;

    .line 380
    .line 381
    .line 382
    move-result-object p0

    .line 383
    if-nez p0, :cond_d

    .line 384
    .line 385
    const-string p0, "\u7f51\u7edc\u5931\u8d25"

    .line 386
    .line 387
    :cond_d
    invoke-direct {p1, p0}, Lcom/dsh/mobile/TaskKeepAliveService$OutboxSendResult$Transport;-><init>(Ljava/lang/String;)V
    :try_end_2
    .catchall {:try_start_2 .. :try_end_2} :catchall_0

    .line 388
    .line 389
    .line 390
    :try_start_3
    iget-object p0, v1, Lpc2;->W:Ljava/lang/Object;

    .line 391
    .line 392
    check-cast p0, Ljava/net/HttpURLConnection;

    .line 393
    .line 394
    if-eqz p0, :cond_e

    .line 395
    .line 396
    invoke-virtual {p0}, Ljava/net/HttpURLConnection;->disconnect()V
    :try_end_3
    .catch Ljava/lang/Exception; {:try_start_3 .. :try_end_3} :catch_1

    .line 397
    .line 398
    .line 399
    :catch_1
    :cond_e
    move-object p0, p1

    .line 400
    :catch_2
    :cond_f
    :goto_4
    return-object p0

    .line 401
    :catchall_0
    move-exception v0

    .line 402
    move-object p0, v0

    .line 403
    :try_start_4
    iget-object p1, v1, Lpc2;->W:Ljava/lang/Object;

    .line 404
    .line 405
    check-cast p1, Ljava/net/HttpURLConnection;

    .line 406
    .line 407
    if-eqz p1, :cond_10

    .line 408
    .line 409
    invoke-virtual {p1}, Ljava/net/HttpURLConnection;->disconnect()V
    :try_end_4
    .catch Ljava/lang/Exception; {:try_start_4 .. :try_end_4} :catch_3

    .line 410
    .line 411
    .line 412
    :catch_3
    :cond_10
    throw p0
.end method

.method private static final sendOutboxEntry$lambda$1(Lpc2;Lcom/dsh/mobile/TaskKeepAliveService;Lcom/dsh/mobile/TaskKeepAliveService$OutboxEntry;Ljava/net/HttpURLConnection;)Ln13;
    .locals 1

    .line 1
    invoke-virtual {p3}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    iput-object p3, p0, Lpc2;->W:Ljava/lang/Object;

    .line 5
    .line 6
    invoke-virtual {p2}, Lcom/dsh/mobile/TaskKeepAliveService$OutboxEntry;->getId()Ljava/lang/String;

    .line 7
    .line 8
    .line 9
    move-result-object p0

    .line 10
    new-instance v0, Li12;

    .line 11
    .line 12
    invoke-direct {v0, p0, p3}, Li12;-><init>(Ljava/lang/Object;Ljava/lang/Object;)V

    .line 13
    .line 14
    .line 15
    iput-object v0, p1, Lcom/dsh/mobile/TaskKeepAliveService;->outboxConnection:Li12;

    .line 16
    .line 17
    iget-object p0, p1, Lcom/dsh/mobile/TaskKeepAliveService;->outboxEntries:Ljava/util/List;

    .line 18
    .line 19
    if-eqz p0, :cond_0

    .line 20
    .line 21
    invoke-interface {p0}, Ljava/util/Collection;->isEmpty()Z

    .line 22
    .line 23
    .line 24
    move-result p1

    .line 25
    if-nez p1, :cond_2

    .line 26
    .line 27
    :cond_0
    invoke-interface {p0}, Ljava/lang/Iterable;->iterator()Ljava/util/Iterator;

    .line 28
    .line 29
    .line 30
    move-result-object p0

    .line 31
    :cond_1
    invoke-interface {p0}, Ljava/util/Iterator;->hasNext()Z

    .line 32
    .line 33
    .line 34
    move-result p1

    .line 35
    if-eqz p1, :cond_2

    .line 36
    .line 37
    invoke-interface {p0}, Ljava/util/Iterator;->next()Ljava/lang/Object;

    .line 38
    .line 39
    .line 40
    move-result-object p1

    .line 41
    check-cast p1, Lcom/dsh/mobile/TaskKeepAliveService$OutboxEntry;

    .line 42
    .line 43
    invoke-virtual {p1}, Lcom/dsh/mobile/TaskKeepAliveService$OutboxEntry;->getId()Ljava/lang/String;

    .line 44
    .line 45
    .line 46
    move-result-object p1

    .line 47
    invoke-virtual {p2}, Lcom/dsh/mobile/TaskKeepAliveService$OutboxEntry;->getId()Ljava/lang/String;

    .line 48
    .line 49
    .line 50
    move-result-object p3

    .line 51
    invoke-static {p1, p3}, Lag1;->b(Ljava/lang/Object;Ljava/lang/Object;)Z

    .line 52
    .line 53
    .line 54
    move-result p1

    .line 55
    if-eqz p1, :cond_1

    .line 56
    .line 57
    sget-object p0, Ln13;->a:Ln13;

    .line 58
    .line 59
    return-object p0

    .line 60
    :cond_2
    const-string p0, "\u8865\u53d1\u5df2\u53d6\u6d88"

    .line 61
    .line 62
    invoke-static {p0}, Lkk;->r(Ljava/lang/String;)V

    .line 63
    .line 64
    .line 65
    const/4 p0, 0x0

    .line 66
    return-object p0
.end method

.method private final setConfig(Ljava/lang/String;Lkotlin/jvm/functions/Function1;)V
    .locals 8
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "(",
            "Ljava/lang/String;",
            "Lkotlin/jvm/functions/Function1;",
            ")V"
        }
    .end annotation

    .line 1
    iget-wide v0, p0, Lcom/dsh/mobile/TaskKeepAliveService;->configSubmitSeq:J

    .line 2
    .line 3
    const-wide/16 v2, 0x1

    .line 4
    .line 5
    add-long/2addr v0, v2

    .line 6
    iput-wide v0, p0, Lcom/dsh/mobile/TaskKeepAliveService;->configSubmitSeq:J

    .line 7
    .line 8
    iget v5, p0, Lcom/dsh/mobile/TaskKeepAliveService;->configStops:I

    .line 9
    .line 10
    iget v0, p0, Lcom/dsh/mobile/TaskKeepAliveService;->pendingConfigs:I

    .line 11
    .line 12
    add-int/lit8 v0, v0, 0x1

    .line 13
    .line 14
    iput v0, p0, Lcom/dsh/mobile/TaskKeepAliveService;->pendingConfigs:I

    .line 15
    .line 16
    iget-object v0, p0, Lcom/dsh/mobile/TaskKeepAliveService;->configExec:Ljava/util/concurrent/ExecutorService;

    .line 17
    .line 18
    new-instance v2, Lyl0;

    .line 19
    .line 20
    const/4 v7, 0x2

    .line 21
    move-object v3, p0

    .line 22
    move-object v4, p1

    .line 23
    move-object v6, p2

    .line 24
    invoke-direct/range {v2 .. v7}, Lyl0;-><init>(Ljava/lang/Object;Ljava/lang/String;ILjava/lang/Object;B)V

    .line 25
    .line 26
    .line 27
    invoke-interface {v0, v2}, Ljava/util/concurrent/Executor;->execute(Ljava/lang/Runnable;)V

    .line 28
    .line 29
    .line 30
    return-void
.end method

.method public static synthetic setConfig$default(Lcom/dsh/mobile/TaskKeepAliveService;Ljava/lang/String;Lkotlin/jvm/functions/Function1;ILjava/lang/Object;)V
    .locals 0

    .line 1
    and-int/lit8 p3, p3, 0x2

    .line 2
    .line 3
    if-eqz p3, :cond_0

    .line 4
    .line 5
    const/4 p2, 0x0

    .line 6
    :cond_0
    invoke-direct {p0, p1, p2}, Lcom/dsh/mobile/TaskKeepAliveService;->setConfig(Ljava/lang/String;Lkotlin/jvm/functions/Function1;)V

    .line 7
    .line 8
    .line 9
    return-void
.end method

.method private static final setConfig$lambda$0(Lcom/dsh/mobile/TaskKeepAliveService;Ljava/lang/String;ILkotlin/jvm/functions/Function1;)V
    .locals 8

    .line 1
    invoke-direct {p0, p1}, Lcom/dsh/mobile/TaskKeepAliveService;->parseConfigs(Ljava/lang/String;)Lcom/dsh/mobile/TaskKeepAliveService$ParsedConfig;

    .line 2
    .line 3
    .line 4
    move-result-object v3

    .line 5
    invoke-virtual {v3}, Lcom/dsh/mobile/TaskKeepAliveService$ParsedConfig;->getTargets()Ljava/util/List;

    .line 6
    .line 7
    .line 8
    move-result-object v0

    .line 9
    invoke-direct {p0, v0}, Lcom/dsh/mobile/TaskKeepAliveService;->ensureTunnels(Ljava/util/List;)Ljava/util/List;

    .line 10
    .line 11
    .line 12
    move-result-object v0

    .line 13
    invoke-direct {p0, v0}, Lcom/dsh/mobile/TaskKeepAliveService;->ensureP2P(Ljava/util/List;)Ljava/util/List;

    .line 14
    .line 15
    .line 16
    move-result-object v4

    .line 17
    iget-object v7, p0, Lcom/dsh/mobile/TaskKeepAliveService;->handler:Landroid/os/Handler;

    .line 18
    .line 19
    new-instance v0, Lcom/dsh/mobile/m;

    .line 20
    .line 21
    move-object v1, p0

    .line 22
    move-object v2, p1

    .line 23
    move v5, p2

    .line 24
    move-object v6, p3

    .line 25
    invoke-direct/range {v0 .. v6}, Lcom/dsh/mobile/m;-><init>(Lcom/dsh/mobile/TaskKeepAliveService;Ljava/lang/String;Lcom/dsh/mobile/TaskKeepAliveService$ParsedConfig;Ljava/util/List;ILkotlin/jvm/functions/Function1;)V

    .line 26
    .line 27
    .line 28
    invoke-virtual {v7, v0}, Landroid/os/Handler;->post(Ljava/lang/Runnable;)Z

    .line 29
    .line 30
    .line 31
    return-void
.end method

.method private static final setConfig$lambda$0$0(Lcom/dsh/mobile/TaskKeepAliveService;Ljava/lang/String;Lcom/dsh/mobile/TaskKeepAliveService$ParsedConfig;Ljava/util/List;ILkotlin/jvm/functions/Function1;)V
    .locals 0

    .line 1
    invoke-direct/range {p0 .. p5}, Lcom/dsh/mobile/TaskKeepAliveService;->installConfig(Ljava/lang/String;Lcom/dsh/mobile/TaskKeepAliveService$ParsedConfig;Ljava/util/List;ILkotlin/jvm/functions/Function1;)V

    .line 2
    .line 3
    .line 4
    return-void
.end method

.method private static final shortCriticalSetterMethod_delegate$lambda$0()Ljava/lang/reflect/Method;
    .locals 3

    .line 1
    const-string v0, "setShortCriticalText"

    .line 2
    .line 3
    const-class v1, Landroid/app/Notification$Builder;

    .line 4
    .line 5
    :try_start_0
    const-class v2, Ljava/lang/String;

    .line 6
    .line 7
    filled-new-array {v2}, [Ljava/lang/Class;

    .line 8
    .line 9
    .line 10
    move-result-object v2

    .line 11
    invoke-virtual {v1, v0, v2}, Ljava/lang/Class;->getMethod(Ljava/lang/String;[Ljava/lang/Class;)Ljava/lang/reflect/Method;

    .line 12
    .line 13
    .line 14
    move-result-object v0
    :try_end_0
    .catchall {:try_start_0 .. :try_end_0} :catchall_0

    .line 15
    return-object v0

    .line 16
    :catchall_0
    :try_start_1
    const-class v2, Ljava/lang/CharSequence;

    .line 17
    .line 18
    filled-new-array {v2}, [Ljava/lang/Class;

    .line 19
    .line 20
    .line 21
    move-result-object v2

    .line 22
    invoke-virtual {v1, v0, v2}, Ljava/lang/Class;->getMethod(Ljava/lang/String;[Ljava/lang/Class;)Ljava/lang/reflect/Method;

    .line 23
    .line 24
    .line 25
    move-result-object v0
    :try_end_1
    .catchall {:try_start_1 .. :try_end_1} :catchall_1

    .line 26
    goto :goto_0

    .line 27
    :catchall_1
    const/4 v0, 0x0

    .line 28
    :goto_0
    return-object v0
.end method

.method private final startForegroundCompat()Z
    .locals 4

    .line 1
    const/4 v0, 0x0

    .line 2
    :try_start_0
    invoke-direct {p0, v0, v0}, Lcom/dsh/mobile/TaskKeepAliveService;->buildForegroundNotification(II)Landroid/app/Notification;

    .line 3
    .line 4
    .line 5
    move-result-object v1

    .line 6
    sget v2, Landroid/os/Build$VERSION;->SDK_INT:I

    .line 7
    .line 8
    const/16 v3, 0x1d

    .line 9
    .line 10
    if-lt v2, v3, :cond_0

    .line 11
    .line 12
    invoke-static {p0, v1}, Ltp1;->r(Lcom/dsh/mobile/TaskKeepAliveService;Landroid/app/Notification;)V

    .line 13
    .line 14
    .line 15
    goto :goto_0

    .line 16
    :cond_0
    const/16 v2, 0x4b1

    .line 17
    .line 18
    invoke-virtual {p0, v2, v1}, Landroid/app/Service;->startForeground(ILandroid/app/Notification;)V

    .line 19
    .line 20
    .line 21
    :goto_0
    sput v0, Lcom/dsh/mobile/TaskKeepAliveService;->shownRunningCount:I

    .line 22
    .line 23
    const/4 p0, 0x1

    .line 24
    sput v0, Lcom/dsh/mobile/TaskKeepAliveService;->shownPendingCount:I
    :try_end_0
    .catchall {:try_start_0 .. :try_end_0} :catchall_0

    .line 25
    .line 26
    return p0

    .line 27
    :catchall_0
    move-exception p0

    .line 28
    invoke-virtual {p0}, Ljava/lang/Throwable;->getMessage()Ljava/lang/String;

    .line 29
    .line 30
    .line 31
    move-result-object p0

    .line 32
    const-string v1, "startForeground failed: "

    .line 33
    .line 34
    const-string v2, "DSH-TaskMonitor"

    .line 35
    .line 36
    invoke-static {v1, p0, v2}, Lc70;->u(Ljava/lang/String;Ljava/lang/String;Ljava/lang/String;)V

    .line 37
    .line 38
    .line 39
    return v0
.end method

.method private final stopForegroundCompat()V
    .locals 1

    .line 1
    const/4 v0, 0x1

    .line 2
    invoke-virtual {p0, v0}, Landroid/app/Service;->stopForeground(I)V

    .line 3
    .line 4
    .line 5
    return-void
.end method

.method private final stopMonitor()V
    .locals 2

    .line 1
    const/4 v0, 0x0

    .line 2
    iput-boolean v0, p0, Lcom/dsh/mobile/TaskKeepAliveService;->polling:Z

    .line 3
    .line 4
    iget-object v0, p0, Lcom/dsh/mobile/TaskKeepAliveService;->outboxUpload:Li12;

    .line 5
    .line 6
    if-eqz v0, :cond_0

    .line 7
    .line 8
    iget-object v0, v0, Li12;->X:Ljava/lang/Object;

    .line 9
    .line 10
    check-cast v0, Lcom/dsh/mobile/UploadJob;

    .line 11
    .line 12
    if-eqz v0, :cond_0

    .line 13
    .line 14
    invoke-virtual {v0}, Lcom/dsh/mobile/UploadJob;->cancel()V

    .line 15
    .line 16
    .line 17
    :cond_0
    iget-object v0, p0, Lcom/dsh/mobile/TaskKeepAliveService;->outboxConnection:Li12;

    .line 18
    .line 19
    if-eqz v0, :cond_1

    .line 20
    .line 21
    iget-object v0, v0, Li12;->X:Ljava/lang/Object;

    .line 22
    .line 23
    check-cast v0, Ljava/net/HttpURLConnection;

    .line 24
    .line 25
    if-eqz v0, :cond_1

    .line 26
    .line 27
    invoke-virtual {v0}, Ljava/net/HttpURLConnection;->disconnect()V

    .line 28
    .line 29
    .line 30
    :cond_1
    iget-object v0, p0, Lcom/dsh/mobile/TaskKeepAliveService;->handler:Landroid/os/Handler;

    .line 31
    .line 32
    const/4 v1, 0x0

    .line 33
    invoke-virtual {v0, v1}, Landroid/os/Handler;->removeCallbacksAndMessages(Ljava/lang/Object;)V

    .line 34
    .line 35
    .line 36
    invoke-direct {p0}, Lcom/dsh/mobile/TaskKeepAliveService;->stopForegroundCompat()V

    .line 37
    .line 38
    .line 39
    invoke-virtual {p0}, Landroid/app/Service;->stopSelf()V

    .line 40
    .line 41
    .line 42
    return-void
.end method

.method public static synthetic t(Ljava/lang/String;Ljava/lang/String;Ljava/util/Map;)Z
    .locals 0

    .line 1
    invoke-static {p0, p2, p1}, Lcom/dsh/mobile/TaskKeepAliveService;->applyPollResult$lambda$2(Ljava/lang/String;Ljava/util/Map;Ljava/lang/String;)Z

    .line 2
    .line 3
    .line 4
    move-result p0

    .line 5
    return p0
.end method

.method private final targetOf(Ljava/lang/String;Lcom/dsh/mobile/TaskKeepAliveService$SessionState;)Lcom/dsh/mobile/TaskKeepAliveService$ClickTarget;
    .locals 3

    .line 1
    iget-object p0, p0, Lcom/dsh/mobile/TaskKeepAliveService;->configs:Ljava/util/List;

    .line 2
    .line 3
    invoke-interface {p0}, Ljava/lang/Iterable;->iterator()Ljava/util/Iterator;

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
    if-eqz v0, :cond_1

    .line 13
    .line 14
    invoke-interface {p0}, Ljava/util/Iterator;->next()Ljava/lang/Object;

    .line 15
    .line 16
    .line 17
    move-result-object v0

    .line 18
    move-object v2, v0

    .line 19
    check-cast v2, Lcom/dsh/mobile/TaskKeepAliveService$TargetConfig;

    .line 20
    .line 21
    invoke-virtual {v2, p1}, Lcom/dsh/mobile/TaskKeepAliveService$TargetConfig;->owns(Ljava/lang/String;)Z

    .line 22
    .line 23
    .line 24
    move-result v2

    .line 25
    if-eqz v2, :cond_0

    .line 26
    .line 27
    goto :goto_0

    .line 28
    :cond_1
    move-object v0, v1

    .line 29
    :goto_0
    check-cast v0, Lcom/dsh/mobile/TaskKeepAliveService$TargetConfig;

    .line 30
    .line 31
    if-nez v0, :cond_2

    .line 32
    .line 33
    return-object v1

    .line 34
    :cond_2
    invoke-virtual {v0}, Lcom/dsh/mobile/TaskKeepAliveService$TargetConfig;->getScope()Ljava/lang/String;

    .line 35
    .line 36
    .line 37
    move-result-object p0

    .line 38
    new-instance v1, Ljava/lang/StringBuilder;

    .line 39
    .line 40
    invoke-direct {v1}, Ljava/lang/StringBuilder;-><init>()V

    .line 41
    .line 42
    .line 43
    invoke-virtual {v1, p0}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 44
    .line 45
    .line 46
    const-string p0, ":"

    .line 47
    .line 48
    invoke-virtual {v1, p0}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 49
    .line 50
    .line 51
    invoke-virtual {v1}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    .line 52
    .line 53
    .line 54
    move-result-object p0

    .line 55
    invoke-static {p1, p0}, Lrq2;->E(Ljava/lang/String;Ljava/lang/String;)Ljava/lang/String;

    .line 56
    .line 57
    .line 58
    move-result-object p0

    .line 59
    new-instance p1, Lcom/dsh/mobile/TaskKeepAliveService$ClickTarget;

    .line 60
    .line 61
    invoke-virtual {v0}, Lcom/dsh/mobile/TaskKeepAliveService$TargetConfig;->getScope()Ljava/lang/String;

    .line 62
    .line 63
    .line 64
    move-result-object v0

    .line 65
    invoke-virtual {p2}, Lcom/dsh/mobile/TaskKeepAliveService$SessionState;->getTitle()Ljava/lang/String;

    .line 66
    .line 67
    .line 68
    move-result-object p2

    .line 69
    invoke-static {p2}, Lrq2;->R(Ljava/lang/CharSequence;)Ljava/lang/CharSequence;

    .line 70
    .line 71
    .line 72
    move-result-object p2

    .line 73
    invoke-virtual {p2}, Ljava/lang/Object;->toString()Ljava/lang/String;

    .line 74
    .line 75
    .line 76
    move-result-object p2

    .line 77
    invoke-direct {p1, v0, p0, p2}, Lcom/dsh/mobile/TaskKeepAliveService$ClickTarget;-><init>(Ljava/lang/String;Ljava/lang/String;Ljava/lang/String;)V

    .line 78
    .line 79
    .line 80
    return-object p1
.end method

.method public static synthetic u()Ljava/lang/reflect/Method;
    .locals 1

    .line 1
    invoke-static {}, Lcom/dsh/mobile/TaskKeepAliveService;->shortCriticalSetterMethod_delegate$lambda$0()Ljava/lang/reflect/Method;

    .line 2
    .line 3
    .line 4
    move-result-object v0

    .line 5
    return-object v0
.end method

.method private final unregisterScreenReceiver()V
    .locals 2

    .line 1
    iget-object v0, p0, Lcom/dsh/mobile/TaskKeepAliveService;->screenReceiver:Landroid/content/BroadcastReceiver;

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
    iput-object v1, p0, Lcom/dsh/mobile/TaskKeepAliveService;->screenReceiver:Landroid/content/BroadcastReceiver;

    .line 8
    .line 9
    :try_start_0
    invoke-virtual {p0, v0}, Landroid/content/Context;->unregisterReceiver(Landroid/content/BroadcastReceiver;)V
    :try_end_0
    .catchall {:try_start_0 .. :try_end_0} :catchall_0

    .line 10
    .line 11
    .line 12
    :catchall_0
    return-void
.end method

.method private final updateForegroundNotification(IIZ)V
    .locals 25

    .line 1
    move-object/from16 v0, p0

    .line 2
    .line 3
    sget-object v1, Lyk0;->W:Lyk0;

    .line 4
    .line 5
    if-gez p1, :cond_0

    .line 6
    .line 7
    const/4 v3, 0x0

    .line 8
    goto :goto_0

    .line 9
    :cond_0
    move/from16 v3, p1

    .line 10
    .line 11
    :goto_0
    if-gez p2, :cond_1

    .line 12
    .line 13
    const/4 v4, 0x0

    .line 14
    goto :goto_1

    .line 15
    :cond_1
    move/from16 v4, p2

    .line 16
    .line 17
    :goto_1
    iget-object v5, v0, Lcom/dsh/mobile/TaskKeepAliveService;->configs:Ljava/util/List;

    .line 18
    .line 19
    if-eqz v5, :cond_2

    .line 20
    .line 21
    invoke-interface {v5}, Ljava/util/Collection;->isEmpty()Z

    .line 22
    .line 23
    .line 24
    move-result v9

    .line 25
    if-nez v9, :cond_7

    .line 26
    .line 27
    :cond_2
    invoke-interface {v5}, Ljava/lang/Iterable;->iterator()Ljava/util/Iterator;

    .line 28
    .line 29
    .line 30
    move-result-object v5

    .line 31
    :cond_3
    invoke-interface {v5}, Ljava/util/Iterator;->hasNext()Z

    .line 32
    .line 33
    .line 34
    move-result v9

    .line 35
    if-eqz v9, :cond_7

    .line 36
    .line 37
    invoke-interface {v5}, Ljava/util/Iterator;->next()Ljava/lang/Object;

    .line 38
    .line 39
    .line 40
    move-result-object v9

    .line 41
    check-cast v9, Lcom/dsh/mobile/TaskKeepAliveService$TargetConfig;

    .line 42
    .line 43
    iget-object v10, v0, Lcom/dsh/mobile/TaskKeepAliveService;->states:Ljava/util/Map;

    .line 44
    .line 45
    invoke-interface {v10}, Ljava/util/Map;->isEmpty()Z

    .line 46
    .line 47
    .line 48
    move-result v11

    .line 49
    if-nez v11, :cond_3

    .line 50
    .line 51
    invoke-interface {v10}, Ljava/util/Map;->entrySet()Ljava/util/Set;

    .line 52
    .line 53
    .line 54
    move-result-object v10

    .line 55
    invoke-interface {v10}, Ljava/util/Set;->iterator()Ljava/util/Iterator;

    .line 56
    .line 57
    .line 58
    move-result-object v10

    .line 59
    :cond_4
    invoke-interface {v10}, Ljava/util/Iterator;->hasNext()Z

    .line 60
    .line 61
    .line 62
    move-result v11

    .line 63
    if-eqz v11, :cond_3

    .line 64
    .line 65
    invoke-interface {v10}, Ljava/util/Iterator;->next()Ljava/lang/Object;

    .line 66
    .line 67
    .line 68
    move-result-object v11

    .line 69
    check-cast v11, Ljava/util/Map$Entry;

    .line 70
    .line 71
    invoke-interface {v11}, Ljava/util/Map$Entry;->getKey()Ljava/lang/Object;

    .line 72
    .line 73
    .line 74
    move-result-object v12

    .line 75
    check-cast v12, Ljava/lang/String;

    .line 76
    .line 77
    invoke-interface {v11}, Ljava/util/Map$Entry;->getValue()Ljava/lang/Object;

    .line 78
    .line 79
    .line 80
    move-result-object v11

    .line 81
    check-cast v11, Lcom/dsh/mobile/TaskKeepAliveService$SessionState;

    .line 82
    .line 83
    invoke-virtual {v9, v12}, Lcom/dsh/mobile/TaskKeepAliveService$TargetConfig;->owns(Ljava/lang/String;)Z

    .line 84
    .line 85
    .line 86
    move-result v12

    .line 87
    if-eqz v12, :cond_4

    .line 88
    .line 89
    invoke-virtual {v11}, Lcom/dsh/mobile/TaskKeepAliveService$SessionState;->getRunning()Z

    .line 90
    .line 91
    .line 92
    move-result v12

    .line 93
    if-nez v12, :cond_5

    .line 94
    .line 95
    invoke-virtual {v11}, Lcom/dsh/mobile/TaskKeepAliveService$SessionState;->getPending()Ljava/lang/String;

    .line 96
    .line 97
    .line 98
    move-result-object v11

    .line 99
    if-eqz v11, :cond_4

    .line 100
    .line 101
    :cond_5
    invoke-static {}, Ljava/lang/System;->currentTimeMillis()J

    .line 102
    .line 103
    .line 104
    move-result-wide v10

    .line 105
    iget-object v12, v0, Lcom/dsh/mobile/TaskKeepAliveService;->liveContacts:Ljava/util/concurrent/ConcurrentHashMap;

    .line 106
    .line 107
    invoke-virtual {v9}, Lcom/dsh/mobile/TaskKeepAliveService$TargetConfig;->getInstanceId()Ljava/lang/String;

    .line 108
    .line 109
    .line 110
    move-result-object v9

    .line 111
    invoke-virtual {v12, v9}, Ljava/util/concurrent/ConcurrentHashMap;->get(Ljava/lang/Object;)Ljava/lang/Object;

    .line 112
    .line 113
    .line 114
    move-result-object v9

    .line 115
    check-cast v9, Ljava/lang/Long;

    .line 116
    .line 117
    if-eqz v9, :cond_6

    .line 118
    .line 119
    invoke-virtual {v9}, Ljava/lang/Long;->longValue()J

    .line 120
    .line 121
    .line 122
    move-result-wide v12

    .line 123
    goto :goto_2

    .line 124
    :cond_6
    const-wide/16 v12, 0x0

    .line 125
    .line 126
    :goto_2
    sub-long/2addr v10, v12

    .line 127
    const-wide/32 v12, 0x2bf20

    .line 128
    .line 129
    .line 130
    cmp-long v9, v10, v12

    .line 131
    .line 132
    if-lez v9, :cond_3

    .line 133
    .line 134
    const/4 v5, 0x1

    .line 135
    goto :goto_3

    .line 136
    :cond_7
    const/4 v5, 0x0

    .line 137
    :goto_3
    sget-boolean v9, Lcom/dsh/mobile/TaskKeepAliveService;->liveStatusStale:Z

    .line 138
    .line 139
    if-eq v5, v9, :cond_8

    .line 140
    .line 141
    const/4 v9, 0x1

    .line 142
    goto :goto_4

    .line 143
    :cond_8
    const/4 v9, 0x0

    .line 144
    :goto_4
    sput-boolean v5, Lcom/dsh/mobile/TaskKeepAliveService;->liveStatusStale:Z

    .line 145
    .line 146
    sget v5, Lcom/dsh/mobile/TaskKeepAliveService;->shownRunningCount:I

    .line 147
    .line 148
    sget v10, Lcom/dsh/mobile/TaskKeepAliveService;->shownPendingCount:I

    .line 149
    .line 150
    add-int/2addr v5, v10

    .line 151
    if-lez v5, :cond_9

    .line 152
    .line 153
    const/4 v5, 0x1

    .line 154
    goto :goto_5

    .line 155
    :cond_9
    const/4 v5, 0x0

    .line 156
    :goto_5
    iget-object v10, v0, Lcom/dsh/mobile/TaskKeepAliveService;->states:Ljava/util/Map;

    .line 157
    .line 158
    invoke-interface {v10}, Ljava/util/Map;->values()Ljava/util/Collection;

    .line 159
    .line 160
    .line 161
    move-result-object v10

    .line 162
    invoke-interface {v10}, Ljava/lang/Iterable;->iterator()Ljava/util/Iterator;

    .line 163
    .line 164
    .line 165
    move-result-object v10

    .line 166
    :cond_a
    invoke-interface {v10}, Ljava/util/Iterator;->hasNext()Z

    .line 167
    .line 168
    .line 169
    move-result v11

    .line 170
    const/4 v12, 0x0

    .line 171
    if-eqz v11, :cond_b

    .line 172
    .line 173
    invoke-interface {v10}, Ljava/util/Iterator;->next()Ljava/lang/Object;

    .line 174
    .line 175
    .line 176
    move-result-object v11

    .line 177
    move-object v13, v11

    .line 178
    check-cast v13, Lcom/dsh/mobile/TaskKeepAliveService$SessionState;

    .line 179
    .line 180
    invoke-virtual {v13}, Lcom/dsh/mobile/TaskKeepAliveService$SessionState;->getRunning()Z

    .line 181
    .line 182
    .line 183
    move-result v14

    .line 184
    if-eqz v14, :cond_a

    .line 185
    .line 186
    invoke-virtual {v13}, Lcom/dsh/mobile/TaskKeepAliveService$SessionState;->getPending()Ljava/lang/String;

    .line 187
    .line 188
    .line 189
    move-result-object v13

    .line 190
    if-nez v13, :cond_a

    .line 191
    .line 192
    goto :goto_6

    .line 193
    :cond_b
    move-object v11, v12

    .line 194
    :goto_6
    check-cast v11, Lcom/dsh/mobile/TaskKeepAliveService$SessionState;

    .line 195
    .line 196
    if-eqz v11, :cond_c

    .line 197
    .line 198
    invoke-virtual {v11}, Lcom/dsh/mobile/TaskKeepAliveService$SessionState;->getTitle()Ljava/lang/String;

    .line 199
    .line 200
    .line 201
    move-result-object v10

    .line 202
    if-eqz v10, :cond_c

    .line 203
    .line 204
    invoke-static {v10}, Lrq2;->R(Ljava/lang/CharSequence;)Ljava/lang/CharSequence;

    .line 205
    .line 206
    .line 207
    move-result-object v10

    .line 208
    invoke-virtual {v10}, Ljava/lang/Object;->toString()Ljava/lang/String;

    .line 209
    .line 210
    .line 211
    move-result-object v10

    .line 212
    goto :goto_7

    .line 213
    :cond_c
    move-object v10, v12

    .line 214
    :goto_7
    const-string v11, ""

    .line 215
    .line 216
    if-nez v10, :cond_d

    .line 217
    .line 218
    move-object v10, v11

    .line 219
    :cond_d
    iget-object v13, v0, Lcom/dsh/mobile/TaskKeepAliveService;->states:Ljava/util/Map;

    .line 220
    .line 221
    invoke-interface {v13}, Ljava/util/Map;->values()Ljava/util/Collection;

    .line 222
    .line 223
    .line 224
    move-result-object v13

    .line 225
    invoke-interface {v13}, Ljava/lang/Iterable;->iterator()Ljava/util/Iterator;

    .line 226
    .line 227
    .line 228
    move-result-object v13

    .line 229
    :cond_e
    invoke-interface {v13}, Ljava/util/Iterator;->hasNext()Z

    .line 230
    .line 231
    .line 232
    move-result v14

    .line 233
    if-eqz v14, :cond_f

    .line 234
    .line 235
    invoke-interface {v13}, Ljava/util/Iterator;->next()Ljava/lang/Object;

    .line 236
    .line 237
    .line 238
    move-result-object v14

    .line 239
    move-object v15, v14

    .line 240
    check-cast v15, Lcom/dsh/mobile/TaskKeepAliveService$SessionState;

    .line 241
    .line 242
    invoke-virtual {v15}, Lcom/dsh/mobile/TaskKeepAliveService$SessionState;->getPending()Ljava/lang/String;

    .line 243
    .line 244
    .line 245
    move-result-object v15

    .line 246
    if-eqz v15, :cond_e

    .line 247
    .line 248
    goto :goto_8

    .line 249
    :cond_f
    move-object v14, v12

    .line 250
    :goto_8
    check-cast v14, Lcom/dsh/mobile/TaskKeepAliveService$SessionState;

    .line 251
    .line 252
    if-eqz v14, :cond_10

    .line 253
    .line 254
    invoke-virtual {v14}, Lcom/dsh/mobile/TaskKeepAliveService$SessionState;->getTitle()Ljava/lang/String;

    .line 255
    .line 256
    .line 257
    move-result-object v13

    .line 258
    if-eqz v13, :cond_10

    .line 259
    .line 260
    invoke-static {v13}, Lrq2;->R(Ljava/lang/CharSequence;)Ljava/lang/CharSequence;

    .line 261
    .line 262
    .line 263
    move-result-object v12

    .line 264
    invoke-virtual {v12}, Ljava/lang/Object;->toString()Ljava/lang/String;

    .line 265
    .line 266
    .line 267
    move-result-object v12

    .line 268
    :cond_10
    if-eqz v12, :cond_11

    .line 269
    .line 270
    move-object v11, v12

    .line 271
    :cond_11
    iget-object v12, v0, Lcom/dsh/mobile/TaskKeepAliveService;->states:Ljava/util/Map;

    .line 272
    .line 273
    invoke-interface {v12}, Ljava/util/Map;->values()Ljava/util/Collection;

    .line 274
    .line 275
    .line 276
    move-result-object v12

    .line 277
    new-instance v13, Ljava/util/ArrayList;

    .line 278
    .line 279
    invoke-direct {v13}, Ljava/util/ArrayList;-><init>()V

    .line 280
    .line 281
    .line 282
    invoke-interface {v12}, Ljava/lang/Iterable;->iterator()Ljava/util/Iterator;

    .line 283
    .line 284
    .line 285
    move-result-object v12

    .line 286
    :cond_12
    :goto_9
    invoke-interface {v12}, Ljava/util/Iterator;->hasNext()Z

    .line 287
    .line 288
    .line 289
    move-result v14

    .line 290
    if-eqz v14, :cond_14

    .line 291
    .line 292
    invoke-interface {v12}, Ljava/util/Iterator;->next()Ljava/lang/Object;

    .line 293
    .line 294
    .line 295
    move-result-object v14

    .line 296
    move-object v15, v14

    .line 297
    check-cast v15, Lcom/dsh/mobile/TaskKeepAliveService$SessionState;

    .line 298
    .line 299
    invoke-virtual {v15}, Lcom/dsh/mobile/TaskKeepAliveService$SessionState;->getRunning()Z

    .line 300
    .line 301
    .line 302
    move-result v16

    .line 303
    if-nez v16, :cond_13

    .line 304
    .line 305
    invoke-virtual {v15}, Lcom/dsh/mobile/TaskKeepAliveService$SessionState;->getPending()Ljava/lang/String;

    .line 306
    .line 307
    .line 308
    move-result-object v15

    .line 309
    if-eqz v15, :cond_12

    .line 310
    .line 311
    :cond_13
    invoke-virtual {v13, v14}, Ljava/util/ArrayList;->add(Ljava/lang/Object;)Z

    .line 312
    .line 313
    .line 314
    goto :goto_9

    .line 315
    :cond_14
    new-instance v12, Ljava/util/ArrayList;

    .line 316
    .line 317
    const/16 v14, 0xa

    .line 318
    .line 319
    invoke-static {v13, v14}, Lr20;->m(Ljava/lang/Iterable;I)I

    .line 320
    .line 321
    .line 322
    move-result v15

    .line 323
    invoke-direct {v12, v15}, Ljava/util/ArrayList;-><init>(I)V

    .line 324
    .line 325
    .line 326
    invoke-virtual {v13}, Ljava/util/ArrayList;->size()I

    .line 327
    .line 328
    .line 329
    move-result v15

    .line 330
    const/4 v8, 0x0

    .line 331
    :goto_a
    if-ge v8, v15, :cond_15

    .line 332
    .line 333
    invoke-virtual {v13, v8}, Ljava/util/ArrayList;->get(I)Ljava/lang/Object;

    .line 334
    .line 335
    .line 336
    move-result-object v16

    .line 337
    add-int/lit8 v8, v8, 0x1

    .line 338
    .line 339
    check-cast v16, Lcom/dsh/mobile/TaskKeepAliveService$SessionState;

    .line 340
    .line 341
    invoke-virtual/range {v16 .. v16}, Lcom/dsh/mobile/TaskKeepAliveService$SessionState;->getTitle()Ljava/lang/String;

    .line 342
    .line 343
    .line 344
    move-result-object v16

    .line 345
    invoke-static/range {v16 .. v16}, Lrq2;->R(Ljava/lang/CharSequence;)Ljava/lang/CharSequence;

    .line 346
    .line 347
    .line 348
    move-result-object v16

    .line 349
    invoke-virtual/range {v16 .. v16}, Ljava/lang/Object;->toString()Ljava/lang/String;

    .line 350
    .line 351
    .line 352
    move-result-object v6

    .line 353
    invoke-virtual {v12, v6}, Ljava/util/ArrayList;->add(Ljava/lang/Object;)Z

    .line 354
    .line 355
    .line 356
    goto :goto_a

    .line 357
    :cond_15
    new-instance v6, Ljava/util/ArrayList;

    .line 358
    .line 359
    invoke-direct {v6}, Ljava/util/ArrayList;-><init>()V

    .line 360
    .line 361
    .line 362
    invoke-virtual {v12}, Ljava/util/ArrayList;->size()I

    .line 363
    .line 364
    .line 365
    move-result v7

    .line 366
    const/4 v8, 0x0

    .line 367
    :cond_16
    :goto_b
    if-ge v8, v7, :cond_17

    .line 368
    .line 369
    invoke-virtual {v12, v8}, Ljava/util/ArrayList;->get(I)Ljava/lang/Object;

    .line 370
    .line 371
    .line 372
    move-result-object v13

    .line 373
    add-int/lit8 v8, v8, 0x1

    .line 374
    .line 375
    move-object v15, v13

    .line 376
    check-cast v15, Ljava/lang/String;

    .line 377
    .line 378
    invoke-virtual {v15}, Ljava/lang/String;->length()I

    .line 379
    .line 380
    .line 381
    move-result v15

    .line 382
    if-lez v15, :cond_16

    .line 383
    .line 384
    invoke-virtual {v6, v13}, Ljava/util/ArrayList;->add(Ljava/lang/Object;)Z

    .line 385
    .line 386
    .line 387
    goto :goto_b

    .line 388
    :cond_17
    sget-object v7, Lcom/dsh/mobile/TaskKeepAliveService;->liveRunningTitle:Ljava/lang/String;

    .line 389
    .line 390
    invoke-virtual {v10, v7}, Ljava/lang/Object;->equals(Ljava/lang/Object;)Z

    .line 391
    .line 392
    .line 393
    move-result v7

    .line 394
    if-eqz v7, :cond_18

    .line 395
    .line 396
    sget-object v7, Lcom/dsh/mobile/TaskKeepAliveService;->livePendingTitle:Ljava/lang/String;

    .line 397
    .line 398
    invoke-virtual {v11, v7}, Ljava/lang/Object;->equals(Ljava/lang/Object;)Z

    .line 399
    .line 400
    .line 401
    move-result v7

    .line 402
    if-eqz v7, :cond_18

    .line 403
    .line 404
    sget-object v7, Lcom/dsh/mobile/TaskKeepAliveService;->liveTitleList:Ljava/util/List;

    .line 405
    .line 406
    invoke-virtual {v6, v7}, Ljava/lang/Object;->equals(Ljava/lang/Object;)Z

    .line 407
    .line 408
    .line 409
    move-result v7

    .line 410
    if-eqz v7, :cond_18

    .line 411
    .line 412
    const/4 v7, 0x0

    .line 413
    goto :goto_c

    .line 414
    :cond_18
    const/4 v7, 0x1

    .line 415
    :goto_c
    invoke-static {}, Ljava/lang/System;->currentTimeMillis()J

    .line 416
    .line 417
    .line 418
    move-result-wide v12

    .line 419
    sget v8, Lcom/dsh/mobile/TaskKeepAliveService;->liveStageIndex:I

    .line 420
    .line 421
    sget v15, Lcom/dsh/mobile/TaskKeepAliveService;->liveStageTotal:I

    .line 422
    .line 423
    sget-object v2, Lcom/dsh/mobile/TaskKeepAliveService;->liveConnectionKind:Ljava/lang/String;

    .line 424
    .line 425
    move/from16 v17, v15

    .line 426
    .line 427
    sget-wide v14, Lcom/dsh/mobile/TaskKeepAliveService;->liveDisconnectedAt:J

    .line 428
    .line 429
    move/from16 v18, v5

    .line 430
    .line 431
    sget-object v5, Lcom/dsh/mobile/TaskKeepAliveService;->liveDisconnectWord:Ljava/lang/String;

    .line 432
    .line 433
    move-object/from16 v19, v6

    .line 434
    .line 435
    new-instance v6, Ljava/lang/StringBuilder;

    .line 436
    .line 437
    invoke-direct {v6}, Ljava/lang/StringBuilder;-><init>()V

    .line 438
    .line 439
    .line 440
    invoke-virtual {v6, v8}, Ljava/lang/StringBuilder;->append(I)Ljava/lang/StringBuilder;

    .line 441
    .line 442
    .line 443
    const-string v8, "/"

    .line 444
    .line 445
    invoke-virtual {v6, v8}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 446
    .line 447
    .line 448
    move/from16 v8, v17

    .line 449
    .line 450
    invoke-virtual {v6, v8}, Ljava/lang/StringBuilder;->append(I)Ljava/lang/StringBuilder;

    .line 451
    .line 452
    .line 453
    const-string v8, "|"

    .line 454
    .line 455
    invoke-virtual {v6, v8}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 456
    .line 457
    .line 458
    invoke-virtual {v6, v2}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 459
    .line 460
    .line 461
    invoke-virtual {v6, v8}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 462
    .line 463
    .line 464
    invoke-virtual {v6, v14, v15}, Ljava/lang/StringBuilder;->append(J)Ljava/lang/StringBuilder;

    .line 465
    .line 466
    .line 467
    invoke-virtual {v6, v8}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 468
    .line 469
    .line 470
    invoke-virtual {v6, v5}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 471
    .line 472
    .line 473
    invoke-virtual {v6}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    .line 474
    .line 475
    .line 476
    move-result-object v2

    .line 477
    iget-object v5, v0, Lcom/dsh/mobile/TaskKeepAliveService;->liveExtrasSignature:Ljava/lang/String;

    .line 478
    .line 479
    invoke-virtual {v2, v5}, Ljava/lang/Object;->equals(Ljava/lang/Object;)Z

    .line 480
    .line 481
    .line 482
    move-result v5

    .line 483
    iget-object v6, v0, Lcom/dsh/mobile/TaskKeepAliveService;->locallyReadFailureAt:Ljava/util/Map;

    .line 484
    .line 485
    invoke-interface {v6}, Ljava/util/Map;->keySet()Ljava/util/Set;

    .line 486
    .line 487
    .line 488
    move-result-object v6

    .line 489
    iget-object v8, v0, Lcom/dsh/mobile/TaskKeepAliveService;->states:Ljava/util/Map;

    .line 490
    .line 491
    invoke-interface {v8}, Ljava/util/Map;->keySet()Ljava/util/Set;

    .line 492
    .line 493
    .line 494
    move-result-object v8

    .line 495
    invoke-interface {v6, v8}, Ljava/util/Set;->retainAll(Ljava/util/Collection;)Z

    .line 496
    .line 497
    .line 498
    iget-object v6, v0, Lcom/dsh/mobile/TaskKeepAliveService;->states:Ljava/util/Map;

    .line 499
    .line 500
    invoke-interface {v6}, Ljava/util/Map;->entrySet()Ljava/util/Set;

    .line 501
    .line 502
    .line 503
    move-result-object v6

    .line 504
    new-instance v8, Ljava/util/ArrayList;

    .line 505
    .line 506
    invoke-direct {v8}, Ljava/util/ArrayList;-><init>()V

    .line 507
    .line 508
    .line 509
    invoke-interface {v6}, Ljava/lang/Iterable;->iterator()Ljava/util/Iterator;

    .line 510
    .line 511
    .line 512
    move-result-object v6

    .line 513
    :goto_d
    invoke-interface {v6}, Ljava/util/Iterator;->hasNext()Z

    .line 514
    .line 515
    .line 516
    move-result v14

    .line 517
    if-eqz v14, :cond_1b

    .line 518
    .line 519
    invoke-interface {v6}, Ljava/util/Iterator;->next()Ljava/lang/Object;

    .line 520
    .line 521
    .line 522
    move-result-object v14

    .line 523
    move-object v15, v14

    .line 524
    check-cast v15, Ljava/util/Map$Entry;

    .line 525
    .line 526
    invoke-interface {v15}, Ljava/util/Map$Entry;->getKey()Ljava/lang/Object;

    .line 527
    .line 528
    .line 529
    move-result-object v17

    .line 530
    move/from16 v20, v5

    .line 531
    .line 532
    move-object/from16 v5, v17

    .line 533
    .line 534
    check-cast v5, Ljava/lang/String;

    .line 535
    .line 536
    invoke-interface {v15}, Ljava/util/Map$Entry;->getValue()Ljava/lang/Object;

    .line 537
    .line 538
    .line 539
    move-result-object v15

    .line 540
    check-cast v15, Lcom/dsh/mobile/TaskKeepAliveService$SessionState;

    .line 541
    .line 542
    invoke-virtual {v15}, Lcom/dsh/mobile/TaskKeepAliveService$SessionState;->getFailureAt()J

    .line 543
    .line 544
    .line 545
    move-result-wide v21

    .line 546
    move-object/from16 v17, v6

    .line 547
    .line 548
    iget-object v6, v0, Lcom/dsh/mobile/TaskKeepAliveService;->locallyReadFailureAt:Ljava/util/Map;

    .line 549
    .line 550
    invoke-interface {v6, v5}, Ljava/util/Map;->get(Ljava/lang/Object;)Ljava/lang/Object;

    .line 551
    .line 552
    .line 553
    move-result-object v5

    .line 554
    check-cast v5, Ljava/lang/Long;

    .line 555
    .line 556
    if-eqz v5, :cond_19

    .line 557
    .line 558
    invoke-virtual {v5}, Ljava/lang/Long;->longValue()J

    .line 559
    .line 560
    .line 561
    move-result-wide v5

    .line 562
    goto :goto_e

    .line 563
    :cond_19
    const-wide/16 v5, 0x0

    .line 564
    .line 565
    :goto_e
    cmp-long v5, v21, v5

    .line 566
    .line 567
    if-lez v5, :cond_1a

    .line 568
    .line 569
    invoke-virtual {v15}, Lcom/dsh/mobile/TaskKeepAliveService$SessionState;->getRunning()Z

    .line 570
    .line 571
    .line 572
    move-result v5

    .line 573
    if-nez v5, :cond_1a

    .line 574
    .line 575
    invoke-virtual {v15}, Lcom/dsh/mobile/TaskKeepAliveService$SessionState;->getPending()Ljava/lang/String;

    .line 576
    .line 577
    .line 578
    move-result-object v5

    .line 579
    if-nez v5, :cond_1a

    .line 580
    .line 581
    invoke-virtual {v8, v14}, Ljava/util/ArrayList;->add(Ljava/lang/Object;)Z

    .line 582
    .line 583
    .line 584
    :cond_1a
    move-object/from16 v6, v17

    .line 585
    .line 586
    move/from16 v5, v20

    .line 587
    .line 588
    goto :goto_d

    .line 589
    :cond_1b
    move/from16 v20, v5

    .line 590
    .line 591
    new-instance v5, Ljava/util/ArrayList;

    .line 592
    .line 593
    const/16 v6, 0xa

    .line 594
    .line 595
    invoke-static {v8, v6}, Lr20;->m(Ljava/lang/Iterable;I)I

    .line 596
    .line 597
    .line 598
    move-result v6

    .line 599
    invoke-direct {v5, v6}, Ljava/util/ArrayList;-><init>(I)V

    .line 600
    .line 601
    .line 602
    invoke-virtual {v8}, Ljava/util/ArrayList;->size()I

    .line 603
    .line 604
    .line 605
    move-result v6

    .line 606
    const/4 v14, 0x0

    .line 607
    :goto_f
    if-ge v14, v6, :cond_1c

    .line 608
    .line 609
    invoke-virtual {v8, v14}, Ljava/util/ArrayList;->get(I)Ljava/lang/Object;

    .line 610
    .line 611
    .line 612
    move-result-object v15

    .line 613
    add-int/lit8 v14, v14, 0x1

    .line 614
    .line 615
    check-cast v15, Ljava/util/Map$Entry;

    .line 616
    .line 617
    invoke-interface {v15}, Ljava/util/Map$Entry;->getValue()Ljava/lang/Object;

    .line 618
    .line 619
    .line 620
    move-result-object v15

    .line 621
    check-cast v15, Lcom/dsh/mobile/TaskKeepAliveService$SessionState;

    .line 622
    .line 623
    invoke-virtual {v15}, Lcom/dsh/mobile/TaskKeepAliveService$SessionState;->getFailureAt()J

    .line 624
    .line 625
    .line 626
    move-result-wide v21

    .line 627
    const-wide/32 v23, 0x927c0

    .line 628
    .line 629
    .line 630
    add-long v21, v21, v23

    .line 631
    .line 632
    invoke-static/range {v21 .. v22}, Ljava/lang/Long;->valueOf(J)Ljava/lang/Long;

    .line 633
    .line 634
    .line 635
    move-result-object v15

    .line 636
    invoke-virtual {v5, v15}, Ljava/util/ArrayList;->add(Ljava/lang/Object;)Z

    .line 637
    .line 638
    .line 639
    goto :goto_f

    .line 640
    :cond_1c
    new-instance v6, Ljava/util/ArrayList;

    .line 641
    .line 642
    invoke-direct {v6}, Ljava/util/ArrayList;-><init>()V

    .line 643
    .line 644
    .line 645
    invoke-virtual {v5}, Ljava/util/ArrayList;->size()I

    .line 646
    .line 647
    .line 648
    move-result v8

    .line 649
    const/4 v14, 0x0

    .line 650
    :cond_1d
    :goto_10
    if-ge v14, v8, :cond_1e

    .line 651
    .line 652
    invoke-virtual {v5, v14}, Ljava/util/ArrayList;->get(I)Ljava/lang/Object;

    .line 653
    .line 654
    .line 655
    move-result-object v15

    .line 656
    add-int/lit8 v14, v14, 0x1

    .line 657
    .line 658
    move-object/from16 v17, v15

    .line 659
    .line 660
    check-cast v17, Ljava/lang/Number;

    .line 661
    .line 662
    invoke-virtual/range {v17 .. v17}, Ljava/lang/Number;->longValue()J

    .line 663
    .line 664
    .line 665
    move-result-wide v21

    .line 666
    cmp-long v17, v21, v12

    .line 667
    .line 668
    if-lez v17, :cond_1d

    .line 669
    .line 670
    invoke-virtual {v6, v15}, Ljava/util/ArrayList;->add(Ljava/lang/Object;)Z

    .line 671
    .line 672
    .line 673
    goto :goto_10

    .line 674
    :cond_1e
    invoke-static {v6}, Lp20;->I(Ljava/util/ArrayList;)Ljava/lang/Comparable;

    .line 675
    .line 676
    .line 677
    move-result-object v5

    .line 678
    check-cast v5, Ljava/lang/Long;

    .line 679
    .line 680
    if-eqz v5, :cond_1f

    .line 681
    .line 682
    invoke-virtual {v5}, Ljava/lang/Long;->longValue()J

    .line 683
    .line 684
    .line 685
    move-result-wide v5

    .line 686
    goto :goto_11

    .line 687
    :cond_1f
    const-wide/16 v5, 0x0

    .line 688
    .line 689
    :goto_11
    cmp-long v8, v5, v12

    .line 690
    .line 691
    if-lez v8, :cond_20

    .line 692
    .line 693
    const/4 v14, 0x1

    .line 694
    goto :goto_12

    .line 695
    :cond_20
    const/4 v14, 0x0

    .line 696
    :goto_12
    sget-boolean v15, Lcom/dsh/mobile/TaskKeepAliveService;->liveHasFailure:Z

    .line 697
    .line 698
    if-eq v14, v15, :cond_21

    .line 699
    .line 700
    const/4 v15, 0x1

    .line 701
    goto :goto_13

    .line 702
    :cond_21
    const/4 v15, 0x0

    .line 703
    :goto_13
    sput-boolean v14, Lcom/dsh/mobile/TaskKeepAliveService;->liveHasFailure:Z

    .line 704
    .line 705
    move/from16 p2, v7

    .line 706
    .line 707
    move/from16 v17, v8

    .line 708
    .line 709
    iget-wide v7, v0, Lcom/dsh/mobile/TaskKeepAliveService;->liveFailureExpiresAt:J

    .line 710
    .line 711
    cmp-long v7, v5, v7

    .line 712
    .line 713
    if-eqz v7, :cond_22

    .line 714
    .line 715
    iput-wide v5, v0, Lcom/dsh/mobile/TaskKeepAliveService;->liveFailureExpiresAt:J

    .line 716
    .line 717
    if-lez v17, :cond_22

    .line 718
    .line 719
    iget-object v7, v0, Lcom/dsh/mobile/TaskKeepAliveService;->handler:Landroid/os/Handler;

    .line 720
    .line 721
    new-instance v8, Lrv2;

    .line 722
    .line 723
    move/from16 v17, v9

    .line 724
    .line 725
    const/4 v9, 0x0

    .line 726
    invoke-direct {v8, v0, v5, v6, v9}, Lrv2;-><init>(Lcom/dsh/mobile/TaskKeepAliveService;JB)V

    .line 727
    .line 728
    .line 729
    sub-long/2addr v5, v12

    .line 730
    invoke-virtual {v7, v8, v5, v6}, Landroid/os/Handler;->postDelayed(Ljava/lang/Runnable;J)Z

    .line 731
    .line 732
    .line 733
    goto :goto_14

    .line 734
    :cond_22
    move/from16 v17, v9

    .line 735
    .line 736
    :goto_14
    iget-boolean v5, v0, Lcom/dsh/mobile/TaskKeepAliveService;->liveFinishedFailed:Z

    .line 737
    .line 738
    if-eqz v5, :cond_23

    .line 739
    .line 740
    if-nez v14, :cond_23

    .line 741
    .line 742
    const-wide/16 v5, 0x0

    .line 743
    .line 744
    iput-wide v5, v0, Lcom/dsh/mobile/TaskKeepAliveService;->liveFinishedAt:J

    .line 745
    .line 746
    :cond_23
    iget-object v5, v0, Lcom/dsh/mobile/TaskKeepAliveService;->states:Ljava/util/Map;

    .line 747
    .line 748
    new-instance v6, Ljava/util/LinkedHashMap;

    .line 749
    .line 750
    invoke-direct {v6}, Ljava/util/LinkedHashMap;-><init>()V

    .line 751
    .line 752
    .line 753
    invoke-interface {v5}, Ljava/util/Map;->entrySet()Ljava/util/Set;

    .line 754
    .line 755
    .line 756
    move-result-object v5

    .line 757
    invoke-interface {v5}, Ljava/util/Set;->iterator()Ljava/util/Iterator;

    .line 758
    .line 759
    .line 760
    move-result-object v5

    .line 761
    :cond_24
    :goto_15
    invoke-interface {v5}, Ljava/util/Iterator;->hasNext()Z

    .line 762
    .line 763
    .line 764
    move-result v7

    .line 765
    if-eqz v7, :cond_26

    .line 766
    .line 767
    invoke-interface {v5}, Ljava/util/Iterator;->next()Ljava/lang/Object;

    .line 768
    .line 769
    .line 770
    move-result-object v7

    .line 771
    check-cast v7, Ljava/util/Map$Entry;

    .line 772
    .line 773
    invoke-interface {v7}, Ljava/util/Map$Entry;->getValue()Ljava/lang/Object;

    .line 774
    .line 775
    .line 776
    move-result-object v8

    .line 777
    check-cast v8, Lcom/dsh/mobile/TaskKeepAliveService$SessionState;

    .line 778
    .line 779
    invoke-virtual {v8}, Lcom/dsh/mobile/TaskKeepAliveService$SessionState;->getRunning()Z

    .line 780
    .line 781
    .line 782
    move-result v9

    .line 783
    if-nez v9, :cond_25

    .line 784
    .line 785
    invoke-virtual {v8}, Lcom/dsh/mobile/TaskKeepAliveService$SessionState;->getPending()Ljava/lang/String;

    .line 786
    .line 787
    .line 788
    move-result-object v8

    .line 789
    if-eqz v8, :cond_24

    .line 790
    .line 791
    :cond_25
    invoke-interface {v7}, Ljava/util/Map$Entry;->getKey()Ljava/lang/Object;

    .line 792
    .line 793
    .line 794
    move-result-object v8

    .line 795
    invoke-interface {v7}, Ljava/util/Map$Entry;->getValue()Ljava/lang/Object;

    .line 796
    .line 797
    .line 798
    move-result-object v7

    .line 799
    invoke-virtual {v6, v8, v7}, Ljava/util/AbstractMap;->put(Ljava/lang/Object;Ljava/lang/Object;)Ljava/lang/Object;

    .line 800
    .line 801
    .line 802
    goto :goto_15

    .line 803
    :cond_26
    invoke-virtual {v6}, Ljava/util/LinkedHashMap;->keySet()Ljava/util/Set;

    .line 804
    .line 805
    .line 806
    move-result-object v5

    .line 807
    add-int v6, v3, v4

    .line 808
    .line 809
    if-lez v6, :cond_28

    .line 810
    .line 811
    iget-object v7, v0, Lcom/dsh/mobile/TaskKeepAliveService;->liveActiveKeys:Ljava/util/Set;

    .line 812
    .line 813
    invoke-static {v5, v7}, Lwk2;->h(Ljava/util/Set;Ljava/lang/Iterable;)Ljava/util/Set;

    .line 814
    .line 815
    .line 816
    move-result-object v7

    .line 817
    invoke-interface {v7}, Ljava/util/Set;->iterator()Ljava/util/Iterator;

    .line 818
    .line 819
    .line 820
    move-result-object v7

    .line 821
    :goto_16
    invoke-interface {v7}, Ljava/util/Iterator;->hasNext()Z

    .line 822
    .line 823
    .line 824
    move-result v8

    .line 825
    if-eqz v8, :cond_27

    .line 826
    .line 827
    invoke-interface {v7}, Ljava/util/Iterator;->next()Ljava/lang/Object;

    .line 828
    .line 829
    .line 830
    move-result-object v8

    .line 831
    check-cast v8, Ljava/lang/String;

    .line 832
    .line 833
    iget-object v9, v0, Lcom/dsh/mobile/TaskKeepAliveService;->liveBusyStartedAt:Ljava/util/Map;

    .line 834
    .line 835
    invoke-static {}, Ljava/lang/System;->currentTimeMillis()J

    .line 836
    .line 837
    .line 838
    move-result-wide v12

    .line 839
    invoke-static {v12, v13}, Ljava/lang/Long;->valueOf(J)Ljava/lang/Long;

    .line 840
    .line 841
    .line 842
    move-result-object v12

    .line 843
    invoke-interface {v9, v8, v12}, Ljava/util/Map;->put(Ljava/lang/Object;Ljava/lang/Object;)Ljava/lang/Object;

    .line 844
    .line 845
    .line 846
    goto :goto_16

    .line 847
    :cond_27
    iget-object v7, v0, Lcom/dsh/mobile/TaskKeepAliveService;->liveBusyKeys:Ljava/util/Set;

    .line 848
    .line 849
    invoke-static {v7, v5}, Lwk2;->i(Ljava/util/Set;Ljava/lang/Iterable;)Ljava/util/LinkedHashSet;

    .line 850
    .line 851
    .line 852
    move-result-object v7

    .line 853
    iput-object v7, v0, Lcom/dsh/mobile/TaskKeepAliveService;->liveBusyKeys:Ljava/util/Set;

    .line 854
    .line 855
    :cond_28
    if-gtz v6, :cond_29

    .line 856
    .line 857
    move-object v5, v1

    .line 858
    :cond_29
    iput-object v5, v0, Lcom/dsh/mobile/TaskKeepAliveService;->liveActiveKeys:Ljava/util/Set;

    .line 859
    .line 860
    if-nez p3, :cond_2a

    .line 861
    .line 862
    if-nez p2, :cond_2a

    .line 863
    .line 864
    if-eqz v20, :cond_2a

    .line 865
    .line 866
    if-nez v15, :cond_2a

    .line 867
    .line 868
    if-nez v17, :cond_2a

    .line 869
    .line 870
    sget v5, Lcom/dsh/mobile/TaskKeepAliveService;->shownRunningCount:I

    .line 871
    .line 872
    if-ne v3, v5, :cond_2a

    .line 873
    .line 874
    sget v5, Lcom/dsh/mobile/TaskKeepAliveService;->shownPendingCount:I

    .line 875
    .line 876
    if-ne v4, v5, :cond_2a

    .line 877
    .line 878
    return-void

    .line 879
    :cond_2a
    iput-object v2, v0, Lcom/dsh/mobile/TaskKeepAliveService;->liveExtrasSignature:Ljava/lang/String;

    .line 880
    .line 881
    sput-object v10, Lcom/dsh/mobile/TaskKeepAliveService;->liveRunningTitle:Ljava/lang/String;

    .line 882
    .line 883
    sput-object v11, Lcom/dsh/mobile/TaskKeepAliveService;->livePendingTitle:Ljava/lang/String;

    .line 884
    .line 885
    sput-object v19, Lcom/dsh/mobile/TaskKeepAliveService;->liveTitleList:Ljava/util/List;

    .line 886
    .line 887
    sput v3, Lcom/dsh/mobile/TaskKeepAliveService;->shownRunningCount:I

    .line 888
    .line 889
    sput v4, Lcom/dsh/mobile/TaskKeepAliveService;->shownPendingCount:I

    .line 890
    .line 891
    iput v3, v0, Lcom/dsh/mobile/TaskKeepAliveService;->lastRunningCount:I

    .line 892
    .line 893
    iput v4, v0, Lcom/dsh/mobile/TaskKeepAliveService;->lastPendingCount:I

    .line 894
    .line 895
    if-lez v6, :cond_2c

    .line 896
    .line 897
    iget-wide v1, v0, Lcom/dsh/mobile/TaskKeepAliveService;->liveStartedAt:J

    .line 898
    .line 899
    const-wide/16 v5, 0x0

    .line 900
    .line 901
    cmp-long v1, v1, v5

    .line 902
    .line 903
    if-nez v1, :cond_2b

    .line 904
    .line 905
    invoke-static {}, Ljava/lang/System;->currentTimeMillis()J

    .line 906
    .line 907
    .line 908
    move-result-wide v1

    .line 909
    iput-wide v1, v0, Lcom/dsh/mobile/TaskKeepAliveService;->liveStartedAt:J

    .line 910
    .line 911
    :cond_2b
    iput-wide v5, v0, Lcom/dsh/mobile/TaskKeepAliveService;->liveFinishedAt:J

    .line 912
    .line 913
    const/4 v9, 0x0

    .line 914
    iput-boolean v9, v0, Lcom/dsh/mobile/TaskKeepAliveService;->liveFinishedFailed:Z

    .line 915
    .line 916
    goto/16 :goto_1a

    .line 917
    .line 918
    :cond_2c
    const-wide/16 v5, 0x0

    .line 919
    .line 920
    const/4 v9, 0x0

    .line 921
    if-eqz v18, :cond_36

    .line 922
    .line 923
    iget-wide v7, v0, Lcom/dsh/mobile/TaskKeepAliveService;->liveStartedAt:J

    .line 924
    .line 925
    cmp-long v2, v7, v5

    .line 926
    .line 927
    if-eqz v2, :cond_35

    .line 928
    .line 929
    invoke-static {}, Ljava/lang/System;->currentTimeMillis()J

    .line 930
    .line 931
    .line 932
    move-result-wide v5

    .line 933
    iget-wide v7, v0, Lcom/dsh/mobile/TaskKeepAliveService;->liveStartedAt:J

    .line 934
    .line 935
    sub-long/2addr v5, v7

    .line 936
    iput-wide v5, v0, Lcom/dsh/mobile/TaskKeepAliveService;->liveFinishedElapsed:J

    .line 937
    .line 938
    iget-object v2, v0, Lcom/dsh/mobile/TaskKeepAliveService;->liveBusyKeys:Ljava/util/Set;

    .line 939
    .line 940
    new-instance v5, Ljava/util/ArrayList;

    .line 941
    .line 942
    invoke-direct {v5}, Ljava/util/ArrayList;-><init>()V

    .line 943
    .line 944
    .line 945
    invoke-interface {v2}, Ljava/lang/Iterable;->iterator()Ljava/util/Iterator;

    .line 946
    .line 947
    .line 948
    move-result-object v2

    .line 949
    :cond_2d
    :goto_17
    invoke-interface {v2}, Ljava/util/Iterator;->hasNext()Z

    .line 950
    .line 951
    .line 952
    move-result v6

    .line 953
    if-eqz v6, :cond_2e

    .line 954
    .line 955
    invoke-interface {v2}, Ljava/util/Iterator;->next()Ljava/lang/Object;

    .line 956
    .line 957
    .line 958
    move-result-object v6

    .line 959
    check-cast v6, Ljava/lang/String;

    .line 960
    .line 961
    iget-object v7, v0, Lcom/dsh/mobile/TaskKeepAliveService;->states:Ljava/util/Map;

    .line 962
    .line 963
    invoke-interface {v7, v6}, Ljava/util/Map;->get(Ljava/lang/Object;)Ljava/lang/Object;

    .line 964
    .line 965
    .line 966
    move-result-object v6

    .line 967
    check-cast v6, Lcom/dsh/mobile/TaskKeepAliveService$SessionState;

    .line 968
    .line 969
    if-eqz v6, :cond_2d

    .line 970
    .line 971
    invoke-virtual {v5, v6}, Ljava/util/ArrayList;->add(Ljava/lang/Object;)Z

    .line 972
    .line 973
    .line 974
    goto :goto_17

    .line 975
    :cond_2e
    invoke-virtual {v5}, Ljava/util/ArrayList;->isEmpty()Z

    .line 976
    .line 977
    .line 978
    move-result v2

    .line 979
    if-nez v2, :cond_30

    .line 980
    .line 981
    invoke-virtual {v5}, Ljava/util/ArrayList;->size()I

    .line 982
    .line 983
    .line 984
    move-result v2

    .line 985
    move v6, v9

    .line 986
    :cond_2f
    if-ge v6, v2, :cond_30

    .line 987
    .line 988
    invoke-virtual {v5, v6}, Ljava/util/ArrayList;->get(I)Ljava/lang/Object;

    .line 989
    .line 990
    .line 991
    move-result-object v7

    .line 992
    add-int/lit8 v6, v6, 0x1

    .line 993
    .line 994
    check-cast v7, Lcom/dsh/mobile/TaskKeepAliveService$SessionState;

    .line 995
    .line 996
    invoke-virtual {v7}, Lcom/dsh/mobile/TaskKeepAliveService$SessionState;->getLastStatus()Ljava/lang/String;

    .line 997
    .line 998
    .line 999
    move-result-object v7

    .line 1000
    const-string v8, "failed"

    .line 1001
    .line 1002
    invoke-static {v7, v8}, Lag1;->b(Ljava/lang/Object;Ljava/lang/Object;)Z

    .line 1003
    .line 1004
    .line 1005
    move-result v7

    .line 1006
    if-eqz v7, :cond_2f

    .line 1007
    .line 1008
    const/4 v2, 0x1

    .line 1009
    goto :goto_18

    .line 1010
    :cond_30
    move v2, v9

    .line 1011
    :goto_18
    iput-boolean v2, v0, Lcom/dsh/mobile/TaskKeepAliveService;->liveFinishedFailed:Z

    .line 1012
    .line 1013
    iget-object v2, v0, Lcom/dsh/mobile/TaskKeepAliveService;->liveBusyKeys:Ljava/util/Set;

    .line 1014
    .line 1015
    if-eqz v2, :cond_31

    .line 1016
    .line 1017
    invoke-interface {v2}, Ljava/util/Collection;->isEmpty()Z

    .line 1018
    .line 1019
    .line 1020
    move-result v5

    .line 1021
    if-nez v5, :cond_33

    .line 1022
    .line 1023
    :cond_31
    invoke-interface {v2}, Ljava/lang/Iterable;->iterator()Ljava/util/Iterator;

    .line 1024
    .line 1025
    .line 1026
    move-result-object v2

    .line 1027
    :cond_32
    invoke-interface {v2}, Ljava/util/Iterator;->hasNext()Z

    .line 1028
    .line 1029
    .line 1030
    move-result v5

    .line 1031
    if-eqz v5, :cond_33

    .line 1032
    .line 1033
    invoke-interface {v2}, Ljava/util/Iterator;->next()Ljava/lang/Object;

    .line 1034
    .line 1035
    .line 1036
    move-result-object v5

    .line 1037
    check-cast v5, Ljava/lang/String;

    .line 1038
    .line 1039
    iget-object v6, v0, Lcom/dsh/mobile/TaskKeepAliveService;->states:Ljava/util/Map;

    .line 1040
    .line 1041
    invoke-interface {v6, v5}, Ljava/util/Map;->get(Ljava/lang/Object;)Ljava/lang/Object;

    .line 1042
    .line 1043
    .line 1044
    move-result-object v6

    .line 1045
    check-cast v6, Lcom/dsh/mobile/TaskKeepAliveService$SessionState;

    .line 1046
    .line 1047
    if-eqz v6, :cond_32

    .line 1048
    .line 1049
    iget-object v7, v0, Lcom/dsh/mobile/TaskKeepAliveService;->liveBusyStartedAt:Ljava/util/Map;

    .line 1050
    .line 1051
    invoke-interface {v7, v5}, Ljava/util/Map;->get(Ljava/lang/Object;)Ljava/lang/Object;

    .line 1052
    .line 1053
    .line 1054
    move-result-object v5

    .line 1055
    check-cast v5, Ljava/lang/Long;

    .line 1056
    .line 1057
    if-eqz v5, :cond_32

    .line 1058
    .line 1059
    invoke-virtual {v5}, Ljava/lang/Long;->longValue()J

    .line 1060
    .line 1061
    .line 1062
    move-result-wide v7

    .line 1063
    invoke-virtual {v6}, Lcom/dsh/mobile/TaskKeepAliveService$SessionState;->getLastTurn()Ljava/lang/Long;

    .line 1064
    .line 1065
    .line 1066
    move-result-object v5

    .line 1067
    if-eqz v5, :cond_32

    .line 1068
    .line 1069
    invoke-virtual {v6}, Lcom/dsh/mobile/TaskKeepAliveService$SessionState;->getLastStatus()Ljava/lang/String;

    .line 1070
    .line 1071
    .line 1072
    move-result-object v5

    .line 1073
    const-string v9, "completed"

    .line 1074
    .line 1075
    invoke-static {v5, v9}, Lag1;->b(Ljava/lang/Object;Ljava/lang/Object;)Z

    .line 1076
    .line 1077
    .line 1078
    move-result v5

    .line 1079
    if-eqz v5, :cond_32

    .line 1080
    .line 1081
    invoke-virtual {v6}, Lcom/dsh/mobile/TaskKeepAliveService$SessionState;->getLastTurnEndedAt()J

    .line 1082
    .line 1083
    .line 1084
    move-result-wide v5

    .line 1085
    cmp-long v5, v5, v7

    .line 1086
    .line 1087
    if-lez v5, :cond_32

    .line 1088
    .line 1089
    goto :goto_19

    .line 1090
    :cond_33
    iget-boolean v2, v0, Lcom/dsh/mobile/TaskKeepAliveService;->liveFinishedFailed:Z

    .line 1091
    .line 1092
    if-eqz v2, :cond_34

    .line 1093
    .line 1094
    if-eqz v14, :cond_34

    .line 1095
    .line 1096
    :goto_19
    invoke-static {}, Ljava/lang/System;->currentTimeMillis()J

    .line 1097
    .line 1098
    .line 1099
    move-result-wide v5

    .line 1100
    iput-wide v5, v0, Lcom/dsh/mobile/TaskKeepAliveService;->liveFinishedAt:J

    .line 1101
    .line 1102
    invoke-direct {v0, v5, v6}, Lcom/dsh/mobile/TaskKeepAliveService;->scheduleFinishedRelease(J)V

    .line 1103
    .line 1104
    .line 1105
    :cond_34
    iput-object v1, v0, Lcom/dsh/mobile/TaskKeepAliveService;->liveBusyKeys:Ljava/util/Set;

    .line 1106
    .line 1107
    iget-object v1, v0, Lcom/dsh/mobile/TaskKeepAliveService;->liveBusyStartedAt:Ljava/util/Map;

    .line 1108
    .line 1109
    invoke-interface {v1}, Ljava/util/Map;->clear()V

    .line 1110
    .line 1111
    .line 1112
    :cond_35
    const-wide/16 v5, 0x0

    .line 1113
    .line 1114
    :cond_36
    iput-wide v5, v0, Lcom/dsh/mobile/TaskKeepAliveService;->liveStartedAt:J

    .line 1115
    .line 1116
    :goto_1a
    :try_start_0
    invoke-direct {v0, v3, v4}, Lcom/dsh/mobile/TaskKeepAliveService;->buildForegroundNotification(II)Landroid/app/Notification;

    .line 1117
    .line 1118
    .line 1119
    move-result-object v1

    .line 1120
    const-string v2, "notification"

    .line 1121
    .line 1122
    invoke-virtual {v0, v2}, Landroid/content/Context;->getSystemService(Ljava/lang/String;)Ljava/lang/Object;

    .line 1123
    .line 1124
    .line 1125
    move-result-object v2

    .line 1126
    invoke-virtual {v2}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 1127
    .line 1128
    .line 1129
    check-cast v2, Landroid/app/NotificationManager;

    .line 1130
    .line 1131
    const/16 v3, 0x4b1

    .line 1132
    .line 1133
    invoke-virtual {v2, v3, v1}, Landroid/app/NotificationManager;->notify(ILandroid/app/Notification;)V

    .line 1134
    .line 1135
    .line 1136
    invoke-direct {v0}, Lcom/dsh/mobile/TaskKeepAliveService;->verifyPromotion()V
    :try_end_0
    .catchall {:try_start_0 .. :try_end_0} :catchall_0

    .line 1137
    .line 1138
    .line 1139
    return-void

    .line 1140
    :catchall_0
    move-exception v0

    .line 1141
    invoke-virtual {v0}, Ljava/lang/Throwable;->getMessage()Ljava/lang/String;

    .line 1142
    .line 1143
    .line 1144
    move-result-object v0

    .line 1145
    const-string v1, "foreground notification update failed: "

    .line 1146
    .line 1147
    const-string v2, "DSH-TaskMonitor"

    .line 1148
    .line 1149
    invoke-static {v1, v0, v2}, Lc70;->u(Ljava/lang/String;Ljava/lang/String;Ljava/lang/String;)V

    .line 1150
    .line 1151
    .line 1152
    return-void
.end method

.method public static synthetic updateForegroundNotification$default(Lcom/dsh/mobile/TaskKeepAliveService;IIZILjava/lang/Object;)V
    .locals 1

    .line 1
    and-int/lit8 p5, p4, 0x2

    .line 2
    .line 3
    const/4 v0, 0x0

    .line 4
    if-eqz p5, :cond_0

    .line 5
    .line 6
    move p2, v0

    .line 7
    :cond_0
    and-int/lit8 p4, p4, 0x4

    .line 8
    .line 9
    if-eqz p4, :cond_1

    .line 10
    .line 11
    move p3, v0

    .line 12
    :cond_1
    invoke-direct {p0, p1, p2, p3}, Lcom/dsh/mobile/TaskKeepAliveService;->updateForegroundNotification(IIZ)V

    .line 13
    .line 14
    .line 15
    return-void
.end method

.method private static final updateForegroundNotification$lambda$9(Lcom/dsh/mobile/TaskKeepAliveService;J)V
    .locals 6

    .line 1
    iget-boolean v0, p0, Lcom/dsh/mobile/TaskKeepAliveService;->polling:Z

    .line 2
    .line 3
    if-eqz v0, :cond_0

    .line 4
    .line 5
    iget-wide v0, p0, Lcom/dsh/mobile/TaskKeepAliveService;->liveFailureExpiresAt:J

    .line 6
    .line 7
    cmp-long p1, v0, p1

    .line 8
    .line 9
    if-nez p1, :cond_0

    .line 10
    .line 11
    iget v1, p0, Lcom/dsh/mobile/TaskKeepAliveService;->lastRunningCount:I

    .line 12
    .line 13
    iget v2, p0, Lcom/dsh/mobile/TaskKeepAliveService;->lastPendingCount:I

    .line 14
    .line 15
    const/4 v4, 0x4

    .line 16
    const/4 v5, 0x0

    .line 17
    const/4 v3, 0x0

    .line 18
    move-object v0, p0

    .line 19
    invoke-static/range {v0 .. v5}, Lcom/dsh/mobile/TaskKeepAliveService;->updateForegroundNotification$default(Lcom/dsh/mobile/TaskKeepAliveService;IIZILjava/lang/Object;)V

    .line 20
    .line 21
    .line 22
    :cond_0
    return-void
.end method

.method public static synthetic v(Lcom/dsh/mobile/TaskKeepAliveService;Z)V
    .locals 0

    .line 1
    invoke-static {p0, p1}, Lcom/dsh/mobile/TaskKeepAliveService;->applyForeground$lambda$0(Lcom/dsh/mobile/TaskKeepAliveService;Z)V

    .line 2
    .line 3
    .line 4
    return-void
.end method

.method private final verifyPromotion()V
    .locals 4

    .line 1
    sget-object v0, Lcom/dsh/mobile/TaskKeepAliveService;->Companion:Lcom/dsh/mobile/TaskKeepAliveService$Companion;

    .line 2
    .line 3
    invoke-virtual {v0}, Lcom/dsh/mobile/TaskKeepAliveService$Companion;->liveUpdateSupported()Z

    .line 4
    .line 5
    .line 6
    move-result v0

    .line 7
    if-nez v0, :cond_0

    .line 8
    .line 9
    return-void

    .line 10
    :cond_0
    iget-object v0, p0, Lcom/dsh/mobile/TaskKeepAliveService;->handler:Landroid/os/Handler;

    .line 11
    .line 12
    new-instance v1, Lsv2;

    .line 13
    .line 14
    const/4 v2, 0x6

    .line 15
    invoke-direct {v1, p0, v2}, Lsv2;-><init>(Lcom/dsh/mobile/TaskKeepAliveService;B)V

    .line 16
    .line 17
    .line 18
    const-wide/16 v2, 0x258

    .line 19
    .line 20
    invoke-virtual {v0, v1, v2, v3}, Landroid/os/Handler;->postDelayed(Ljava/lang/Runnable;J)Z

    .line 21
    .line 22
    .line 23
    return-void
.end method

.method private static final verifyPromotion$lambda$0(Lcom/dsh/mobile/TaskKeepAliveService;)V
    .locals 7

    .line 1
    const/4 v0, 0x0

    .line 2
    :try_start_0
    const-string v1, "notification"

    .line 3
    .line 4
    invoke-virtual {p0, v1}, Landroid/content/Context;->getSystemService(Ljava/lang/String;)Ljava/lang/Object;

    .line 5
    .line 6
    .line 7
    move-result-object p0

    .line 8
    invoke-virtual {p0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 9
    .line 10
    .line 11
    check-cast p0, Landroid/app/NotificationManager;

    .line 12
    .line 13
    invoke-virtual {p0}, Landroid/app/NotificationManager;->getActiveNotifications()[Landroid/service/notification/StatusBarNotification;

    .line 14
    .line 15
    .line 16
    move-result-object p0

    .line 17
    invoke-virtual {p0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 18
    .line 19
    .line 20
    array-length v1, p0

    .line 21
    const/4 v2, 0x0

    .line 22
    move v3, v2

    .line 23
    :goto_0
    if-ge v3, v1, :cond_0

    .line 24
    .line 25
    aget-object v4, p0, v3

    .line 26
    .line 27
    invoke-virtual {v4}, Landroid/service/notification/StatusBarNotification;->getId()I

    .line 28
    .line 29
    .line 30
    move-result v5

    .line 31
    const/16 v6, 0x4b1

    .line 32
    .line 33
    if-eq v5, v6, :cond_1

    .line 34
    .line 35
    add-int/lit8 v3, v3, 0x1

    .line 36
    .line 37
    goto :goto_0

    .line 38
    :cond_0
    move-object v4, v0

    .line 39
    :cond_1
    if-eqz v4, :cond_3

    .line 40
    .line 41
    invoke-virtual {v4}, Landroid/service/notification/StatusBarNotification;->getNotification()Landroid/app/Notification;

    .line 42
    .line 43
    .line 44
    move-result-object p0

    .line 45
    if-eqz p0, :cond_3

    .line 46
    .line 47
    iget p0, p0, Landroid/app/Notification;->flags:I

    .line 48
    .line 49
    const/high16 v1, 0x40000

    .line 50
    .line 51
    and-int/2addr p0, v1

    .line 52
    if-eqz p0, :cond_2

    .line 53
    .line 54
    const/4 v2, 0x1

    .line 55
    :cond_2
    invoke-static {v2}, Ljava/lang/Boolean;->valueOf(Z)Ljava/lang/Boolean;

    .line 56
    .line 57
    .line 58
    move-result-object v0
    :try_end_0
    .catch Ljava/lang/Exception; {:try_start_0 .. :try_end_0} :catch_0

    .line 59
    :catch_0
    :cond_3
    if-eqz v0, :cond_4

    .line 60
    .line 61
    sget-object p0, Lcom/dsh/mobile/TaskKeepAliveService;->livePromoted:Ljava/lang/Boolean;

    .line 62
    .line 63
    invoke-virtual {v0, p0}, Ljava/lang/Object;->equals(Ljava/lang/Object;)Z

    .line 64
    .line 65
    .line 66
    move-result p0

    .line 67
    if-nez p0, :cond_4

    .line 68
    .line 69
    sput-object v0, Lcom/dsh/mobile/TaskKeepAliveService;->livePromoted:Ljava/lang/Boolean;

    .line 70
    .line 71
    new-instance p0, Ljava/lang/StringBuilder;

    .line 72
    .line 73
    const-string v1, "\u5b9e\u65f6\u66f4\u65b0 \u63d0\u5347="

    .line 74
    .line 75
    invoke-direct {p0, v1}, Ljava/lang/StringBuilder;-><init>(Ljava/lang/String;)V

    .line 76
    .line 77
    .line 78
    invoke-virtual {p0, v0}, Ljava/lang/StringBuilder;->append(Ljava/lang/Object;)Ljava/lang/StringBuilder;

    .line 79
    .line 80
    .line 81
    invoke-virtual {p0}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    .line 82
    .line 83
    .line 84
    move-result-object p0

    .line 85
    invoke-static {p0}, Lcom/dsh/mobile/TaskKeepAliveServiceKt;->access$notifyDebugNote(Ljava/lang/String;)V

    .line 86
    .line 87
    .line 88
    :cond_4
    return-void
.end method

.method public static synthetic w(Lpc2;Ljava/util/concurrent/CountDownLatch;Lcom/dsh/mobile/UploadOutcome;)Ln13;
    .locals 0

    .line 1
    invoke-static {p0, p1, p2}, Lcom/dsh/mobile/TaskKeepAliveService;->prepareOutboxContent$lambda$3(Lpc2;Ljava/util/concurrent/CountDownLatch;Lcom/dsh/mobile/UploadOutcome;)Ln13;

    .line 2
    .line 3
    .line 4
    move-result-object p0

    .line 5
    return-object p0
.end method

.method private final wakePoll()V
    .locals 2

    .line 1
    iget-boolean v0, p0, Lcom/dsh/mobile/TaskKeepAliveService;->polling:Z

    .line 2
    .line 3
    if-eqz v0, :cond_2

    .line 4
    .line 5
    iget-object v0, p0, Lcom/dsh/mobile/TaskKeepAliveService;->configs:Ljava/util/List;

    .line 6
    .line 7
    invoke-interface {v0}, Ljava/util/List;->isEmpty()Z

    .line 8
    .line 9
    .line 10
    move-result v0

    .line 11
    if-nez v0, :cond_2

    .line 12
    .line 13
    iget-boolean v0, p0, Lcom/dsh/mobile/TaskKeepAliveService;->pollInFlight:Z

    .line 14
    .line 15
    if-eqz v0, :cond_0

    .line 16
    .line 17
    const/4 v0, 0x1

    .line 18
    iput-boolean v0, p0, Lcom/dsh/mobile/TaskKeepAliveService;->pollAgainWhenDone:Z

    .line 19
    .line 20
    return-void

    .line 21
    :cond_0
    iget-object v0, p0, Lcom/dsh/mobile/TaskKeepAliveService;->scheduledPoll:Ljava/lang/Runnable;

    .line 22
    .line 23
    if-eqz v0, :cond_1

    .line 24
    .line 25
    iget-object v1, p0, Lcom/dsh/mobile/TaskKeepAliveService;->handler:Landroid/os/Handler;

    .line 26
    .line 27
    invoke-virtual {v1, v0}, Landroid/os/Handler;->removeCallbacks(Ljava/lang/Runnable;)V

    .line 28
    .line 29
    .line 30
    :cond_1
    const/4 v0, 0x0

    .line 31
    iput-object v0, p0, Lcom/dsh/mobile/TaskKeepAliveService;->scheduledPoll:Ljava/lang/Runnable;

    .line 32
    .line 33
    invoke-direct {p0}, Lcom/dsh/mobile/TaskKeepAliveService;->poll()V

    .line 34
    .line 35
    .line 36
    :cond_2
    return-void
.end method

.method private final writeWidgetSnapshot(II)V
    .locals 1

    .line 256
    invoke-direct {p0}, Lcom/dsh/mobile/TaskKeepAliveService;->clickTarget()Lcom/dsh/mobile/TaskKeepAliveService$ClickTarget;

    move-result-object v0

    invoke-direct {p0, p1, p2, v0}, Lcom/dsh/mobile/TaskKeepAliveService;->writeWidgetSnapshot(IILcom/dsh/mobile/TaskKeepAliveService$ClickTarget;)V

    return-void
.end method

.method private final writeWidgetSnapshot(IILcom/dsh/mobile/TaskKeepAliveService$ClickTarget;)V
    .locals 18

    .line 1
    move-object/from16 v1, p0

    .line 2
    .line 3
    const/4 v0, 0x0

    .line 4
    if-gez p1, :cond_0

    .line 5
    .line 6
    move v2, v0

    .line 7
    goto :goto_0

    .line 8
    :cond_0
    move/from16 v2, p1

    .line 9
    .line 10
    :goto_0
    if-gez p2, :cond_1

    .line 11
    .line 12
    move v3, v0

    .line 13
    goto :goto_1

    .line 14
    :cond_1
    move/from16 v3, p2

    .line 15
    .line 16
    :goto_1
    const/4 v4, 0x0

    .line 17
    if-eqz p3, :cond_2

    .line 18
    .line 19
    invoke-virtual/range {p3 .. p3}, Lcom/dsh/mobile/TaskKeepAliveService$ClickTarget;->getTitle()Ljava/lang/String;

    .line 20
    .line 21
    .line 22
    move-result-object v5

    .line 23
    goto :goto_2

    .line 24
    :cond_2
    move-object v5, v4

    .line 25
    :goto_2
    const-string v6, ""

    .line 26
    .line 27
    if-nez v5, :cond_3

    .line 28
    .line 29
    move-object v5, v6

    .line 30
    :cond_3
    invoke-static {v5}, Lrq2;->R(Ljava/lang/CharSequence;)Ljava/lang/CharSequence;

    .line 31
    .line 32
    .line 33
    move-result-object v5

    .line 34
    invoke-virtual {v5}, Ljava/lang/Object;->toString()Ljava/lang/String;

    .line 35
    .line 36
    .line 37
    move-result-object v5

    .line 38
    if-eqz p3, :cond_4

    .line 39
    .line 40
    invoke-virtual/range {p3 .. p3}, Lcom/dsh/mobile/TaskKeepAliveService$ClickTarget;->getDeviceId()Ljava/lang/String;

    .line 41
    .line 42
    .line 43
    move-result-object v7

    .line 44
    goto :goto_3

    .line 45
    :cond_4
    move-object v7, v4

    .line 46
    :goto_3
    if-nez v7, :cond_5

    .line 47
    .line 48
    move-object v7, v6

    .line 49
    :cond_5
    if-eqz p3, :cond_6

    .line 50
    .line 51
    invoke-virtual/range {p3 .. p3}, Lcom/dsh/mobile/TaskKeepAliveService$ClickTarget;->getSessionId()Ljava/lang/String;

    .line 52
    .line 53
    .line 54
    move-result-object v8

    .line 55
    goto :goto_4

    .line 56
    :cond_6
    move-object v8, v4

    .line 57
    :goto_4
    if-nez v8, :cond_7

    .line 58
    .line 59
    move-object v8, v6

    .line 60
    :cond_7
    sget-object v9, Lcom/dsh/mobile/TaskKeepAliveService;->liveReviewLine:Ljava/lang/String;

    .line 61
    .line 62
    sget-object v10, Lcom/dsh/mobile/TaskKeepAliveService;->Companion:Lcom/dsh/mobile/TaskKeepAliveService$Companion;

    .line 63
    .line 64
    invoke-virtual {v10, v1}, Lcom/dsh/mobile/TaskKeepAliveService$Companion;->l10n$com_dsh_mobile_app_directRelease(Landroid/content/Context;)Landroid/content/Context;

    .line 65
    .line 66
    .line 67
    move-result-object v11

    .line 68
    invoke-static {v10, v11}, Lcom/dsh/mobile/TaskKeepAliveService$Companion;->access$disconnectFacts(Lcom/dsh/mobile/TaskKeepAliveService$Companion;Landroid/content/Context;)Li12;

    .line 69
    .line 70
    .line 71
    move-result-object v10

    .line 72
    if-eqz v10, :cond_8

    .line 73
    .line 74
    iget-object v4, v10, Li12;->W:Ljava/lang/Object;

    .line 75
    .line 76
    check-cast v4, Ljava/lang/String;

    .line 77
    .line 78
    :cond_8
    if-eqz v4, :cond_9

    .line 79
    .line 80
    move-object v6, v4

    .line 81
    :cond_9
    if-eqz v10, :cond_a

    .line 82
    .line 83
    iget-object v4, v10, Li12;->X:Ljava/lang/Object;

    .line 84
    .line 85
    check-cast v4, Ljava/lang/Number;

    .line 86
    .line 87
    invoke-virtual {v4}, Ljava/lang/Number;->longValue()J

    .line 88
    .line 89
    .line 90
    move-result-wide v10

    .line 91
    goto :goto_5

    .line 92
    :cond_a
    const-wide/16 v10, 0x0

    .line 93
    .line 94
    :goto_5
    invoke-static {}, Ljava/lang/System;->currentTimeMillis()J

    .line 95
    .line 96
    .line 97
    move-result-wide v12

    .line 98
    new-instance v4, Ljava/lang/StringBuilder;

    .line 99
    .line 100
    invoke-direct {v4}, Ljava/lang/StringBuilder;-><init>()V

    .line 101
    .line 102
    .line 103
    invoke-virtual {v4, v2}, Ljava/lang/StringBuilder;->append(I)Ljava/lang/StringBuilder;

    .line 104
    .line 105
    .line 106
    const-string v14, "|"

    .line 107
    .line 108
    invoke-virtual {v4, v14}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 109
    .line 110
    .line 111
    invoke-virtual {v4, v3}, Ljava/lang/StringBuilder;->append(I)Ljava/lang/StringBuilder;

    .line 112
    .line 113
    .line 114
    invoke-virtual {v4, v14}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 115
    .line 116
    .line 117
    invoke-virtual {v4, v5}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 118
    .line 119
    .line 120
    invoke-static {v4, v14, v7, v14, v8}, Lo50;->w(Ljava/lang/StringBuilder;Ljava/lang/String;Ljava/lang/String;Ljava/lang/String;Ljava/lang/String;)V

    .line 121
    .line 122
    .line 123
    invoke-static {v4, v14, v9, v14, v6}, Lo50;->w(Ljava/lang/StringBuilder;Ljava/lang/String;Ljava/lang/String;Ljava/lang/String;Ljava/lang/String;)V

    .line 124
    .line 125
    .line 126
    invoke-virtual {v4, v14}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 127
    .line 128
    .line 129
    invoke-virtual {v4, v10, v11}, Ljava/lang/StringBuilder;->append(J)Ljava/lang/StringBuilder;

    .line 130
    .line 131
    .line 132
    invoke-virtual {v4}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    .line 133
    .line 134
    .line 135
    move-result-object v4

    .line 136
    iget-wide v14, v1, Lcom/dsh/mobile/TaskKeepAliveService;->widgetSnapshotWrittenAt:J

    .line 137
    .line 138
    sub-long v14, v12, v14

    .line 139
    .line 140
    const-wide/32 v16, 0xea60

    .line 141
    .line 142
    .line 143
    cmp-long v14, v14, v16

    .line 144
    .line 145
    if-ltz v14, :cond_b

    .line 146
    .line 147
    const/4 v14, 0x1

    .line 148
    goto :goto_6

    .line 149
    :cond_b
    move v14, v0

    .line 150
    :goto_6
    iget-object v15, v1, Lcom/dsh/mobile/TaskKeepAliveService;->widgetSnapshotSignature:Ljava/lang/String;

    .line 151
    .line 152
    invoke-virtual {v4, v15}, Ljava/lang/Object;->equals(Ljava/lang/Object;)Z

    .line 153
    .line 154
    .line 155
    move-result v15

    .line 156
    if-eqz v15, :cond_c

    .line 157
    .line 158
    if-nez v14, :cond_c

    .line 159
    .line 160
    return-void

    .line 161
    :cond_c
    :try_start_0
    const-string v14, "dsh_widget_status"

    .line 162
    .line 163
    invoke-virtual {v1, v14, v0}, Landroid/content/Context;->getSharedPreferences(Ljava/lang/String;I)Landroid/content/SharedPreferences;

    .line 164
    .line 165
    .line 166
    move-result-object v0

    .line 167
    invoke-interface {v0}, Landroid/content/SharedPreferences;->edit()Landroid/content/SharedPreferences$Editor;

    .line 168
    .line 169
    .line 170
    move-result-object v0

    .line 171
    const-string v14, "running"

    .line 172
    .line 173
    invoke-interface {v0, v14, v2}, Landroid/content/SharedPreferences$Editor;->putInt(Ljava/lang/String;I)Landroid/content/SharedPreferences$Editor;

    .line 174
    .line 175
    .line 176
    move-result-object v0

    .line 177
    const-string v2, "pending"

    .line 178
    .line 179
    invoke-interface {v0, v2, v3}, Landroid/content/SharedPreferences$Editor;->putInt(Ljava/lang/String;I)Landroid/content/SharedPreferences$Editor;

    .line 180
    .line 181
    .line 182
    move-result-object v0

    .line 183
    const-string v2, "topTitle"

    .line 184
    .line 185
    invoke-interface {v0, v2, v5}, Landroid/content/SharedPreferences$Editor;->putString(Ljava/lang/String;Ljava/lang/String;)Landroid/content/SharedPreferences$Editor;

    .line 186
    .line 187
    .line 188
    move-result-object v0

    .line 189
    const-string v2, "targetDevice"

    .line 190
    .line 191
    invoke-interface {v0, v2, v7}, Landroid/content/SharedPreferences$Editor;->putString(Ljava/lang/String;Ljava/lang/String;)Landroid/content/SharedPreferences$Editor;

    .line 192
    .line 193
    .line 194
    move-result-object v0

    .line 195
    const-string v2, "targetSession"

    .line 196
    .line 197
    invoke-interface {v0, v2, v8}, Landroid/content/SharedPreferences$Editor;->putString(Ljava/lang/String;Ljava/lang/String;)Landroid/content/SharedPreferences$Editor;

    .line 198
    .line 199
    .line 200
    move-result-object v0

    .line 201
    const-string v2, "reviewLine"

    .line 202
    .line 203
    invoke-interface {v0, v2, v9}, Landroid/content/SharedPreferences$Editor;->putString(Ljava/lang/String;Ljava/lang/String;)Landroid/content/SharedPreferences$Editor;

    .line 204
    .line 205
    .line 206
    move-result-object v0

    .line 207
    const-string v2, "disconnectWord"

    .line 208
    .line 209
    invoke-interface {v0, v2, v6}, Landroid/content/SharedPreferences$Editor;->putString(Ljava/lang/String;Ljava/lang/String;)Landroid/content/SharedPreferences$Editor;

    .line 210
    .line 211
    .line 212
    move-result-object v0

    .line 213
    const-string v2, "disconnectedAt"

    .line 214
    .line 215
    invoke-interface {v0, v2, v10, v11}, Landroid/content/SharedPreferences$Editor;->putLong(Ljava/lang/String;J)Landroid/content/SharedPreferences$Editor;

    .line 216
    .line 217
    .line 218
    move-result-object v0

    .line 219
    const-string v2, "updatedAt"

    .line 220
    .line 221
    invoke-interface {v0, v2, v12, v13}, Landroid/content/SharedPreferences$Editor;->putLong(Ljava/lang/String;J)Landroid/content/SharedPreferences$Editor;

    .line 222
    .line 223
    .line 224
    move-result-object v0

    .line 225
    invoke-interface {v0}, Landroid/content/SharedPreferences$Editor;->apply()V

    .line 226
    .line 227
    .line 228
    iput-object v4, v1, Lcom/dsh/mobile/TaskKeepAliveService;->widgetSnapshotSignature:Ljava/lang/String;

    .line 229
    .line 230
    iput-wide v12, v1, Lcom/dsh/mobile/TaskKeepAliveService;->widgetSnapshotWrittenAt:J
    :try_end_0
    .catchall {:try_start_0 .. :try_end_0} :catchall_0

    .line 231
    .line 232
    goto :goto_7

    .line 233
    :catchall_0
    move-exception v0

    .line 234
    invoke-virtual {v0}, Ljava/lang/Throwable;->getMessage()Ljava/lang/String;

    .line 235
    .line 236
    .line 237
    move-result-object v0

    .line 238
    const-string v2, "widget snapshot failed: "

    .line 239
    .line 240
    const-string v3, "DSH-TaskMonitor"

    .line 241
    .line 242
    invoke-static {v2, v0, v3}, Lc70;->u(Ljava/lang/String;Ljava/lang/String;Ljava/lang/String;)V

    .line 243
    .line 244
    .line 245
    :goto_7
    sget-object v0, Lcom/dsh/mobile/EntryState;->INSTANCE:Lcom/dsh/mobile/EntryState;

    .line 246
    .line 247
    invoke-virtual {v0, v1, v7, v8, v5}, Lcom/dsh/mobile/EntryState;->applyCounts(Landroid/content/Context;Ljava/lang/String;Ljava/lang/String;Ljava/lang/String;)V

    .line 248
    .line 249
    .line 250
    sget-object v0, Lcom/dsh/mobile/StatusWidgetProvider;->Companion:Lcom/dsh/mobile/StatusWidgetProvider$Companion;

    .line 251
    .line 252
    invoke-virtual {v0, v1}, Lcom/dsh/mobile/StatusWidgetProvider$Companion;->pushUpdate(Landroid/content/Context;)V

    .line 253
    .line 254
    .line 255
    return-void
.end method

.method public static synthetic x(Lcom/dsh/mobile/TaskKeepAliveService;ILandroid/content/Intent;Z)Ln13;
    .locals 0

    .line 1
    invoke-static {p0, p1, p2, p3}, Lcom/dsh/mobile/TaskKeepAliveService;->onStartCommand$lambda$0(Lcom/dsh/mobile/TaskKeepAliveService;ILandroid/content/Intent;Z)Ln13;

    .line 2
    .line 3
    .line 4
    move-result-object p0

    .line 5
    return-object p0
.end method

.method public static synthetic y(Lcom/dsh/mobile/TaskKeepAliveService;J)V
    .locals 0

    .line 1
    invoke-static {p0, p1, p2}, Lcom/dsh/mobile/TaskKeepAliveService;->scheduleFinishedRelease$lambda$0(Lcom/dsh/mobile/TaskKeepAliveService;J)V

    .line 2
    .line 3
    .line 4
    return-void
.end method

.method public static synthetic z(Lcom/dsh/mobile/TaskKeepAliveService;)V
    .locals 0

    .line 1
    invoke-static {p0}, Lcom/dsh/mobile/TaskKeepAliveService;->liveLoop$lambda$1(Lcom/dsh/mobile/TaskKeepAliveService;)V

    .line 2
    .line 3
    .line 4
    return-void
.end method


# virtual methods
.method public final getDebugCycleTick()Ljava/lang/Runnable;
    .locals 0

    .line 1
    iget-object p0, p0, Lcom/dsh/mobile/TaskKeepAliveService;->debugCycleTick:Ljava/lang/Runnable;

    .line 2
    .line 3
    return-object p0
.end method

.method public onBind(Landroid/content/Intent;)Landroid/os/IBinder;
    .locals 0

    .line 1
    const/4 p0, 0x0

    .line 2
    return-object p0
.end method

.method public onCreate()V
    .locals 4

    .line 1
    invoke-super {p0}, Landroid/app/Service;->onCreate()V

    .line 2
    .line 3
    .line 4
    sput-object p0, Lcom/dsh/mobile/TaskKeepAliveService;->liveInstance:Lcom/dsh/mobile/TaskKeepAliveService;

    .line 5
    .line 6
    sget-object v0, Lcom/dsh/mobile/TaskKeepAliveService;->Companion:Lcom/dsh/mobile/TaskKeepAliveService$Companion;

    .line 7
    .line 8
    invoke-static {v0, p0}, Lcom/dsh/mobile/TaskKeepAliveService$Companion;->access$storedLiveUpdateEnabled(Lcom/dsh/mobile/TaskKeepAliveService$Companion;Landroid/content/Context;)Z

    .line 9
    .line 10
    .line 11
    move-result v1

    .line 12
    sput-boolean v1, Lcom/dsh/mobile/TaskKeepAliveService;->liveUpdateEnabled:Z

    .line 13
    .line 14
    invoke-static {v0, p0}, Lcom/dsh/mobile/TaskKeepAliveService$Companion;->access$restoreConnectionFacts(Lcom/dsh/mobile/TaskKeepAliveService$Companion;Landroid/content/Context;)V

    .line 15
    .line 16
    .line 17
    invoke-static {v0, p0}, Lcom/dsh/mobile/TaskKeepAliveService$Companion;->access$ensureChannels(Lcom/dsh/mobile/TaskKeepAliveService$Companion;Landroid/content/Context;)V

    .line 18
    .line 19
    .line 20
    invoke-direct {p0}, Lcom/dsh/mobile/TaskKeepAliveService;->startForegroundCompat()Z

    .line 21
    .line 22
    .line 23
    move-result v1

    .line 24
    if-nez v1, :cond_0

    .line 25
    .line 26
    const-string v0, "\u524d\u53f0\u670d\u52a1\u542f\u52a8\u5931\u8d25\uff0c\u76d1\u63a7\u4e0d\u4f1a\u8dd1"

    .line 27
    .line 28
    invoke-static {v0}, Lcom/dsh/mobile/TaskKeepAliveServiceKt;->access$notifyDebugNote(Ljava/lang/String;)V

    .line 29
    .line 30
    .line 31
    invoke-virtual {p0}, Landroid/app/Service;->stopSelf()V

    .line 32
    .line 33
    .line 34
    return-void

    .line 35
    :cond_0
    sget v1, Landroid/os/Build$VERSION;->SDK_INT:I

    .line 36
    .line 37
    new-instance v2, Ljava/lang/StringBuilder;

    .line 38
    .line 39
    const-string v3, "\u670d\u52a1\u5df2\u521b\u5efa sdk="

    .line 40
    .line 41
    invoke-direct {v2, v3}, Ljava/lang/StringBuilder;-><init>(Ljava/lang/String;)V

    .line 42
    .line 43
    .line 44
    invoke-virtual {v2, v1}, Ljava/lang/StringBuilder;->append(I)Ljava/lang/StringBuilder;

    .line 45
    .line 46
    .line 47
    invoke-virtual {v2}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    .line 48
    .line 49
    .line 50
    move-result-object v1

    .line 51
    invoke-static {v1}, Lcom/dsh/mobile/TaskKeepAliveServiceKt;->access$notifyDebugNote(Ljava/lang/String;)V

    .line 52
    .line 53
    .line 54
    invoke-static {v0, p0}, Lcom/dsh/mobile/TaskKeepAliveService$Companion;->access$flushStaleChannels(Lcom/dsh/mobile/TaskKeepAliveService$Companion;Landroid/content/Context;)V

    .line 55
    .line 56
    .line 57
    invoke-direct {p0, p0}, Lcom/dsh/mobile/TaskKeepAliveService;->loadSeenTurns(Landroid/content/Context;)V

    .line 58
    .line 59
    .line 60
    invoke-direct {p0}, Lcom/dsh/mobile/TaskKeepAliveService;->registerScreenReceiver()V

    .line 61
    .line 62
    .line 63
    invoke-direct {p0}, Lcom/dsh/mobile/TaskKeepAliveService;->registerOutboxNetwork()V

    .line 64
    .line 65
    .line 66
    iget-object p0, p0, Lcom/dsh/mobile/TaskKeepAliveService;->memoryGuard:Lcom/dsh/mobile/MemoryGuard;

    .line 67
    .line 68
    invoke-virtual {p0}, Lcom/dsh/mobile/MemoryGuard;->start()V

    .line 69
    .line 70
    .line 71
    return-void
.end method

.method public onDestroy()V
    .locals 5

    .line 1
    const-string v0, "\u670d\u52a1\u9500\u6bc1"

    .line 2
    .line 3
    invoke-static {v0}, Lcom/dsh/mobile/TaskKeepAliveServiceKt;->access$notifyDebugNote(Ljava/lang/String;)V

    .line 4
    .line 5
    .line 6
    iget-object v0, p0, Lcom/dsh/mobile/TaskKeepAliveService;->memoryGuard:Lcom/dsh/mobile/MemoryGuard;

    .line 7
    .line 8
    invoke-virtual {v0}, Lcom/dsh/mobile/MemoryGuard;->stop()V

    .line 9
    .line 10
    .line 11
    const/4 v0, 0x0

    .line 12
    iput-boolean v0, p0, Lcom/dsh/mobile/TaskKeepAliveService;->polling:Z

    .line 13
    .line 14
    iget-wide v1, p0, Lcom/dsh/mobile/TaskKeepAliveService;->generation:J

    .line 15
    .line 16
    const-wide/16 v3, 0x1

    .line 17
    .line 18
    add-long/2addr v1, v3

    .line 19
    iput-wide v1, p0, Lcom/dsh/mobile/TaskKeepAliveService;->generation:J

    .line 20
    .line 21
    invoke-direct {p0}, Lcom/dsh/mobile/TaskKeepAliveService;->publishSnapshot()V

    .line 22
    .line 23
    .line 24
    iget-object v1, p0, Lcom/dsh/mobile/TaskKeepAliveService;->handler:Landroid/os/Handler;

    .line 25
    .line 26
    const/4 v2, 0x0

    .line 27
    invoke-virtual {v1, v2}, Landroid/os/Handler;->removeCallbacksAndMessages(Ljava/lang/Object;)V

    .line 28
    .line 29
    .line 30
    sput-boolean v0, Lcom/dsh/mobile/TaskKeepAliveService;->liveHasFailure:Z

    .line 31
    .line 32
    const-wide/16 v3, 0x0

    .line 33
    .line 34
    iput-wide v3, p0, Lcom/dsh/mobile/TaskKeepAliveService;->liveFailureExpiresAt:J

    .line 35
    .line 36
    iget-object v1, p0, Lcom/dsh/mobile/TaskKeepAliveService;->executor:Ljava/util/concurrent/ExecutorService;

    .line 37
    .line 38
    invoke-interface {v1}, Ljava/util/concurrent/ExecutorService;->shutdownNow()Ljava/util/List;

    .line 39
    .line 40
    .line 41
    iget-object v1, p0, Lcom/dsh/mobile/TaskKeepAliveService;->liveExec:Ljava/util/concurrent/ExecutorService;

    .line 42
    .line 43
    invoke-interface {v1}, Ljava/util/concurrent/ExecutorService;->shutdownNow()Ljava/util/List;

    .line 44
    .line 45
    .line 46
    iget-object v1, p0, Lcom/dsh/mobile/TaskKeepAliveService;->outboxUpload:Li12;

    .line 47
    .line 48
    if-eqz v1, :cond_0

    .line 49
    .line 50
    iget-object v1, v1, Li12;->X:Ljava/lang/Object;

    .line 51
    .line 52
    check-cast v1, Lcom/dsh/mobile/UploadJob;

    .line 53
    .line 54
    if-eqz v1, :cond_0

    .line 55
    .line 56
    invoke-virtual {v1}, Lcom/dsh/mobile/UploadJob;->cancel()V

    .line 57
    .line 58
    .line 59
    :cond_0
    iget-object v1, p0, Lcom/dsh/mobile/TaskKeepAliveService;->outboxConnection:Li12;

    .line 60
    .line 61
    if-eqz v1, :cond_1

    .line 62
    .line 63
    iget-object v1, v1, Li12;->X:Ljava/lang/Object;

    .line 64
    .line 65
    check-cast v1, Ljava/net/HttpURLConnection;

    .line 66
    .line 67
    if-eqz v1, :cond_1

    .line 68
    .line 69
    invoke-virtual {v1}, Ljava/net/HttpURLConnection;->disconnect()V

    .line 70
    .line 71
    .line 72
    :cond_1
    iget-object v1, p0, Lcom/dsh/mobile/TaskKeepAliveService;->outboxExec:Ljava/util/concurrent/ExecutorService;

    .line 73
    .line 74
    invoke-interface {v1}, Ljava/util/concurrent/ExecutorService;->shutdownNow()Ljava/util/List;

    .line 75
    .line 76
    .line 77
    iget-object v1, p0, Lcom/dsh/mobile/TaskKeepAliveService;->outboxNetworkCallback:Landroid/net/ConnectivityManager$NetworkCallback;

    .line 78
    .line 79
    if-eqz v1, :cond_2

    .line 80
    .line 81
    :try_start_0
    const-string v3, "connectivity"

    .line 82
    .line 83
    invoke-virtual {p0, v3}, Landroid/content/Context;->getSystemService(Ljava/lang/String;)Ljava/lang/Object;

    .line 84
    .line 85
    .line 86
    move-result-object v3

    .line 87
    invoke-virtual {v3}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 88
    .line 89
    .line 90
    check-cast v3, Landroid/net/ConnectivityManager;

    .line 91
    .line 92
    invoke-virtual {v3, v1}, Landroid/net/ConnectivityManager;->unregisterNetworkCallback(Landroid/net/ConnectivityManager$NetworkCallback;)V
    :try_end_0
    .catchall {:try_start_0 .. :try_end_0} :catchall_0

    .line 93
    .line 94
    .line 95
    :catchall_0
    :cond_2
    invoke-direct {p0}, Lcom/dsh/mobile/TaskKeepAliveService;->unregisterScreenReceiver()V

    .line 96
    .line 97
    .line 98
    invoke-direct {p0}, Lcom/dsh/mobile/TaskKeepAliveService;->stopForegroundCompat()V

    .line 99
    .line 100
    .line 101
    invoke-direct {p0, v0, v0, v2}, Lcom/dsh/mobile/TaskKeepAliveService;->writeWidgetSnapshot(IILcom/dsh/mobile/TaskKeepAliveService$ClickTarget;)V

    .line 102
    .line 103
    .line 104
    sput-object v2, Lcom/dsh/mobile/TaskKeepAliveService;->liveInstance:Lcom/dsh/mobile/TaskKeepAliveService;

    .line 105
    .line 106
    invoke-super {p0}, Landroid/app/Service;->onDestroy()V

    .line 107
    .line 108
    .line 109
    return-void
.end method

.method public onStartCommand(Landroid/content/Intent;II)I
    .locals 4

    .line 1
    if-eqz p1, :cond_0

    .line 2
    .line 3
    invoke-virtual {p1}, Landroid/content/Intent;->getAction()Ljava/lang/String;

    .line 4
    .line 5
    .line 6
    move-result-object p2

    .line 7
    if-nez p2, :cond_1

    .line 8
    .line 9
    :cond_0
    const-string p2, "null"

    .line 10
    .line 11
    :cond_1
    const-string v0, "onStartCommand action="

    .line 12
    .line 13
    invoke-virtual {v0, p2}, Ljava/lang/String;->concat(Ljava/lang/String;)Ljava/lang/String;

    .line 14
    .line 15
    .line 16
    move-result-object p2

    .line 17
    invoke-static {p2}, Lcom/dsh/mobile/TaskKeepAliveServiceKt;->access$notifyDebugNote(Ljava/lang/String;)V

    .line 18
    .line 19
    .line 20
    const/4 p2, 0x0

    .line 21
    if-eqz p1, :cond_2

    .line 22
    .line 23
    invoke-virtual {p1}, Landroid/content/Intent;->getAction()Ljava/lang/String;

    .line 24
    .line 25
    .line 26
    move-result-object v0

    .line 27
    goto :goto_0

    .line 28
    :cond_2
    move-object v0, p2

    .line 29
    :goto_0
    const/4 v1, 0x1

    .line 30
    if-eqz v0, :cond_8

    .line 31
    .line 32
    invoke-virtual {v0}, Ljava/lang/String;->hashCode()I

    .line 33
    .line 34
    .line 35
    move-result v2

    .line 36
    const/4 v3, 0x2

    .line 37
    sparse-switch v2, :sswitch_data_0

    .line 38
    .line 39
    .line 40
    goto/16 :goto_1

    .line 41
    .line 42
    :sswitch_0
    const-string p2, "com.dsh.mobile.action.NOTIFY_QUESTION_ANSWER"

    .line 43
    .line 44
    invoke-virtual {v0, p2}, Ljava/lang/String;->equals(Ljava/lang/Object;)Z

    .line 45
    .line 46
    .line 47
    move-result p2

    .line 48
    if-nez p2, :cond_3

    .line 49
    .line 50
    goto/16 :goto_1

    .line 51
    .line 52
    :sswitch_1
    const-string p2, "com.dsh.mobile.action.NOTIFY_APPROVAL_REJECT"

    .line 53
    .line 54
    invoke-virtual {v0, p2}, Ljava/lang/String;->equals(Ljava/lang/Object;)Z

    .line 55
    .line 56
    .line 57
    move-result p2

    .line 58
    if-nez p2, :cond_3

    .line 59
    .line 60
    goto/16 :goto_1

    .line 61
    .line 62
    :sswitch_2
    const-string p2, "com.dsh.mobile.action.NOTIFY_QUESTION_REPLY"

    .line 63
    .line 64
    invoke-virtual {v0, p2}, Ljava/lang/String;->equals(Ljava/lang/Object;)Z

    .line 65
    .line 66
    .line 67
    move-result p2

    .line 68
    if-nez p2, :cond_3

    .line 69
    .line 70
    goto/16 :goto_1

    .line 71
    .line 72
    :sswitch_3
    const-string p2, "com.dsh.mobile.action.NOTIFY_APPROVAL_ALLOW"

    .line 73
    .line 74
    invoke-virtual {v0, p2}, Ljava/lang/String;->equals(Ljava/lang/Object;)Z

    .line 75
    .line 76
    .line 77
    move-result p2

    .line 78
    if-eqz p2, :cond_8

    .line 79
    .line 80
    :cond_3
    iget-object p2, p0, Lcom/dsh/mobile/TaskKeepAliveService;->configs:Ljava/util/List;

    .line 81
    .line 82
    invoke-interface {p2}, Ljava/util/List;->isEmpty()Z

    .line 83
    .line 84
    .line 85
    move-result p2

    .line 86
    if-eqz p2, :cond_4

    .line 87
    .line 88
    new-instance p2, Luv2;

    .line 89
    .line 90
    invoke-direct {p2, p0, p3, p1}, Luv2;-><init>(Lcom/dsh/mobile/TaskKeepAliveService;ILandroid/content/Intent;)V

    .line 91
    .line 92
    .line 93
    invoke-direct {p0, p2}, Lcom/dsh/mobile/TaskKeepAliveService;->restorePersistedConfigs(Lkotlin/jvm/functions/Function1;)V

    .line 94
    .line 95
    .line 96
    return v1

    .line 97
    :cond_4
    invoke-direct {p0, p1}, Lcom/dsh/mobile/TaskKeepAliveService;->answerPendingInteraction(Landroid/content/Intent;)V

    .line 98
    .line 99
    .line 100
    goto/16 :goto_1

    .line 101
    .line 102
    :sswitch_4
    const-string v2, "com.dsh.mobile.action.KEEP_ALIVE_START"

    .line 103
    .line 104
    invoke-virtual {v0, v2}, Ljava/lang/String;->equals(Ljava/lang/Object;)Z

    .line 105
    .line 106
    .line 107
    move-result v0

    .line 108
    if-eqz v0, :cond_8

    .line 109
    .line 110
    const-string v0, "com.dsh.mobile.extra.CONFIGS"

    .line 111
    .line 112
    invoke-virtual {p1, v0}, Landroid/content/Intent;->getStringExtra(Ljava/lang/String;)Ljava/lang/String;

    .line 113
    .line 114
    .line 115
    move-result-object p1

    .line 116
    if-eqz p1, :cond_8

    .line 117
    .line 118
    invoke-static {p0, p1, p2, v3, p2}, Lcom/dsh/mobile/TaskKeepAliveService;->setConfig$default(Lcom/dsh/mobile/TaskKeepAliveService;Ljava/lang/String;Lkotlin/jvm/functions/Function1;ILjava/lang/Object;)V

    .line 119
    .line 120
    .line 121
    return v1

    .line 122
    :sswitch_5
    const-string p1, "com.dsh.mobile.action.KEEP_ALIVE_STOP"

    .line 123
    .line 124
    invoke-virtual {v0, p1}, Ljava/lang/String;->equals(Ljava/lang/Object;)Z

    .line 125
    .line 126
    .line 127
    move-result p1

    .line 128
    if-eqz p1, :cond_8

    .line 129
    .line 130
    invoke-direct {p0}, Lcom/dsh/mobile/TaskKeepAliveService;->clearConfig()V

    .line 131
    .line 132
    .line 133
    sget-object p1, Lcom/dsh/mobile/KeepAliveConfigStore;->INSTANCE:Lcom/dsh/mobile/KeepAliveConfigStore;

    .line 134
    .line 135
    invoke-virtual {p1, p0}, Lcom/dsh/mobile/KeepAliveConfigStore;->clear(Landroid/content/Context;)V

    .line 136
    .line 137
    .line 138
    invoke-virtual {p1, p0}, Lcom/dsh/mobile/KeepAliveConfigStore;->clearQuotaStopped(Landroid/content/Context;)V

    .line 139
    .line 140
    .line 141
    invoke-virtual {p0, p3}, Landroid/app/Service;->stopSelfResult(I)Z

    .line 142
    .line 143
    .line 144
    return v3

    .line 145
    :sswitch_6
    const-string p2, "com.dsh.mobile.action.NOTIFY_SNOOZE"

    .line 146
    .line 147
    invoke-virtual {v0, p2}, Ljava/lang/String;->equals(Ljava/lang/Object;)Z

    .line 148
    .line 149
    .line 150
    move-result p2

    .line 151
    if-eqz p2, :cond_8

    .line 152
    .line 153
    const-string p2, "com.dsh.mobile.extra.SESSION_ID"

    .line 154
    .line 155
    invoke-virtual {p1, p2}, Landroid/content/Intent;->getStringExtra(Ljava/lang/String;)Ljava/lang/String;

    .line 156
    .line 157
    .line 158
    move-result-object p2

    .line 159
    const-string p3, ""

    .line 160
    .line 161
    if-nez p2, :cond_5

    .line 162
    .line 163
    move-object p2, p3

    .line 164
    :cond_5
    const-string v0, "com.dsh.mobile.extra.DEVICE_ID"

    .line 165
    .line 166
    invoke-virtual {p1, v0}, Landroid/content/Intent;->getStringExtra(Ljava/lang/String;)Ljava/lang/String;

    .line 167
    .line 168
    .line 169
    move-result-object p1

    .line 170
    if-eqz p1, :cond_6

    .line 171
    .line 172
    move-object p3, p1

    .line 173
    :cond_6
    invoke-static {p2}, Lrq2;->x(Ljava/lang/CharSequence;)Z

    .line 174
    .line 175
    .line 176
    move-result p1

    .line 177
    if-nez p1, :cond_7

    .line 178
    .line 179
    :try_start_0
    const-string p1, "notification"

    .line 180
    .line 181
    invoke-virtual {p0, p1}, Landroid/content/Context;->getSystemService(Ljava/lang/String;)Ljava/lang/Object;

    .line 182
    .line 183
    .line 184
    move-result-object p1

    .line 185
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 186
    .line 187
    .line 188
    check-cast p1, Landroid/app/NotificationManager;

    .line 189
    .line 190
    sget-object v0, Lcom/dsh/mobile/TaskKeepAliveService;->Companion:Lcom/dsh/mobile/TaskKeepAliveService$Companion;

    .line 191
    .line 192
    new-instance v2, Ljava/lang/StringBuilder;

    .line 193
    .line 194
    invoke-direct {v2}, Ljava/lang/StringBuilder;-><init>()V

    .line 195
    .line 196
    .line 197
    invoke-virtual {v2, p3}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 198
    .line 199
    .line 200
    const-string v3, ":"

    .line 201
    .line 202
    invoke-virtual {v2, v3}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 203
    .line 204
    .line 205
    invoke-virtual {v2, p2}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 206
    .line 207
    .line 208
    const-string p2, ":pending"

    .line 209
    .line 210
    invoke-virtual {v2, p2}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 211
    .line 212
    .line 213
    invoke-virtual {v2}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    .line 214
    .line 215
    .line 216
    move-result-object p2

    .line 217
    invoke-static {v0, p2}, Lcom/dsh/mobile/TaskKeepAliveService$Companion;->access$notificationSlot(Lcom/dsh/mobile/TaskKeepAliveService$Companion;Ljava/lang/String;)I

    .line 218
    .line 219
    .line 220
    move-result p2

    .line 221
    invoke-virtual {p1, p2}, Landroid/app/NotificationManager;->cancel(I)V

    .line 222
    .line 223
    .line 224
    invoke-static {v0, p0, p1, p3}, Lcom/dsh/mobile/TaskKeepAliveService$Companion;->access$postGroupSummary(Lcom/dsh/mobile/TaskKeepAliveService$Companion;Landroid/content/Context;Landroid/app/NotificationManager;Ljava/lang/String;)V
    :try_end_0
    .catchall {:try_start_0 .. :try_end_0} :catchall_0

    .line 225
    .line 226
    .line 227
    return v1

    .line 228
    :catchall_0
    move-exception p0

    .line 229
    invoke-virtual {p0}, Ljava/lang/Throwable;->getMessage()Ljava/lang/String;

    .line 230
    .line 231
    .line 232
    move-result-object p0

    .line 233
    const-string p1, "snooze cancel failed: "

    .line 234
    .line 235
    const-string p2, "DSH-TaskMonitor"

    .line 236
    .line 237
    invoke-static {p1, p0, p2}, Lc70;->u(Ljava/lang/String;Ljava/lang/String;Ljava/lang/String;)V

    .line 238
    .line 239
    .line 240
    :cond_7
    return v1

    .line 241
    :cond_8
    :goto_1
    iget-object p1, p0, Lcom/dsh/mobile/TaskKeepAliveService;->configs:Ljava/util/List;

    .line 242
    .line 243
    invoke-interface {p1}, Ljava/util/List;->isEmpty()Z

    .line 244
    .line 245
    .line 246
    move-result p1

    .line 247
    if-eqz p1, :cond_9

    .line 248
    .line 249
    new-instance p1, Lvv2;

    .line 250
    .line 251
    invoke-direct {p1, p0, p3}, Lvv2;-><init>(Lcom/dsh/mobile/TaskKeepAliveService;I)V

    .line 252
    .line 253
    .line 254
    invoke-direct {p0, p1}, Lcom/dsh/mobile/TaskKeepAliveService;->restorePersistedConfigs(Lkotlin/jvm/functions/Function1;)V

    .line 255
    .line 256
    .line 257
    return v1

    .line 258
    :cond_9
    invoke-direct {p0}, Lcom/dsh/mobile/TaskKeepAliveService;->beginMonitoring()V

    .line 259
    .line 260
    .line 261
    return v1

    .line 262
    nop

    .line 263
    :sswitch_data_0
    .sparse-switch
        -0x75b92772 -> :sswitch_6
        -0x65884240 -> :sswitch_5
        -0x4b8039bc -> :sswitch_4
        -0x4a906b2b -> :sswitch_3
        0x131cd3d9 -> :sswitch_2
        0x1521b373 -> :sswitch_1
        0x33fb9c8f -> :sswitch_0
    .end sparse-switch
.end method

.method public onTaskRemoved(Landroid/content/Intent;)V
    .locals 3

    .line 1
    iget-object v0, p0, Lcom/dsh/mobile/TaskKeepAliveService;->configs:Ljava/util/List;

    .line 2
    .line 3
    invoke-interface {v0}, Ljava/util/Collection;->isEmpty()Z

    .line 4
    .line 5
    .line 6
    move-result v0

    .line 7
    xor-int/lit8 v0, v0, 0x1

    .line 8
    .line 9
    new-instance v1, Ljava/lang/StringBuilder;

    .line 10
    .line 11
    const-string v2, "\u4efb\u52a1\u4ece\u6700\u8fd1\u4efb\u52a1\u79fb\u9664\uff0c\u914d\u7f6e\u5728="

    .line 12
    .line 13
    invoke-direct {v1, v2}, Ljava/lang/StringBuilder;-><init>(Ljava/lang/String;)V

    .line 14
    .line 15
    .line 16
    invoke-virtual {v1, v0}, Ljava/lang/StringBuilder;->append(Z)Ljava/lang/StringBuilder;

    .line 17
    .line 18
    .line 19
    invoke-virtual {v1}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    .line 20
    .line 21
    .line 22
    move-result-object v0

    .line 23
    invoke-static {v0}, Lcom/dsh/mobile/TaskKeepAliveServiceKt;->access$notifyDebugNote(Ljava/lang/String;)V

    .line 24
    .line 25
    .line 26
    iget-object v0, p0, Lcom/dsh/mobile/TaskKeepAliveService;->configs:Ljava/util/List;

    .line 27
    .line 28
    invoke-interface {v0}, Ljava/util/List;->isEmpty()Z

    .line 29
    .line 30
    .line 31
    move-result v0

    .line 32
    if-eqz v0, :cond_0

    .line 33
    .line 34
    invoke-super {p0, p1}, Landroid/app/Service;->onTaskRemoved(Landroid/content/Intent;)V

    .line 35
    .line 36
    .line 37
    return-void

    .line 38
    :cond_0
    :try_start_0
    new-instance v0, Landroid/content/Intent;

    .line 39
    .line 40
    const-class v1, Lcom/dsh/mobile/TaskKeepAliveService;

    .line 41
    .line 42
    invoke-direct {v0, p0, v1}, Landroid/content/Intent;-><init>(Landroid/content/Context;Ljava/lang/Class;)V

    .line 43
    .line 44
    .line 45
    const-string v1, "com.dsh.mobile.action.KEEP_ALIVE_START"

    .line 46
    .line 47
    invoke-virtual {v0, v1}, Landroid/content/Intent;->setAction(Ljava/lang/String;)Landroid/content/Intent;

    .line 48
    .line 49
    .line 50
    move-result-object v0

    .line 51
    invoke-virtual {v0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 52
    .line 53
    .line 54
    sget v1, Landroid/os/Build$VERSION;->SDK_INT:I

    .line 55
    .line 56
    const/16 v2, 0x1a

    .line 57
    .line 58
    if-lt v1, v2, :cond_1

    .line 59
    .line 60
    invoke-static {p0, v0}, Lta2;->o(Lcom/dsh/mobile/TaskKeepAliveService;Landroid/content/Intent;)V

    .line 61
    .line 62
    .line 63
    goto :goto_0

    .line 64
    :cond_1
    invoke-virtual {p0, v0}, Landroid/content/Context;->startService(Landroid/content/Intent;)Landroid/content/ComponentName;
    :try_end_0
    .catchall {:try_start_0 .. :try_end_0} :catchall_0

    .line 65
    .line 66
    .line 67
    goto :goto_0

    .line 68
    :catchall_0
    move-exception v0

    .line 69
    invoke-virtual {v0}, Ljava/lang/Throwable;->getMessage()Ljava/lang/String;

    .line 70
    .line 71
    .line 72
    move-result-object v0

    .line 73
    const-string v1, "task removed restart skipped: "

    .line 74
    .line 75
    const-string v2, "DSH-TaskMonitor"

    .line 76
    .line 77
    invoke-static {v1, v0, v2}, Lc70;->u(Ljava/lang/String;Ljava/lang/String;Ljava/lang/String;)V

    .line 78
    .line 79
    .line 80
    :goto_0
    invoke-super {p0, p1}, Landroid/app/Service;->onTaskRemoved(Landroid/content/Intent;)V

    .line 81
    .line 82
    .line 83
    return-void
.end method

.method public onTimeout(II)V
    .locals 6

    .line 1
    const-string p1, "\u7cfb\u7edf\u6536\u56de\u540e\u53f0\u989d\u5ea6\uff0c\u76d1\u63a7\u505c\u6b62"

    .line 2
    .line 3
    invoke-static {p1}, Lcom/dsh/mobile/TaskKeepAliveServiceKt;->access$notifyDebugNote(Ljava/lang/String;)V

    .line 4
    .line 5
    .line 6
    sget-object v0, Lcom/dsh/mobile/TaskKeepAliveService;->Companion:Lcom/dsh/mobile/TaskKeepAliveService$Companion;

    .line 7
    .line 8
    invoke-virtual {v0, p0}, Lcom/dsh/mobile/TaskKeepAliveService$Companion;->l10n$com_dsh_mobile_app_directRelease(Landroid/content/Context;)Landroid/content/Context;

    .line 9
    .line 10
    .line 11
    move-result-object p1

    .line 12
    sget p2, Lcom/dsh/mobile/R$string;->keepalive_stopped_title:I

    .line 13
    .line 14
    invoke-virtual {p1, p2}, Landroid/content/Context;->getString(I)Ljava/lang/String;

    .line 15
    .line 16
    .line 17
    move-result-object v2

    .line 18
    invoke-virtual {v2}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 19
    .line 20
    .line 21
    sget p2, Lcom/dsh/mobile/R$string;->keepalive_stopped_body:I

    .line 22
    .line 23
    invoke-virtual {p1, p2}, Landroid/content/Context;->getString(I)Ljava/lang/String;

    .line 24
    .line 25
    .line 26
    move-result-object v3

    .line 27
    invoke-virtual {v3}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 28
    .line 29
    .line 30
    const/4 v4, 0x0

    .line 31
    const/4 v5, 0x0

    .line 32
    move-object v1, p0

    .line 33
    invoke-virtual/range {v0 .. v5}, Lcom/dsh/mobile/TaskKeepAliveService$Companion;->notifyDone(Landroid/content/Context;Ljava/lang/String;Ljava/lang/String;Ljava/lang/String;Ljava/lang/String;)Z

    .line 34
    .line 35
    .line 36
    sget-object p0, Lcom/dsh/mobile/KeepAliveConfigStore;->INSTANCE:Lcom/dsh/mobile/KeepAliveConfigStore;

    .line 37
    .line 38
    invoke-virtual {p0, v1}, Lcom/dsh/mobile/KeepAliveConfigStore;->markQuotaStopped(Landroid/content/Context;)V

    .line 39
    .line 40
    .line 41
    invoke-direct {v1}, Lcom/dsh/mobile/TaskKeepAliveService;->clearConfig()V

    .line 42
    .line 43
    .line 44
    invoke-virtual {v1}, Landroid/app/Service;->stopSelf()V

    .line 45
    .line 46
    .line 47
    return-void
.end method

.method public final setDebugCycleTick(Ljava/lang/Runnable;)V
    .locals 0

    .line 1
    iput-object p1, p0, Lcom/dsh/mobile/TaskKeepAliveService;->debugCycleTick:Ljava/lang/Runnable;

    .line 2
    .line 3
    return-void
.end method
