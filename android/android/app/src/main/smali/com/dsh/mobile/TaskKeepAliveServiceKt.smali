.class public final Lcom/dsh/mobile/TaskKeepAliveServiceKt;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"


# static fields
.field private static final NOTIFY_DEBUG_MAX:I = 0x1f4

.field private static final OUTBOX_MAX_AGE_MS:J = 0xf731400L

.field private static final OUTBOX_MAX_ENTRIES:I = 0x14

.field private static final OUTBOX_NATIVE_LEASE_MS:J = 0x3a98L

.field private static final OUTBOX_NO_TARGET_BACKOFF_MS:J = 0x7530L

.field private static final OUTBOX_RETRY_BASE_MS:J = 0xbb8L

.field private static final OUTBOX_RETRY_MAX_MS:J = 0x1d4c0L

.field private static final OUTBOX_STATE_BLOCKED:Ljava/lang/String; = "blocked"

.field private static final OUTBOX_STATE_WAITING:Ljava/lang/String; = "waiting"

.field private static final notifyDebugLines:Lpa;
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "Lpa;"
        }
    .end annotation
.end field


# direct methods
.method static constructor <clinit>()V
    .locals 1

    .line 1
    new-instance v0, Lpa;

    .line 2
    .line 3
    invoke-direct {v0}, Lpa;-><init>()V

    .line 4
    .line 5
    .line 6
    sput-object v0, Lcom/dsh/mobile/TaskKeepAliveServiceKt;->notifyDebugLines:Lpa;

    .line 7
    .line 8
    return-void
.end method

.method public static final synthetic access$getNotifyDebugLines$p()Lpa;
    .locals 1

    .line 1
    sget-object v0, Lcom/dsh/mobile/TaskKeepAliveServiceKt;->notifyDebugLines:Lpa;

    .line 2
    .line 3
    return-object v0
.end method

.method public static final synthetic access$notifyDebugNote(Ljava/lang/String;)V
    .locals 0

    .line 1
    invoke-static {p0}, Lcom/dsh/mobile/TaskKeepAliveServiceKt;->notifyDebugNote(Ljava/lang/String;)V

    .line 2
    .line 3
    .line 4
    return-void
.end method

.method public static final synthetic access$outboxBackoffMs(I)J
    .locals 2

    .line 1
    invoke-static {p0}, Lcom/dsh/mobile/TaskKeepAliveServiceKt;->outboxBackoffMs(I)J

    .line 2
    .line 3
    .line 4
    move-result-wide v0

    .line 5
    return-wide v0
.end method

.method private static final notifyDebugNote(Ljava/lang/String;)V
    .locals 0

    .line 1
    return-void
.end method

.method private static final outboxBackoffMs(I)J
    .locals 4

    .line 1
    const/4 v0, 0x0

    .line 2
    const/4 v1, 0x6

    .line 3
    invoke-static {p0, v0, v1}, Lhw3;->c(III)I

    .line 4
    .line 5
    .line 6
    move-result p0

    .line 7
    const-wide/16 v0, 0x1

    .line 8
    .line 9
    shl-long/2addr v0, p0

    .line 10
    const-wide/16 v2, 0xbb8

    .line 11
    .line 12
    mul-long/2addr v0, v2

    .line 13
    const-wide/32 v2, 0x1d4c0

    .line 14
    .line 15
    .line 16
    invoke-static {v2, v3, v0, v1}, Ljava/lang/Math;->min(JJ)J

    .line 17
    .line 18
    .line 19
    move-result-wide v0

    .line 20
    return-wide v0
.end method
