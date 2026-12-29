.class public final Lcom/margelo/nitro/camera/CameraOutputConfiguration;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"


# annotations
.annotation system Ldalvik/annotation/MemberClasses;
    value = {
        Lcom/margelo/nitro/camera/CameraOutputConfiguration$Companion;
    }
.end annotation


# static fields
.field public static final Companion:Lcom/margelo/nitro/camera/CameraOutputConfiguration$Companion;


# instance fields
.field private final mirrorMode:Lcom/margelo/nitro/camera/MirrorMode;

.field private final output:Lcom/margelo/nitro/camera/HybridCameraOutputSpec;


# direct methods
.method static constructor <clinit>()V
    .locals 1

    .line 1
    new-instance v0, Lcom/margelo/nitro/camera/CameraOutputConfiguration$Companion;

    .line 2
    .line 3
    invoke-direct {v0}, Ljava/lang/Object;-><init>()V

    .line 4
    .line 5
    .line 6
    sput-object v0, Lcom/margelo/nitro/camera/CameraOutputConfiguration;->Companion:Lcom/margelo/nitro/camera/CameraOutputConfiguration$Companion;

    .line 7
    .line 8
    return-void
.end method

.method public constructor <init>(Lcom/margelo/nitro/camera/MirrorMode;Lcom/margelo/nitro/camera/HybridCameraOutputSpec;)V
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
    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    .line 8
    .line 9
    .line 10
    iput-object p1, p0, Lcom/margelo/nitro/camera/CameraOutputConfiguration;->mirrorMode:Lcom/margelo/nitro/camera/MirrorMode;

    .line 11
    .line 12
    iput-object p2, p0, Lcom/margelo/nitro/camera/CameraOutputConfiguration;->output:Lcom/margelo/nitro/camera/HybridCameraOutputSpec;

    .line 13
    .line 14
    return-void
.end method

.method public static synthetic copy$default(Lcom/margelo/nitro/camera/CameraOutputConfiguration;Lcom/margelo/nitro/camera/MirrorMode;Lcom/margelo/nitro/camera/HybridCameraOutputSpec;ILjava/lang/Object;)Lcom/margelo/nitro/camera/CameraOutputConfiguration;
    .locals 0

    .line 1
    and-int/lit8 p4, p3, 0x1

    .line 2
    .line 3
    if-eqz p4, :cond_0

    .line 4
    .line 5
    iget-object p1, p0, Lcom/margelo/nitro/camera/CameraOutputConfiguration;->mirrorMode:Lcom/margelo/nitro/camera/MirrorMode;

    .line 6
    .line 7
    :cond_0
    and-int/lit8 p3, p3, 0x2

    .line 8
    .line 9
    if-eqz p3, :cond_1

    .line 10
    .line 11
    iget-object p2, p0, Lcom/margelo/nitro/camera/CameraOutputConfiguration;->output:Lcom/margelo/nitro/camera/HybridCameraOutputSpec;

    .line 12
    .line 13
    :cond_1
    invoke-virtual {p0, p1, p2}, Lcom/margelo/nitro/camera/CameraOutputConfiguration;->copy(Lcom/margelo/nitro/camera/MirrorMode;Lcom/margelo/nitro/camera/HybridCameraOutputSpec;)Lcom/margelo/nitro/camera/CameraOutputConfiguration;

    .line 14
    .line 15
    .line 16
    move-result-object p0

    .line 17
    return-object p0
.end method

.method private static final fromCpp(Lcom/margelo/nitro/camera/MirrorMode;Lcom/margelo/nitro/camera/HybridCameraOutputSpec;)Lcom/margelo/nitro/camera/CameraOutputConfiguration;
    .locals 1

    .line 1
    sget-object v0, Lcom/margelo/nitro/camera/CameraOutputConfiguration;->Companion:Lcom/margelo/nitro/camera/CameraOutputConfiguration$Companion;

    .line 2
    .line 3
    invoke-static {v0, p0, p1}, Lcom/margelo/nitro/camera/CameraOutputConfiguration$Companion;->a(Lcom/margelo/nitro/camera/CameraOutputConfiguration$Companion;Lcom/margelo/nitro/camera/MirrorMode;Lcom/margelo/nitro/camera/HybridCameraOutputSpec;)Lcom/margelo/nitro/camera/CameraOutputConfiguration;

    .line 4
    .line 5
    .line 6
    move-result-object p0

    .line 7
    return-object p0
.end method


# virtual methods
.method public final component1()Lcom/margelo/nitro/camera/MirrorMode;
    .locals 0

    .line 1
    iget-object p0, p0, Lcom/margelo/nitro/camera/CameraOutputConfiguration;->mirrorMode:Lcom/margelo/nitro/camera/MirrorMode;

    .line 2
    .line 3
    return-object p0
.end method

.method public final component2()Lcom/margelo/nitro/camera/HybridCameraOutputSpec;
    .locals 0

    .line 1
    iget-object p0, p0, Lcom/margelo/nitro/camera/CameraOutputConfiguration;->output:Lcom/margelo/nitro/camera/HybridCameraOutputSpec;

    .line 2
    .line 3
    return-object p0
.end method

.method public final copy(Lcom/margelo/nitro/camera/MirrorMode;Lcom/margelo/nitro/camera/HybridCameraOutputSpec;)Lcom/margelo/nitro/camera/CameraOutputConfiguration;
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
    new-instance p0, Lcom/margelo/nitro/camera/CameraOutputConfiguration;

    .line 8
    .line 9
    invoke-direct {p0, p1, p2}, Lcom/margelo/nitro/camera/CameraOutputConfiguration;-><init>(Lcom/margelo/nitro/camera/MirrorMode;Lcom/margelo/nitro/camera/HybridCameraOutputSpec;)V

    .line 10
    .line 11
    .line 12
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
    instance-of v1, p1, Lcom/margelo/nitro/camera/CameraOutputConfiguration;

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
    iget-object v1, p0, Lcom/margelo/nitro/camera/CameraOutputConfiguration;->mirrorMode:Lcom/margelo/nitro/camera/MirrorMode;

    .line 12
    .line 13
    check-cast p1, Lcom/margelo/nitro/camera/CameraOutputConfiguration;

    .line 14
    .line 15
    iget-object v3, p1, Lcom/margelo/nitro/camera/CameraOutputConfiguration;->mirrorMode:Lcom/margelo/nitro/camera/MirrorMode;

    .line 16
    .line 17
    invoke-static {v1, v3}, Ljava/util/Objects;->deepEquals(Ljava/lang/Object;Ljava/lang/Object;)Z

    .line 18
    .line 19
    .line 20
    move-result v1

    .line 21
    if-eqz v1, :cond_2

    .line 22
    .line 23
    iget-object p0, p0, Lcom/margelo/nitro/camera/CameraOutputConfiguration;->output:Lcom/margelo/nitro/camera/HybridCameraOutputSpec;

    .line 24
    .line 25
    iget-object p1, p1, Lcom/margelo/nitro/camera/CameraOutputConfiguration;->output:Lcom/margelo/nitro/camera/HybridCameraOutputSpec;

    .line 26
    .line 27
    invoke-static {p0, p1}, Ljava/util/Objects;->deepEquals(Ljava/lang/Object;Ljava/lang/Object;)Z

    .line 28
    .line 29
    .line 30
    move-result p0

    .line 31
    if-eqz p0, :cond_2

    .line 32
    .line 33
    return v0

    .line 34
    :cond_2
    return v2
.end method

.method public final getMirrorMode()Lcom/margelo/nitro/camera/MirrorMode;
    .locals 0

    .line 1
    iget-object p0, p0, Lcom/margelo/nitro/camera/CameraOutputConfiguration;->mirrorMode:Lcom/margelo/nitro/camera/MirrorMode;

    .line 2
    .line 3
    return-object p0
.end method

.method public final getOutput()Lcom/margelo/nitro/camera/HybridCameraOutputSpec;
    .locals 0

    .line 1
    iget-object p0, p0, Lcom/margelo/nitro/camera/CameraOutputConfiguration;->output:Lcom/margelo/nitro/camera/HybridCameraOutputSpec;

    .line 2
    .line 3
    return-object p0
.end method

.method public hashCode()I
    .locals 1

    .line 1
    iget-object v0, p0, Lcom/margelo/nitro/camera/CameraOutputConfiguration;->mirrorMode:Lcom/margelo/nitro/camera/MirrorMode;

    .line 2
    .line 3
    iget-object p0, p0, Lcom/margelo/nitro/camera/CameraOutputConfiguration;->output:Lcom/margelo/nitro/camera/HybridCameraOutputSpec;

    .line 4
    .line 5
    filled-new-array {v0, p0}, [Ljava/lang/Object;

    .line 6
    .line 7
    .line 8
    move-result-object p0

    .line 9
    invoke-static {p0}, Ljava/util/Arrays;->deepHashCode([Ljava/lang/Object;)I

    .line 10
    .line 11
    .line 12
    move-result p0

    .line 13
    return p0
.end method

.method public toString()Ljava/lang/String;
    .locals 3

    .line 1
    iget-object v0, p0, Lcom/margelo/nitro/camera/CameraOutputConfiguration;->mirrorMode:Lcom/margelo/nitro/camera/MirrorMode;

    .line 2
    .line 3
    iget-object p0, p0, Lcom/margelo/nitro/camera/CameraOutputConfiguration;->output:Lcom/margelo/nitro/camera/HybridCameraOutputSpec;

    .line 4
    .line 5
    new-instance v1, Ljava/lang/StringBuilder;

    .line 6
    .line 7
    const-string v2, "CameraOutputConfiguration(mirrorMode="

    .line 8
    .line 9
    invoke-direct {v1, v2}, Ljava/lang/StringBuilder;-><init>(Ljava/lang/String;)V

    .line 10
    .line 11
    .line 12
    invoke-virtual {v1, v0}, Ljava/lang/StringBuilder;->append(Ljava/lang/Object;)Ljava/lang/StringBuilder;

    .line 13
    .line 14
    .line 15
    const-string v0, ", output="

    .line 16
    .line 17
    invoke-virtual {v1, v0}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 18
    .line 19
    .line 20
    invoke-virtual {v1, p0}, Ljava/lang/StringBuilder;->append(Ljava/lang/Object;)Ljava/lang/StringBuilder;

    .line 21
    .line 22
    .line 23
    const-string p0, ")"

    .line 24
    .line 25
    invoke-virtual {v1, p0}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 26
    .line 27
    .line 28
    invoke-virtual {v1}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    .line 29
    .line 30
    .line 31
    move-result-object p0

    .line 32
    return-object p0
.end method
