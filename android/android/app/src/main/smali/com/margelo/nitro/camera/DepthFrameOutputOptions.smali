.class public final Lcom/margelo/nitro/camera/DepthFrameOutputOptions;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"


# annotations
.annotation system Ldalvik/annotation/MemberClasses;
    value = {
        Lcom/margelo/nitro/camera/DepthFrameOutputOptions$Companion;
    }
.end annotation


# static fields
.field public static final Companion:Lcom/margelo/nitro/camera/DepthFrameOutputOptions$Companion;


# instance fields
.field private final allowDeferredStart:Z

.field private final dropFramesWhileBusy:Z

.field private final enableFiltering:Z

.field private final enablePhysicalBufferRotation:Z

.field private final targetResolution:Lcom/margelo/nitro/camera/Size;


# direct methods
.method static constructor <clinit>()V
    .locals 1

    .line 1
    new-instance v0, Lcom/margelo/nitro/camera/DepthFrameOutputOptions$Companion;

    .line 2
    .line 3
    invoke-direct {v0}, Ljava/lang/Object;-><init>()V

    .line 4
    .line 5
    .line 6
    sput-object v0, Lcom/margelo/nitro/camera/DepthFrameOutputOptions;->Companion:Lcom/margelo/nitro/camera/DepthFrameOutputOptions$Companion;

    .line 7
    .line 8
    return-void
.end method

.method public constructor <init>(ZLcom/margelo/nitro/camera/Size;ZZZ)V
    .locals 0

    .line 1
    invoke-virtual {p2}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    .line 5
    .line 6
    .line 7
    iput-boolean p1, p0, Lcom/margelo/nitro/camera/DepthFrameOutputOptions;->enableFiltering:Z

    .line 8
    .line 9
    iput-object p2, p0, Lcom/margelo/nitro/camera/DepthFrameOutputOptions;->targetResolution:Lcom/margelo/nitro/camera/Size;

    .line 10
    .line 11
    iput-boolean p3, p0, Lcom/margelo/nitro/camera/DepthFrameOutputOptions;->enablePhysicalBufferRotation:Z

    .line 12
    .line 13
    iput-boolean p4, p0, Lcom/margelo/nitro/camera/DepthFrameOutputOptions;->dropFramesWhileBusy:Z

    .line 14
    .line 15
    iput-boolean p5, p0, Lcom/margelo/nitro/camera/DepthFrameOutputOptions;->allowDeferredStart:Z

    .line 16
    .line 17
    return-void
.end method

.method public static synthetic copy$default(Lcom/margelo/nitro/camera/DepthFrameOutputOptions;ZLcom/margelo/nitro/camera/Size;ZZZILjava/lang/Object;)Lcom/margelo/nitro/camera/DepthFrameOutputOptions;
    .locals 0

    .line 1
    and-int/lit8 p7, p6, 0x1

    .line 2
    .line 3
    if-eqz p7, :cond_0

    .line 4
    .line 5
    iget-boolean p1, p0, Lcom/margelo/nitro/camera/DepthFrameOutputOptions;->enableFiltering:Z

    .line 6
    .line 7
    :cond_0
    and-int/lit8 p7, p6, 0x2

    .line 8
    .line 9
    if-eqz p7, :cond_1

    .line 10
    .line 11
    iget-object p2, p0, Lcom/margelo/nitro/camera/DepthFrameOutputOptions;->targetResolution:Lcom/margelo/nitro/camera/Size;

    .line 12
    .line 13
    :cond_1
    and-int/lit8 p7, p6, 0x4

    .line 14
    .line 15
    if-eqz p7, :cond_2

    .line 16
    .line 17
    iget-boolean p3, p0, Lcom/margelo/nitro/camera/DepthFrameOutputOptions;->enablePhysicalBufferRotation:Z

    .line 18
    .line 19
    :cond_2
    and-int/lit8 p7, p6, 0x8

    .line 20
    .line 21
    if-eqz p7, :cond_3

    .line 22
    .line 23
    iget-boolean p4, p0, Lcom/margelo/nitro/camera/DepthFrameOutputOptions;->dropFramesWhileBusy:Z

    .line 24
    .line 25
    :cond_3
    and-int/lit8 p6, p6, 0x10

    .line 26
    .line 27
    if-eqz p6, :cond_4

    .line 28
    .line 29
    iget-boolean p5, p0, Lcom/margelo/nitro/camera/DepthFrameOutputOptions;->allowDeferredStart:Z

    .line 30
    .line 31
    :cond_4
    move p6, p4

    .line 32
    move p7, p5

    .line 33
    move-object p4, p2

    .line 34
    move p5, p3

    .line 35
    move-object p2, p0

    .line 36
    move p3, p1

    .line 37
    invoke-virtual/range {p2 .. p7}, Lcom/margelo/nitro/camera/DepthFrameOutputOptions;->copy(ZLcom/margelo/nitro/camera/Size;ZZZ)Lcom/margelo/nitro/camera/DepthFrameOutputOptions;

    .line 38
    .line 39
    .line 40
    move-result-object p0

    .line 41
    return-object p0
.end method

.method private static final fromCpp(ZLcom/margelo/nitro/camera/Size;ZZZ)Lcom/margelo/nitro/camera/DepthFrameOutputOptions;
    .locals 6

    .line 1
    sget-object v0, Lcom/margelo/nitro/camera/DepthFrameOutputOptions;->Companion:Lcom/margelo/nitro/camera/DepthFrameOutputOptions$Companion;

    .line 2
    .line 3
    move v1, p0

    .line 4
    move-object v2, p1

    .line 5
    move v3, p2

    .line 6
    move v4, p3

    .line 7
    move v5, p4

    .line 8
    invoke-static/range {v0 .. v5}, Lcom/margelo/nitro/camera/DepthFrameOutputOptions$Companion;->a(Lcom/margelo/nitro/camera/DepthFrameOutputOptions$Companion;ZLcom/margelo/nitro/camera/Size;ZZZ)Lcom/margelo/nitro/camera/DepthFrameOutputOptions;

    .line 9
    .line 10
    .line 11
    move-result-object p0

    .line 12
    return-object p0
.end method


# virtual methods
.method public final component1()Z
    .locals 0

    .line 1
    iget-boolean p0, p0, Lcom/margelo/nitro/camera/DepthFrameOutputOptions;->enableFiltering:Z

    .line 2
    .line 3
    return p0
.end method

.method public final component2()Lcom/margelo/nitro/camera/Size;
    .locals 0

    .line 1
    iget-object p0, p0, Lcom/margelo/nitro/camera/DepthFrameOutputOptions;->targetResolution:Lcom/margelo/nitro/camera/Size;

    .line 2
    .line 3
    return-object p0
.end method

.method public final component3()Z
    .locals 0

    .line 1
    iget-boolean p0, p0, Lcom/margelo/nitro/camera/DepthFrameOutputOptions;->enablePhysicalBufferRotation:Z

    .line 2
    .line 3
    return p0
.end method

.method public final component4()Z
    .locals 0

    .line 1
    iget-boolean p0, p0, Lcom/margelo/nitro/camera/DepthFrameOutputOptions;->dropFramesWhileBusy:Z

    .line 2
    .line 3
    return p0
.end method

.method public final component5()Z
    .locals 0

    .line 1
    iget-boolean p0, p0, Lcom/margelo/nitro/camera/DepthFrameOutputOptions;->allowDeferredStart:Z

    .line 2
    .line 3
    return p0
.end method

.method public final copy(ZLcom/margelo/nitro/camera/Size;ZZZ)Lcom/margelo/nitro/camera/DepthFrameOutputOptions;
    .locals 0

    .line 1
    invoke-virtual {p2}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    new-instance p0, Lcom/margelo/nitro/camera/DepthFrameOutputOptions;

    .line 5
    .line 6
    invoke-direct/range {p0 .. p5}, Lcom/margelo/nitro/camera/DepthFrameOutputOptions;-><init>(ZLcom/margelo/nitro/camera/Size;ZZZ)V

    .line 7
    .line 8
    .line 9
    return-object p0
.end method

.method public equals(Ljava/lang/Object;)Z
    .locals 4

    .line 1
    const/4 v0, 0x1

    .line 2
    if-ne p0, p1, :cond_0

    .line 3
    .line 4
    return v0

    .line 5
    :cond_0
    instance-of v1, p1, Lcom/margelo/nitro/camera/DepthFrameOutputOptions;

    .line 6
    .line 7
    const/4 v2, 0x0

    .line 8
    if-nez v1, :cond_1

    .line 9
    .line 10
    return v2

    .line 11
    :cond_1
    iget-boolean v1, p0, Lcom/margelo/nitro/camera/DepthFrameOutputOptions;->enableFiltering:Z

    .line 12
    .line 13
    invoke-static {v1}, Ljava/lang/Boolean;->valueOf(Z)Ljava/lang/Boolean;

    .line 14
    .line 15
    .line 16
    move-result-object v1

    .line 17
    check-cast p1, Lcom/margelo/nitro/camera/DepthFrameOutputOptions;

    .line 18
    .line 19
    iget-boolean v3, p1, Lcom/margelo/nitro/camera/DepthFrameOutputOptions;->enableFiltering:Z

    .line 20
    .line 21
    invoke-static {v3}, Ljava/lang/Boolean;->valueOf(Z)Ljava/lang/Boolean;

    .line 22
    .line 23
    .line 24
    move-result-object v3

    .line 25
    invoke-static {v1, v3}, Ljava/util/Objects;->deepEquals(Ljava/lang/Object;Ljava/lang/Object;)Z

    .line 26
    .line 27
    .line 28
    move-result v1

    .line 29
    if-eqz v1, :cond_2

    .line 30
    .line 31
    iget-object v1, p0, Lcom/margelo/nitro/camera/DepthFrameOutputOptions;->targetResolution:Lcom/margelo/nitro/camera/Size;

    .line 32
    .line 33
    iget-object v3, p1, Lcom/margelo/nitro/camera/DepthFrameOutputOptions;->targetResolution:Lcom/margelo/nitro/camera/Size;

    .line 34
    .line 35
    invoke-static {v1, v3}, Ljava/util/Objects;->deepEquals(Ljava/lang/Object;Ljava/lang/Object;)Z

    .line 36
    .line 37
    .line 38
    move-result v1

    .line 39
    if-eqz v1, :cond_2

    .line 40
    .line 41
    iget-boolean v1, p0, Lcom/margelo/nitro/camera/DepthFrameOutputOptions;->enablePhysicalBufferRotation:Z

    .line 42
    .line 43
    invoke-static {v1}, Ljava/lang/Boolean;->valueOf(Z)Ljava/lang/Boolean;

    .line 44
    .line 45
    .line 46
    move-result-object v1

    .line 47
    iget-boolean v3, p1, Lcom/margelo/nitro/camera/DepthFrameOutputOptions;->enablePhysicalBufferRotation:Z

    .line 48
    .line 49
    invoke-static {v3}, Ljava/lang/Boolean;->valueOf(Z)Ljava/lang/Boolean;

    .line 50
    .line 51
    .line 52
    move-result-object v3

    .line 53
    invoke-static {v1, v3}, Ljava/util/Objects;->deepEquals(Ljava/lang/Object;Ljava/lang/Object;)Z

    .line 54
    .line 55
    .line 56
    move-result v1

    .line 57
    if-eqz v1, :cond_2

    .line 58
    .line 59
    iget-boolean v1, p0, Lcom/margelo/nitro/camera/DepthFrameOutputOptions;->dropFramesWhileBusy:Z

    .line 60
    .line 61
    invoke-static {v1}, Ljava/lang/Boolean;->valueOf(Z)Ljava/lang/Boolean;

    .line 62
    .line 63
    .line 64
    move-result-object v1

    .line 65
    iget-boolean v3, p1, Lcom/margelo/nitro/camera/DepthFrameOutputOptions;->dropFramesWhileBusy:Z

    .line 66
    .line 67
    invoke-static {v3}, Ljava/lang/Boolean;->valueOf(Z)Ljava/lang/Boolean;

    .line 68
    .line 69
    .line 70
    move-result-object v3

    .line 71
    invoke-static {v1, v3}, Ljava/util/Objects;->deepEquals(Ljava/lang/Object;Ljava/lang/Object;)Z

    .line 72
    .line 73
    .line 74
    move-result v1

    .line 75
    if-eqz v1, :cond_2

    .line 76
    .line 77
    iget-boolean p0, p0, Lcom/margelo/nitro/camera/DepthFrameOutputOptions;->allowDeferredStart:Z

    .line 78
    .line 79
    invoke-static {p0}, Ljava/lang/Boolean;->valueOf(Z)Ljava/lang/Boolean;

    .line 80
    .line 81
    .line 82
    move-result-object p0

    .line 83
    iget-boolean p1, p1, Lcom/margelo/nitro/camera/DepthFrameOutputOptions;->allowDeferredStart:Z

    .line 84
    .line 85
    invoke-static {p1}, Ljava/lang/Boolean;->valueOf(Z)Ljava/lang/Boolean;

    .line 86
    .line 87
    .line 88
    move-result-object p1

    .line 89
    invoke-static {p0, p1}, Ljava/util/Objects;->deepEquals(Ljava/lang/Object;Ljava/lang/Object;)Z

    .line 90
    .line 91
    .line 92
    move-result p0

    .line 93
    if-eqz p0, :cond_2

    .line 94
    .line 95
    return v0

    .line 96
    :cond_2
    return v2
.end method

.method public final getAllowDeferredStart()Z
    .locals 0

    .line 1
    iget-boolean p0, p0, Lcom/margelo/nitro/camera/DepthFrameOutputOptions;->allowDeferredStart:Z

    .line 2
    .line 3
    return p0
.end method

.method public final getDropFramesWhileBusy()Z
    .locals 0

    .line 1
    iget-boolean p0, p0, Lcom/margelo/nitro/camera/DepthFrameOutputOptions;->dropFramesWhileBusy:Z

    .line 2
    .line 3
    return p0
.end method

.method public final getEnableFiltering()Z
    .locals 0

    .line 1
    iget-boolean p0, p0, Lcom/margelo/nitro/camera/DepthFrameOutputOptions;->enableFiltering:Z

    .line 2
    .line 3
    return p0
.end method

.method public final getEnablePhysicalBufferRotation()Z
    .locals 0

    .line 1
    iget-boolean p0, p0, Lcom/margelo/nitro/camera/DepthFrameOutputOptions;->enablePhysicalBufferRotation:Z

    .line 2
    .line 3
    return p0
.end method

.method public final getTargetResolution()Lcom/margelo/nitro/camera/Size;
    .locals 0

    .line 1
    iget-object p0, p0, Lcom/margelo/nitro/camera/DepthFrameOutputOptions;->targetResolution:Lcom/margelo/nitro/camera/Size;

    .line 2
    .line 3
    return-object p0
.end method

.method public hashCode()I
    .locals 4

    .line 1
    iget-boolean v0, p0, Lcom/margelo/nitro/camera/DepthFrameOutputOptions;->enableFiltering:Z

    .line 2
    .line 3
    invoke-static {v0}, Ljava/lang/Boolean;->valueOf(Z)Ljava/lang/Boolean;

    .line 4
    .line 5
    .line 6
    move-result-object v0

    .line 7
    iget-object v1, p0, Lcom/margelo/nitro/camera/DepthFrameOutputOptions;->targetResolution:Lcom/margelo/nitro/camera/Size;

    .line 8
    .line 9
    iget-boolean v2, p0, Lcom/margelo/nitro/camera/DepthFrameOutputOptions;->enablePhysicalBufferRotation:Z

    .line 10
    .line 11
    invoke-static {v2}, Ljava/lang/Boolean;->valueOf(Z)Ljava/lang/Boolean;

    .line 12
    .line 13
    .line 14
    move-result-object v2

    .line 15
    iget-boolean v3, p0, Lcom/margelo/nitro/camera/DepthFrameOutputOptions;->dropFramesWhileBusy:Z

    .line 16
    .line 17
    invoke-static {v3}, Ljava/lang/Boolean;->valueOf(Z)Ljava/lang/Boolean;

    .line 18
    .line 19
    .line 20
    move-result-object v3

    .line 21
    iget-boolean p0, p0, Lcom/margelo/nitro/camera/DepthFrameOutputOptions;->allowDeferredStart:Z

    .line 22
    .line 23
    invoke-static {p0}, Ljava/lang/Boolean;->valueOf(Z)Ljava/lang/Boolean;

    .line 24
    .line 25
    .line 26
    move-result-object p0

    .line 27
    filled-new-array {v0, v1, v2, v3, p0}, [Ljava/lang/Object;

    .line 28
    .line 29
    .line 30
    move-result-object p0

    .line 31
    invoke-static {p0}, Ljava/util/Arrays;->deepHashCode([Ljava/lang/Object;)I

    .line 32
    .line 33
    .line 34
    move-result p0

    .line 35
    return p0
.end method

.method public toString()Ljava/lang/String;
    .locals 6

    .line 1
    iget-boolean v0, p0, Lcom/margelo/nitro/camera/DepthFrameOutputOptions;->enableFiltering:Z

    .line 2
    .line 3
    iget-object v1, p0, Lcom/margelo/nitro/camera/DepthFrameOutputOptions;->targetResolution:Lcom/margelo/nitro/camera/Size;

    .line 4
    .line 5
    iget-boolean v2, p0, Lcom/margelo/nitro/camera/DepthFrameOutputOptions;->enablePhysicalBufferRotation:Z

    .line 6
    .line 7
    iget-boolean v3, p0, Lcom/margelo/nitro/camera/DepthFrameOutputOptions;->dropFramesWhileBusy:Z

    .line 8
    .line 9
    iget-boolean p0, p0, Lcom/margelo/nitro/camera/DepthFrameOutputOptions;->allowDeferredStart:Z

    .line 10
    .line 11
    new-instance v4, Ljava/lang/StringBuilder;

    .line 12
    .line 13
    const-string v5, "DepthFrameOutputOptions(enableFiltering="

    .line 14
    .line 15
    invoke-direct {v4, v5}, Ljava/lang/StringBuilder;-><init>(Ljava/lang/String;)V

    .line 16
    .line 17
    .line 18
    invoke-virtual {v4, v0}, Ljava/lang/StringBuilder;->append(Z)Ljava/lang/StringBuilder;

    .line 19
    .line 20
    .line 21
    const-string v0, ", targetResolution="

    .line 22
    .line 23
    invoke-virtual {v4, v0}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 24
    .line 25
    .line 26
    invoke-virtual {v4, v1}, Ljava/lang/StringBuilder;->append(Ljava/lang/Object;)Ljava/lang/StringBuilder;

    .line 27
    .line 28
    .line 29
    const-string v0, ", enablePhysicalBufferRotation="

    .line 30
    .line 31
    invoke-virtual {v4, v0}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 32
    .line 33
    .line 34
    invoke-virtual {v4, v2}, Ljava/lang/StringBuilder;->append(Z)Ljava/lang/StringBuilder;

    .line 35
    .line 36
    .line 37
    const-string v0, ", dropFramesWhileBusy="

    .line 38
    .line 39
    invoke-virtual {v4, v0}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 40
    .line 41
    .line 42
    invoke-virtual {v4, v3}, Ljava/lang/StringBuilder;->append(Z)Ljava/lang/StringBuilder;

    .line 43
    .line 44
    .line 45
    const-string v0, ", allowDeferredStart="

    .line 46
    .line 47
    invoke-virtual {v4, v0}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 48
    .line 49
    .line 50
    invoke-virtual {v4, p0}, Ljava/lang/StringBuilder;->append(Z)Ljava/lang/StringBuilder;

    .line 51
    .line 52
    .line 53
    const-string p0, ")"

    .line 54
    .line 55
    invoke-virtual {v4, p0}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 56
    .line 57
    .line 58
    invoke-virtual {v4}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    .line 59
    .line 60
    .line 61
    move-result-object p0

    .line 62
    return-object p0
.end method
