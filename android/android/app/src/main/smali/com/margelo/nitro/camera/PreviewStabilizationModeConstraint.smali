.class public final Lcom/margelo/nitro/camera/PreviewStabilizationModeConstraint;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"


# annotations
.annotation system Ldalvik/annotation/MemberClasses;
    value = {
        Lcom/margelo/nitro/camera/PreviewStabilizationModeConstraint$Companion;
    }
.end annotation


# static fields
.field public static final Companion:Lcom/margelo/nitro/camera/PreviewStabilizationModeConstraint$Companion;


# instance fields
.field private final previewStabilizationMode:Lcom/margelo/nitro/camera/TargetStabilizationMode;


# direct methods
.method static constructor <clinit>()V
    .locals 1

    .line 1
    new-instance v0, Lcom/margelo/nitro/camera/PreviewStabilizationModeConstraint$Companion;

    .line 2
    .line 3
    invoke-direct {v0}, Ljava/lang/Object;-><init>()V

    .line 4
    .line 5
    .line 6
    sput-object v0, Lcom/margelo/nitro/camera/PreviewStabilizationModeConstraint;->Companion:Lcom/margelo/nitro/camera/PreviewStabilizationModeConstraint$Companion;

    .line 7
    .line 8
    return-void
.end method

.method public constructor <init>(Lcom/margelo/nitro/camera/TargetStabilizationMode;)V
    .locals 0

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    .line 5
    .line 6
    .line 7
    iput-object p1, p0, Lcom/margelo/nitro/camera/PreviewStabilizationModeConstraint;->previewStabilizationMode:Lcom/margelo/nitro/camera/TargetStabilizationMode;

    .line 8
    .line 9
    return-void
.end method

.method public static synthetic copy$default(Lcom/margelo/nitro/camera/PreviewStabilizationModeConstraint;Lcom/margelo/nitro/camera/TargetStabilizationMode;ILjava/lang/Object;)Lcom/margelo/nitro/camera/PreviewStabilizationModeConstraint;
    .locals 0

    .line 1
    and-int/lit8 p2, p2, 0x1

    .line 2
    .line 3
    if-eqz p2, :cond_0

    .line 4
    .line 5
    iget-object p1, p0, Lcom/margelo/nitro/camera/PreviewStabilizationModeConstraint;->previewStabilizationMode:Lcom/margelo/nitro/camera/TargetStabilizationMode;

    .line 6
    .line 7
    :cond_0
    invoke-virtual {p0, p1}, Lcom/margelo/nitro/camera/PreviewStabilizationModeConstraint;->copy(Lcom/margelo/nitro/camera/TargetStabilizationMode;)Lcom/margelo/nitro/camera/PreviewStabilizationModeConstraint;

    .line 8
    .line 9
    .line 10
    move-result-object p0

    .line 11
    return-object p0
.end method

.method private static final fromCpp(Lcom/margelo/nitro/camera/TargetStabilizationMode;)Lcom/margelo/nitro/camera/PreviewStabilizationModeConstraint;
    .locals 1

    .line 1
    sget-object v0, Lcom/margelo/nitro/camera/PreviewStabilizationModeConstraint;->Companion:Lcom/margelo/nitro/camera/PreviewStabilizationModeConstraint$Companion;

    .line 2
    .line 3
    invoke-static {v0, p0}, Lcom/margelo/nitro/camera/PreviewStabilizationModeConstraint$Companion;->a(Lcom/margelo/nitro/camera/PreviewStabilizationModeConstraint$Companion;Lcom/margelo/nitro/camera/TargetStabilizationMode;)Lcom/margelo/nitro/camera/PreviewStabilizationModeConstraint;

    .line 4
    .line 5
    .line 6
    move-result-object p0

    .line 7
    return-object p0
.end method


# virtual methods
.method public final component1()Lcom/margelo/nitro/camera/TargetStabilizationMode;
    .locals 0

    .line 1
    iget-object p0, p0, Lcom/margelo/nitro/camera/PreviewStabilizationModeConstraint;->previewStabilizationMode:Lcom/margelo/nitro/camera/TargetStabilizationMode;

    .line 2
    .line 3
    return-object p0
.end method

.method public final copy(Lcom/margelo/nitro/camera/TargetStabilizationMode;)Lcom/margelo/nitro/camera/PreviewStabilizationModeConstraint;
    .locals 0

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    new-instance p0, Lcom/margelo/nitro/camera/PreviewStabilizationModeConstraint;

    .line 5
    .line 6
    invoke-direct {p0, p1}, Lcom/margelo/nitro/camera/PreviewStabilizationModeConstraint;-><init>(Lcom/margelo/nitro/camera/TargetStabilizationMode;)V

    .line 7
    .line 8
    .line 9
    return-object p0
.end method

.method public equals(Ljava/lang/Object;)Z
    .locals 1

    .line 1
    if-ne p0, p1, :cond_0

    .line 2
    .line 3
    const/4 p0, 0x1

    .line 4
    return p0

    .line 5
    :cond_0
    instance-of v0, p1, Lcom/margelo/nitro/camera/PreviewStabilizationModeConstraint;

    .line 6
    .line 7
    if-nez v0, :cond_1

    .line 8
    .line 9
    const/4 p0, 0x0

    .line 10
    return p0

    .line 11
    :cond_1
    iget-object p0, p0, Lcom/margelo/nitro/camera/PreviewStabilizationModeConstraint;->previewStabilizationMode:Lcom/margelo/nitro/camera/TargetStabilizationMode;

    .line 12
    .line 13
    check-cast p1, Lcom/margelo/nitro/camera/PreviewStabilizationModeConstraint;

    .line 14
    .line 15
    iget-object p1, p1, Lcom/margelo/nitro/camera/PreviewStabilizationModeConstraint;->previewStabilizationMode:Lcom/margelo/nitro/camera/TargetStabilizationMode;

    .line 16
    .line 17
    invoke-static {p0, p1}, Ljava/util/Objects;->deepEquals(Ljava/lang/Object;Ljava/lang/Object;)Z

    .line 18
    .line 19
    .line 20
    move-result p0

    .line 21
    return p0
.end method

.method public final getPreviewStabilizationMode()Lcom/margelo/nitro/camera/TargetStabilizationMode;
    .locals 0

    .line 1
    iget-object p0, p0, Lcom/margelo/nitro/camera/PreviewStabilizationModeConstraint;->previewStabilizationMode:Lcom/margelo/nitro/camera/TargetStabilizationMode;

    .line 2
    .line 3
    return-object p0
.end method

.method public hashCode()I
    .locals 0

    .line 1
    iget-object p0, p0, Lcom/margelo/nitro/camera/PreviewStabilizationModeConstraint;->previewStabilizationMode:Lcom/margelo/nitro/camera/TargetStabilizationMode;

    .line 2
    .line 3
    filled-new-array {p0}, [Ljava/lang/Object;

    .line 4
    .line 5
    .line 6
    move-result-object p0

    .line 7
    invoke-static {p0}, Ljava/util/Arrays;->deepHashCode([Ljava/lang/Object;)I

    .line 8
    .line 9
    .line 10
    move-result p0

    .line 11
    return p0
.end method

.method public toString()Ljava/lang/String;
    .locals 2

    .line 1
    iget-object p0, p0, Lcom/margelo/nitro/camera/PreviewStabilizationModeConstraint;->previewStabilizationMode:Lcom/margelo/nitro/camera/TargetStabilizationMode;

    .line 2
    .line 3
    new-instance v0, Ljava/lang/StringBuilder;

    .line 4
    .line 5
    const-string v1, "PreviewStabilizationModeConstraint(previewStabilizationMode="

    .line 6
    .line 7
    invoke-direct {v0, v1}, Ljava/lang/StringBuilder;-><init>(Ljava/lang/String;)V

    .line 8
    .line 9
    .line 10
    invoke-virtual {v0, p0}, Ljava/lang/StringBuilder;->append(Ljava/lang/Object;)Ljava/lang/StringBuilder;

    .line 11
    .line 12
    .line 13
    const-string p0, ")"

    .line 14
    .line 15
    invoke-virtual {v0, p0}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 16
    .line 17
    .line 18
    invoke-virtual {v0}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    .line 19
    .line 20
    .line 21
    move-result-object p0

    .line 22
    return-object p0
.end method
