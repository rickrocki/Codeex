.class public final Lcom/dsh/mobile/HapticModule;
.super Lcom/facebook/react/bridge/ReactContextBaseJavaModule;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"


# annotations
.annotation system Ldalvik/annotation/MemberClasses;
    value = {
        Lcom/dsh/mobile/HapticModule$Companion;
    }
.end annotation


# static fields
.field public static final Companion:Lcom/dsh/mobile/HapticModule$Companion;

.field private static final TICK_MIN_INTERVAL_MS:J = 0x28L

.field private static volatile lastTickAt:J


# instance fields
.field private final hapticAttributes:Landroid/media/AudioAttributes;

.field private final hasVibrator:Z

.field private final richHaptics:Z

.field private final vibrationAttributes:Landroid/os/VibrationAttributes;

.field private final vibrator:Landroid/os/Vibrator;


# direct methods
.method static constructor <clinit>()V
    .locals 2

    .line 1
    new-instance v0, Lcom/dsh/mobile/HapticModule$Companion;

    .line 2
    .line 3
    const/4 v1, 0x0

    .line 4
    invoke-direct {v0, v1}, Lcom/dsh/mobile/HapticModule$Companion;-><init>(Lkotlin/jvm/internal/DefaultConstructorMarker;)V

    .line 5
    .line 6
    .line 7
    sput-object v0, Lcom/dsh/mobile/HapticModule;->Companion:Lcom/dsh/mobile/HapticModule$Companion;

    .line 8
    .line 9
    return-void
.end method

.method public constructor <init>(Lcom/facebook/react/bridge/ReactApplicationContext;)V
    .locals 5

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    invoke-direct {p0, p1}, Lcom/facebook/react/bridge/ReactContextBaseJavaModule;-><init>(Lcom/facebook/react/bridge/ReactApplicationContext;)V

    .line 5
    .line 6
    .line 7
    sget-object v0, Lcom/dsh/mobile/HapticModule;->Companion:Lcom/dsh/mobile/HapticModule$Companion;

    .line 8
    .line 9
    invoke-static {v0, p1}, Lcom/dsh/mobile/HapticModule$Companion;->access$createVibrator(Lcom/dsh/mobile/HapticModule$Companion;Landroid/content/Context;)Landroid/os/Vibrator;

    .line 10
    .line 11
    .line 12
    move-result-object p1

    .line 13
    iput-object p1, p0, Lcom/dsh/mobile/HapticModule;->vibrator:Landroid/os/Vibrator;

    .line 14
    .line 15
    const/4 v0, 0x0

    .line 16
    const/4 v1, 0x1

    .line 17
    if-eqz p1, :cond_0

    .line 18
    .line 19
    invoke-virtual {p1}, Landroid/os/Vibrator;->hasVibrator()Z

    .line 20
    .line 21
    .line 22
    move-result v2

    .line 23
    if-ne v2, v1, :cond_0

    .line 24
    .line 25
    move v2, v1

    .line 26
    goto :goto_0

    .line 27
    :cond_0
    move v2, v0

    .line 28
    :goto_0
    iput-boolean v2, p0, Lcom/dsh/mobile/HapticModule;->hasVibrator:Z

    .line 29
    .line 30
    new-instance v2, Landroid/media/AudioAttributes$Builder;

    .line 31
    .line 32
    invoke-direct {v2}, Landroid/media/AudioAttributes$Builder;-><init>()V

    .line 33
    .line 34
    .line 35
    const/16 v3, 0xd

    .line 36
    .line 37
    invoke-virtual {v2, v3}, Landroid/media/AudioAttributes$Builder;->setUsage(I)Landroid/media/AudioAttributes$Builder;

    .line 38
    .line 39
    .line 40
    move-result-object v2

    .line 41
    const/4 v3, 0x4

    .line 42
    invoke-virtual {v2, v3}, Landroid/media/AudioAttributes$Builder;->setContentType(I)Landroid/media/AudioAttributes$Builder;

    .line 43
    .line 44
    .line 45
    move-result-object v2

    .line 46
    invoke-virtual {v2}, Landroid/media/AudioAttributes$Builder;->build()Landroid/media/AudioAttributes;

    .line 47
    .line 48
    .line 49
    move-result-object v2

    .line 50
    iput-object v2, p0, Lcom/dsh/mobile/HapticModule;->hapticAttributes:Landroid/media/AudioAttributes;

    .line 51
    .line 52
    sget v3, Landroid/os/Build$VERSION;->SDK_INT:I

    .line 53
    .line 54
    const/16 v4, 0x21

    .line 55
    .line 56
    if-lt v3, v4, :cond_1

    .line 57
    .line 58
    new-instance v4, Landroid/os/VibrationAttributes$Builder;

    .line 59
    .line 60
    invoke-static {v2}, Lz0;->i(Landroid/media/AudioAttributes;)Landroid/os/VibrationAttributes$Builder;

    .line 61
    .line 62
    .line 63
    move-result-object v2

    .line 64
    invoke-virtual {v2}, Landroid/os/VibrationAttributes$Builder;->build()Landroid/os/VibrationAttributes;

    .line 65
    .line 66
    .line 67
    move-result-object v2

    .line 68
    goto :goto_1

    .line 69
    :cond_1
    const/4 v2, 0x0

    .line 70
    :goto_1
    iput-object v2, p0, Lcom/dsh/mobile/HapticModule;->vibrationAttributes:Landroid/os/VibrationAttributes;

    .line 71
    .line 72
    const/16 v2, 0x1a

    .line 73
    .line 74
    if-lt v3, v2, :cond_2

    .line 75
    .line 76
    if-eqz p1, :cond_2

    .line 77
    .line 78
    invoke-virtual {p1}, Landroid/os/Vibrator;->hasAmplitudeControl()Z

    .line 79
    .line 80
    .line 81
    move-result p1

    .line 82
    if-ne p1, v1, :cond_2

    .line 83
    .line 84
    move v0, v1

    .line 85
    :cond_2
    iput-boolean v0, p0, Lcom/dsh/mobile/HapticModule;->richHaptics:Z

    .line 86
    .line 87
    return-void
.end method

.method private final buzz(Landroid/os/Vibrator;Landroid/os/VibrationEffect;)V
    .locals 1

    .line 1
    iget-object v0, p0, Lcom/dsh/mobile/HapticModule;->vibrationAttributes:Landroid/os/VibrationAttributes;

    .line 2
    .line 3
    if-nez v0, :cond_0

    .line 4
    .line 5
    invoke-direct {p0, p1, p2}, Lcom/dsh/mobile/HapticModule;->legacyVibrate(Landroid/os/Vibrator;Landroid/os/VibrationEffect;)V

    .line 6
    .line 7
    .line 8
    return-void

    .line 9
    :cond_0
    invoke-static {p1, p2, v0}, Lz0;->t(Landroid/os/Vibrator;Landroid/os/VibrationEffect;Landroid/os/VibrationAttributes;)V

    .line 10
    .line 11
    .line 12
    return-void
.end method

.method private final impact(Landroid/os/Vibrator;IJI)V
    .locals 3

    .line 1
    sget v0, Landroid/os/Build$VERSION;->SDK_INT:I

    .line 2
    .line 3
    const/16 v1, 0x1e

    .line 4
    .line 5
    if-lt v0, v1, :cond_0

    .line 6
    .line 7
    filled-new-array {p2}, [I

    .line 8
    .line 9
    .line 10
    move-result-object v1

    .line 11
    invoke-static {p1, v1}, Lx0;->c(Landroid/os/Vibrator;[I)I

    .line 12
    .line 13
    .line 14
    move-result v1

    .line 15
    const/4 v2, 0x1

    .line 16
    if-ne v1, v2, :cond_0

    .line 17
    .line 18
    invoke-static {p2}, Lmj;->i(I)Landroid/os/VibrationEffect;

    .line 19
    .line 20
    .line 21
    move-result-object p2

    .line 22
    invoke-virtual {p2}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 23
    .line 24
    .line 25
    invoke-direct {p0, p1, p2}, Lcom/dsh/mobile/HapticModule;->buzz(Landroid/os/Vibrator;Landroid/os/VibrationEffect;)V

    .line 26
    .line 27
    .line 28
    return-void

    .line 29
    :cond_0
    const/16 p2, 0x1a

    .line 30
    .line 31
    if-lt v0, p2, :cond_1

    .line 32
    .line 33
    invoke-direct {p0, p1, p3, p4, p5}, Lcom/dsh/mobile/HapticModule;->oneShot(Landroid/os/Vibrator;JI)V

    .line 34
    .line 35
    .line 36
    return-void

    .line 37
    :cond_1
    invoke-direct {p0, p1, p3, p4}, Lcom/dsh/mobile/HapticModule;->legacyOneShot(Landroid/os/Vibrator;J)V

    .line 38
    .line 39
    .line 40
    return-void
.end method

.method private final legacyOneShot(Landroid/os/Vibrator;J)V
    .locals 0

    .line 1
    iget-object p0, p0, Lcom/dsh/mobile/HapticModule;->hapticAttributes:Landroid/media/AudioAttributes;

    .line 2
    .line 3
    invoke-virtual {p1, p2, p3, p0}, Landroid/os/Vibrator;->vibrate(JLandroid/media/AudioAttributes;)V

    .line 4
    .line 5
    .line 6
    return-void
.end method

.method private final legacyPattern(Landroid/os/Vibrator;[J)V
    .locals 1

    .line 1
    const/4 v0, -0x1

    .line 2
    iget-object p0, p0, Lcom/dsh/mobile/HapticModule;->hapticAttributes:Landroid/media/AudioAttributes;

    .line 3
    .line 4
    invoke-virtual {p1, p2, v0, p0}, Landroid/os/Vibrator;->vibrate([JILandroid/media/AudioAttributes;)V

    .line 5
    .line 6
    .line 7
    return-void
.end method

.method private final legacyVibrate(Landroid/os/Vibrator;Landroid/os/VibrationEffect;)V
    .locals 0

    .line 1
    iget-object p0, p0, Lcom/dsh/mobile/HapticModule;->hapticAttributes:Landroid/media/AudioAttributes;

    .line 2
    .line 3
    invoke-static {p1, p2, p0}, Lk90;->s(Landroid/os/Vibrator;Landroid/os/VibrationEffect;Landroid/media/AudioAttributes;)V

    .line 4
    .line 5
    .line 6
    return-void
.end method

.method private final oneShot(Landroid/os/Vibrator;JI)V
    .locals 1

    .line 1
    iget-boolean v0, p0, Lcom/dsh/mobile/HapticModule;->richHaptics:Z

    .line 2
    .line 3
    if-nez v0, :cond_0

    .line 4
    .line 5
    invoke-direct {p0, p1, p2, p3}, Lcom/dsh/mobile/HapticModule;->legacyOneShot(Landroid/os/Vibrator;J)V

    .line 6
    .line 7
    .line 8
    return-void

    .line 9
    :cond_0
    invoke-static {p4, p2, p3}, Lk90;->j(IJ)Landroid/os/VibrationEffect;

    .line 10
    .line 11
    .line 12
    move-result-object p2

    .line 13
    invoke-virtual {p2}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 14
    .line 15
    .line 16
    invoke-direct {p0, p1, p2}, Lcom/dsh/mobile/HapticModule;->buzz(Landroid/os/Vibrator;Landroid/os/VibrationEffect;)V

    .line 17
    .line 18
    .line 19
    return-void
.end method

.method private final pattern(Landroid/os/Vibrator;[J[I)V
    .locals 2

    .line 1
    sget v0, Landroid/os/Build$VERSION;->SDK_INT:I

    .line 2
    .line 3
    const/16 v1, 0x1a

    .line 4
    .line 5
    if-ge v0, v1, :cond_0

    .line 6
    .line 7
    invoke-direct {p0, p1, p2}, Lcom/dsh/mobile/HapticModule;->legacyPattern(Landroid/os/Vibrator;[J)V

    .line 8
    .line 9
    .line 10
    return-void

    .line 11
    :cond_0
    iget-boolean v0, p0, Lcom/dsh/mobile/HapticModule;->richHaptics:Z

    .line 12
    .line 13
    if-nez v0, :cond_1

    .line 14
    .line 15
    invoke-static {p2}, Lk90;->k([J)Landroid/os/VibrationEffect;

    .line 16
    .line 17
    .line 18
    move-result-object p2

    .line 19
    invoke-virtual {p2}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 20
    .line 21
    .line 22
    invoke-direct {p0, p1, p2}, Lcom/dsh/mobile/HapticModule;->buzz(Landroid/os/Vibrator;Landroid/os/VibrationEffect;)V

    .line 23
    .line 24
    .line 25
    return-void

    .line 26
    :cond_1
    invoke-static {p2, p3}, Lk90;->l([J[I)Landroid/os/VibrationEffect;

    .line 27
    .line 28
    .line 29
    move-result-object p2

    .line 30
    invoke-virtual {p2}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 31
    .line 32
    .line 33
    invoke-direct {p0, p1, p2}, Lcom/dsh/mobile/HapticModule;->buzz(Landroid/os/Vibrator;Landroid/os/VibrationEffect;)V

    .line 34
    .line 35
    .line 36
    return-void
.end method

.method private final playApprove(Landroid/os/Vibrator;)V
    .locals 4

    .line 1
    const/4 v0, 0x4

    .line 2
    new-array v0, v0, [J

    .line 3
    .line 4
    fill-array-data v0, :array_0

    .line 5
    .line 6
    .line 7
    const/16 v1, 0x5a

    .line 8
    .line 9
    const/16 v2, 0xb4

    .line 10
    .line 11
    const/4 v3, 0x0

    .line 12
    filled-new-array {v3, v1, v3, v2}, [I

    .line 13
    .line 14
    .line 15
    move-result-object v1

    .line 16
    invoke-direct {p0, p1, v0, v1}, Lcom/dsh/mobile/HapticModule;->pattern(Landroid/os/Vibrator;[J[I)V

    .line 17
    .line 18
    .line 19
    return-void

    .line 20
    nop

    .line 21
    :array_0
    .array-data 8
        0x0
        0x10
        0x46
        0x14
    .end array-data
.end method

.method private final playPair(Landroid/os/Vibrator;)V
    .locals 2

    .line 1
    const/4 v0, 0x6

    .line 2
    new-array v1, v0, [J

    .line 3
    .line 4
    fill-array-data v1, :array_0

    .line 5
    .line 6
    .line 7
    new-array v0, v0, [I

    .line 8
    .line 9
    fill-array-data v0, :array_1

    .line 10
    .line 11
    .line 12
    invoke-direct {p0, p1, v1, v0}, Lcom/dsh/mobile/HapticModule;->pattern(Landroid/os/Vibrator;[J[I)V

    .line 13
    .line 14
    .line 15
    return-void

    .line 16
    nop

    .line 17
    :array_0
    .array-data 8
        0x0
        0x12
        0x46
        0x12
        0x46
        0x16
    .end array-data

    .line 18
    .line 19
    .line 20
    .line 21
    .line 22
    .line 23
    .line 24
    .line 25
    :array_1
    .array-data 4
        0x0
        0x6e
        0x0
        0x96
        0x0
        0xc8
    .end array-data
.end method

.method private final playReject(Landroid/os/Vibrator;)V
    .locals 3

    .line 1
    const/4 v0, 0x4

    .line 2
    new-array v0, v0, [J

    .line 3
    .line 4
    fill-array-data v0, :array_0

    .line 5
    .line 6
    .line 7
    const/4 v1, 0x0

    .line 8
    const/16 v2, 0xb4

    .line 9
    .line 10
    filled-new-array {v1, v2, v1, v2}, [I

    .line 11
    .line 12
    .line 13
    move-result-object v1

    .line 14
    invoke-direct {p0, p1, v0, v1}, Lcom/dsh/mobile/HapticModule;->pattern(Landroid/os/Vibrator;[J[I)V

    .line 15
    .line 16
    .line 17
    return-void

    .line 18
    nop

    .line 19
    :array_0
    .array-data 8
        0x0
        0x16
        0x3c
        0x16
    .end array-data
.end method

.method private final playSend(Landroid/os/Vibrator;)V
    .locals 6

    .line 1
    const-wide/16 v3, 0xc

    .line 2
    .line 3
    const/16 v5, 0x50

    .line 4
    .line 5
    const/4 v2, 0x0

    .line 6
    move-object v0, p0

    .line 7
    move-object v1, p1

    .line 8
    invoke-direct/range {v0 .. v5}, Lcom/dsh/mobile/HapticModule;->impact(Landroid/os/Vibrator;IJI)V

    .line 9
    .line 10
    .line 11
    return-void
.end method

.method private final playStop(Landroid/os/Vibrator;)V
    .locals 6

    .line 1
    const-wide/16 v3, 0x12

    .line 2
    .line 3
    const/16 v5, 0xa0

    .line 4
    .line 5
    const/4 v2, 0x5

    .line 6
    move-object v0, p0

    .line 7
    move-object v1, p1

    .line 8
    invoke-direct/range {v0 .. v5}, Lcom/dsh/mobile/HapticModule;->impact(Landroid/os/Vibrator;IJI)V

    .line 9
    .line 10
    .line 11
    return-void
.end method

.method private final playTick(Landroid/os/Vibrator;)V
    .locals 9

    .line 1
    invoke-static {}, Landroid/os/SystemClock;->uptimeMillis()J

    .line 2
    .line 3
    .line 4
    move-result-wide v0

    .line 5
    sget-wide v2, Lcom/dsh/mobile/HapticModule;->lastTickAt:J

    .line 6
    .line 7
    sub-long v2, v0, v2

    .line 8
    .line 9
    const-wide/16 v4, 0x28

    .line 10
    .line 11
    cmp-long v2, v2, v4

    .line 12
    .line 13
    if-gez v2, :cond_0

    .line 14
    .line 15
    return-void

    .line 16
    :cond_0
    sput-wide v0, Lcom/dsh/mobile/HapticModule;->lastTickAt:J

    .line 17
    .line 18
    const-wide/16 v6, 0x6

    .line 19
    .line 20
    const/16 v8, 0x3c

    .line 21
    .line 22
    const/4 v5, 0x2

    .line 23
    move-object v3, p0

    .line 24
    move-object v4, p1

    .line 25
    invoke-direct/range {v3 .. v8}, Lcom/dsh/mobile/HapticModule;->impact(Landroid/os/Vibrator;IJI)V

    .line 26
    .line 27
    .line 28
    return-void
.end method


# virtual methods
.method public getName()Ljava/lang/String;
    .locals 0

    .line 1
    const-string p0, "DSHHaptic"

    .line 2
    .line 3
    return-object p0
.end method

.method public final isSupported()Z
    .locals 0
    .annotation runtime Lcom/facebook/react/bridge/ReactMethod;
        isBlockingSynchronousMethod = true
    .end annotation

    .line 1
    iget-boolean p0, p0, Lcom/dsh/mobile/HapticModule;->hasVibrator:Z

    .line 2
    .line 3
    return p0
.end method

.method public final play(Ljava/lang/String;)V
    .locals 2
    .annotation runtime Lcom/facebook/react/bridge/ReactMethod;
    .end annotation

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    iget-boolean v0, p0, Lcom/dsh/mobile/HapticModule;->hasVibrator:Z

    .line 5
    .line 6
    if-eqz v0, :cond_0

    .line 7
    .line 8
    iget-object v0, p0, Lcom/dsh/mobile/HapticModule;->vibrator:Landroid/os/Vibrator;

    .line 9
    .line 10
    if-eqz v0, :cond_0

    .line 11
    .line 12
    invoke-virtual {p1}, Ljava/lang/String;->hashCode()I

    .line 13
    .line 14
    .line 15
    move-result v1

    .line 16
    sparse-switch v1, :sswitch_data_0

    .line 17
    .line 18
    .line 19
    goto :goto_0

    .line 20
    :sswitch_0
    const-string v1, "tick"

    .line 21
    .line 22
    invoke-virtual {p1, v1}, Ljava/lang/String;->equals(Ljava/lang/Object;)Z

    .line 23
    .line 24
    .line 25
    move-result p1

    .line 26
    if-eqz p1, :cond_0

    .line 27
    .line 28
    invoke-direct {p0, v0}, Lcom/dsh/mobile/HapticModule;->playTick(Landroid/os/Vibrator;)V

    .line 29
    .line 30
    .line 31
    return-void

    .line 32
    :sswitch_1
    const-string v1, "stop"

    .line 33
    .line 34
    invoke-virtual {p1, v1}, Ljava/lang/String;->equals(Ljava/lang/Object;)Z

    .line 35
    .line 36
    .line 37
    move-result p1

    .line 38
    if-eqz p1, :cond_0

    .line 39
    .line 40
    invoke-direct {p0, v0}, Lcom/dsh/mobile/HapticModule;->playStop(Landroid/os/Vibrator;)V

    .line 41
    .line 42
    .line 43
    return-void

    .line 44
    :sswitch_2
    const-string v1, "send"

    .line 45
    .line 46
    invoke-virtual {p1, v1}, Ljava/lang/String;->equals(Ljava/lang/Object;)Z

    .line 47
    .line 48
    .line 49
    move-result p1

    .line 50
    if-eqz p1, :cond_0

    .line 51
    .line 52
    invoke-direct {p0, v0}, Lcom/dsh/mobile/HapticModule;->playSend(Landroid/os/Vibrator;)V

    .line 53
    .line 54
    .line 55
    return-void

    .line 56
    :sswitch_3
    const-string v1, "pair"

    .line 57
    .line 58
    invoke-virtual {p1, v1}, Ljava/lang/String;->equals(Ljava/lang/Object;)Z

    .line 59
    .line 60
    .line 61
    move-result p1

    .line 62
    if-eqz p1, :cond_0

    .line 63
    .line 64
    invoke-direct {p0, v0}, Lcom/dsh/mobile/HapticModule;->playPair(Landroid/os/Vibrator;)V

    .line 65
    .line 66
    .line 67
    return-void

    .line 68
    :sswitch_4
    const-string v1, "approve"

    .line 69
    .line 70
    invoke-virtual {p1, v1}, Ljava/lang/String;->equals(Ljava/lang/Object;)Z

    .line 71
    .line 72
    .line 73
    move-result p1

    .line 74
    if-eqz p1, :cond_0

    .line 75
    .line 76
    invoke-direct {p0, v0}, Lcom/dsh/mobile/HapticModule;->playApprove(Landroid/os/Vibrator;)V

    .line 77
    .line 78
    .line 79
    return-void

    .line 80
    :sswitch_5
    const-string v1, "reject"

    .line 81
    .line 82
    invoke-virtual {p1, v1}, Ljava/lang/String;->equals(Ljava/lang/Object;)Z

    .line 83
    .line 84
    .line 85
    move-result p1

    .line 86
    if-nez p1, :cond_1

    .line 87
    .line 88
    :cond_0
    :goto_0
    return-void

    .line 89
    :cond_1
    invoke-direct {p0, v0}, Lcom/dsh/mobile/HapticModule;->playReject(Landroid/os/Vibrator;)V

    .line 90
    .line 91
    .line 92
    return-void

    .line 93
    :sswitch_data_0
    .sparse-switch
        -0x37b68c61 -> :sswitch_5
        -0x2f44fcb3 -> :sswitch_4
        0x3462da -> :sswitch_3
        0x35cf88 -> :sswitch_2
        0x360802 -> :sswitch_1
        0x36519d -> :sswitch_0
    .end sparse-switch
.end method
