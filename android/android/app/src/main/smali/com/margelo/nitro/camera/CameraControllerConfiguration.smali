.class public final Lcom/margelo/nitro/camera/CameraControllerConfiguration;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"


# annotations
.annotation system Ldalvik/annotation/MemberClasses;
    value = {
        Lcom/margelo/nitro/camera/CameraControllerConfiguration$Companion;
    }
.end annotation


# static fields
.field public static final Companion:Lcom/margelo/nitro/camera/CameraControllerConfiguration$Companion;


# instance fields
.field private final enableDistortionCorrection:Ljava/lang/Boolean;

.field private final enableLowLightBoost:Ljava/lang/Boolean;

.field private final enableSmoothAutoFocus:Ljava/lang/Boolean;


# direct methods
.method static constructor <clinit>()V
    .locals 1

    .line 1
    new-instance v0, Lcom/margelo/nitro/camera/CameraControllerConfiguration$Companion;

    .line 2
    .line 3
    invoke-direct {v0}, Ljava/lang/Object;-><init>()V

    .line 4
    .line 5
    .line 6
    sput-object v0, Lcom/margelo/nitro/camera/CameraControllerConfiguration;->Companion:Lcom/margelo/nitro/camera/CameraControllerConfiguration$Companion;

    .line 7
    .line 8
    return-void
.end method

.method public constructor <init>(Ljava/lang/Boolean;Ljava/lang/Boolean;Ljava/lang/Boolean;)V
    .locals 0

    .line 1
    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    .line 2
    .line 3
    .line 4
    iput-object p1, p0, Lcom/margelo/nitro/camera/CameraControllerConfiguration;->enableLowLightBoost:Ljava/lang/Boolean;

    .line 5
    .line 6
    iput-object p2, p0, Lcom/margelo/nitro/camera/CameraControllerConfiguration;->enableSmoothAutoFocus:Ljava/lang/Boolean;

    .line 7
    .line 8
    iput-object p3, p0, Lcom/margelo/nitro/camera/CameraControllerConfiguration;->enableDistortionCorrection:Ljava/lang/Boolean;

    .line 9
    .line 10
    return-void
.end method

.method public static synthetic copy$default(Lcom/margelo/nitro/camera/CameraControllerConfiguration;Ljava/lang/Boolean;Ljava/lang/Boolean;Ljava/lang/Boolean;ILjava/lang/Object;)Lcom/margelo/nitro/camera/CameraControllerConfiguration;
    .locals 0

    .line 1
    and-int/lit8 p5, p4, 0x1

    .line 2
    .line 3
    if-eqz p5, :cond_0

    .line 4
    .line 5
    iget-object p1, p0, Lcom/margelo/nitro/camera/CameraControllerConfiguration;->enableLowLightBoost:Ljava/lang/Boolean;

    .line 6
    .line 7
    :cond_0
    and-int/lit8 p5, p4, 0x2

    .line 8
    .line 9
    if-eqz p5, :cond_1

    .line 10
    .line 11
    iget-object p2, p0, Lcom/margelo/nitro/camera/CameraControllerConfiguration;->enableSmoothAutoFocus:Ljava/lang/Boolean;

    .line 12
    .line 13
    :cond_1
    and-int/lit8 p4, p4, 0x4

    .line 14
    .line 15
    if-eqz p4, :cond_2

    .line 16
    .line 17
    iget-object p3, p0, Lcom/margelo/nitro/camera/CameraControllerConfiguration;->enableDistortionCorrection:Ljava/lang/Boolean;

    .line 18
    .line 19
    :cond_2
    invoke-virtual {p0, p1, p2, p3}, Lcom/margelo/nitro/camera/CameraControllerConfiguration;->copy(Ljava/lang/Boolean;Ljava/lang/Boolean;Ljava/lang/Boolean;)Lcom/margelo/nitro/camera/CameraControllerConfiguration;

    .line 20
    .line 21
    .line 22
    move-result-object p0

    .line 23
    return-object p0
.end method

.method private static final fromCpp(Ljava/lang/Boolean;Ljava/lang/Boolean;Ljava/lang/Boolean;)Lcom/margelo/nitro/camera/CameraControllerConfiguration;
    .locals 1

    .line 1
    sget-object v0, Lcom/margelo/nitro/camera/CameraControllerConfiguration;->Companion:Lcom/margelo/nitro/camera/CameraControllerConfiguration$Companion;

    .line 2
    .line 3
    invoke-static {v0, p0, p1, p2}, Lcom/margelo/nitro/camera/CameraControllerConfiguration$Companion;->a(Lcom/margelo/nitro/camera/CameraControllerConfiguration$Companion;Ljava/lang/Boolean;Ljava/lang/Boolean;Ljava/lang/Boolean;)Lcom/margelo/nitro/camera/CameraControllerConfiguration;

    .line 4
    .line 5
    .line 6
    move-result-object p0

    .line 7
    return-object p0
.end method


# virtual methods
.method public final component1()Ljava/lang/Boolean;
    .locals 0

    .line 1
    iget-object p0, p0, Lcom/margelo/nitro/camera/CameraControllerConfiguration;->enableLowLightBoost:Ljava/lang/Boolean;

    .line 2
    .line 3
    return-object p0
.end method

.method public final component2()Ljava/lang/Boolean;
    .locals 0

    .line 1
    iget-object p0, p0, Lcom/margelo/nitro/camera/CameraControllerConfiguration;->enableSmoothAutoFocus:Ljava/lang/Boolean;

    .line 2
    .line 3
    return-object p0
.end method

.method public final component3()Ljava/lang/Boolean;
    .locals 0

    .line 1
    iget-object p0, p0, Lcom/margelo/nitro/camera/CameraControllerConfiguration;->enableDistortionCorrection:Ljava/lang/Boolean;

    .line 2
    .line 3
    return-object p0
.end method

.method public final copy(Ljava/lang/Boolean;Ljava/lang/Boolean;Ljava/lang/Boolean;)Lcom/margelo/nitro/camera/CameraControllerConfiguration;
    .locals 0

    .line 1
    new-instance p0, Lcom/margelo/nitro/camera/CameraControllerConfiguration;

    .line 2
    .line 3
    invoke-direct {p0, p1, p2, p3}, Lcom/margelo/nitro/camera/CameraControllerConfiguration;-><init>(Ljava/lang/Boolean;Ljava/lang/Boolean;Ljava/lang/Boolean;)V

    .line 4
    .line 5
    .line 6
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
    instance-of v1, p1, Lcom/margelo/nitro/camera/CameraControllerConfiguration;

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
    iget-object v1, p0, Lcom/margelo/nitro/camera/CameraControllerConfiguration;->enableLowLightBoost:Ljava/lang/Boolean;

    .line 12
    .line 13
    check-cast p1, Lcom/margelo/nitro/camera/CameraControllerConfiguration;

    .line 14
    .line 15
    iget-object v3, p1, Lcom/margelo/nitro/camera/CameraControllerConfiguration;->enableLowLightBoost:Ljava/lang/Boolean;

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
    iget-object v1, p0, Lcom/margelo/nitro/camera/CameraControllerConfiguration;->enableSmoothAutoFocus:Ljava/lang/Boolean;

    .line 24
    .line 25
    iget-object v3, p1, Lcom/margelo/nitro/camera/CameraControllerConfiguration;->enableSmoothAutoFocus:Ljava/lang/Boolean;

    .line 26
    .line 27
    invoke-static {v1, v3}, Ljava/util/Objects;->deepEquals(Ljava/lang/Object;Ljava/lang/Object;)Z

    .line 28
    .line 29
    .line 30
    move-result v1

    .line 31
    if-eqz v1, :cond_2

    .line 32
    .line 33
    iget-object p0, p0, Lcom/margelo/nitro/camera/CameraControllerConfiguration;->enableDistortionCorrection:Ljava/lang/Boolean;

    .line 34
    .line 35
    iget-object p1, p1, Lcom/margelo/nitro/camera/CameraControllerConfiguration;->enableDistortionCorrection:Ljava/lang/Boolean;

    .line 36
    .line 37
    invoke-static {p0, p1}, Ljava/util/Objects;->deepEquals(Ljava/lang/Object;Ljava/lang/Object;)Z

    .line 38
    .line 39
    .line 40
    move-result p0

    .line 41
    if-eqz p0, :cond_2

    .line 42
    .line 43
    return v0

    .line 44
    :cond_2
    return v2
.end method

.method public final getEnableDistortionCorrection()Ljava/lang/Boolean;
    .locals 0

    .line 1
    iget-object p0, p0, Lcom/margelo/nitro/camera/CameraControllerConfiguration;->enableDistortionCorrection:Ljava/lang/Boolean;

    .line 2
    .line 3
    return-object p0
.end method

.method public final getEnableLowLightBoost()Ljava/lang/Boolean;
    .locals 0

    .line 1
    iget-object p0, p0, Lcom/margelo/nitro/camera/CameraControllerConfiguration;->enableLowLightBoost:Ljava/lang/Boolean;

    .line 2
    .line 3
    return-object p0
.end method

.method public final getEnableSmoothAutoFocus()Ljava/lang/Boolean;
    .locals 0

    .line 1
    iget-object p0, p0, Lcom/margelo/nitro/camera/CameraControllerConfiguration;->enableSmoothAutoFocus:Ljava/lang/Boolean;

    .line 2
    .line 3
    return-object p0
.end method

.method public hashCode()I
    .locals 2

    .line 1
    iget-object v0, p0, Lcom/margelo/nitro/camera/CameraControllerConfiguration;->enableLowLightBoost:Ljava/lang/Boolean;

    .line 2
    .line 3
    iget-object v1, p0, Lcom/margelo/nitro/camera/CameraControllerConfiguration;->enableSmoothAutoFocus:Ljava/lang/Boolean;

    .line 4
    .line 5
    iget-object p0, p0, Lcom/margelo/nitro/camera/CameraControllerConfiguration;->enableDistortionCorrection:Ljava/lang/Boolean;

    .line 6
    .line 7
    filled-new-array {v0, v1, p0}, [Ljava/lang/Object;

    .line 8
    .line 9
    .line 10
    move-result-object p0

    .line 11
    invoke-static {p0}, Ljava/util/Arrays;->deepHashCode([Ljava/lang/Object;)I

    .line 12
    .line 13
    .line 14
    move-result p0

    .line 15
    return p0
.end method

.method public toString()Ljava/lang/String;
    .locals 4

    .line 1
    iget-object v0, p0, Lcom/margelo/nitro/camera/CameraControllerConfiguration;->enableLowLightBoost:Ljava/lang/Boolean;

    .line 2
    .line 3
    iget-object v1, p0, Lcom/margelo/nitro/camera/CameraControllerConfiguration;->enableSmoothAutoFocus:Ljava/lang/Boolean;

    .line 4
    .line 5
    iget-object p0, p0, Lcom/margelo/nitro/camera/CameraControllerConfiguration;->enableDistortionCorrection:Ljava/lang/Boolean;

    .line 6
    .line 7
    new-instance v2, Ljava/lang/StringBuilder;

    .line 8
    .line 9
    const-string v3, "CameraControllerConfiguration(enableLowLightBoost="

    .line 10
    .line 11
    invoke-direct {v2, v3}, Ljava/lang/StringBuilder;-><init>(Ljava/lang/String;)V

    .line 12
    .line 13
    .line 14
    invoke-virtual {v2, v0}, Ljava/lang/StringBuilder;->append(Ljava/lang/Object;)Ljava/lang/StringBuilder;

    .line 15
    .line 16
    .line 17
    const-string v0, ", enableSmoothAutoFocus="

    .line 18
    .line 19
    invoke-virtual {v2, v0}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 20
    .line 21
    .line 22
    invoke-virtual {v2, v1}, Ljava/lang/StringBuilder;->append(Ljava/lang/Object;)Ljava/lang/StringBuilder;

    .line 23
    .line 24
    .line 25
    const-string v0, ", enableDistortionCorrection="

    .line 26
    .line 27
    invoke-virtual {v2, v0}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 28
    .line 29
    .line 30
    invoke-virtual {v2, p0}, Ljava/lang/StringBuilder;->append(Ljava/lang/Object;)Ljava/lang/StringBuilder;

    .line 31
    .line 32
    .line 33
    const-string p0, ")"

    .line 34
    .line 35
    invoke-virtual {v2, p0}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 36
    .line 37
    .line 38
    invoke-virtual {v2}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    .line 39
    .line 40
    .line 41
    move-result-object p0

    .line 42
    return-object p0
.end method
