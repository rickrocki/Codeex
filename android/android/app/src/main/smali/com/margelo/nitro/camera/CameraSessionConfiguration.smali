.class public final Lcom/margelo/nitro/camera/CameraSessionConfiguration;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"


# annotations
.annotation system Ldalvik/annotation/MemberClasses;
    value = {
        Lcom/margelo/nitro/camera/CameraSessionConfiguration$Companion;
    }
.end annotation


# static fields
.field public static final Companion:Lcom/margelo/nitro/camera/CameraSessionConfiguration$Companion;


# instance fields
.field private final allowBackgroundAudioPlayback:Ljava/lang/Boolean;

.field private final allowHapticsAndSystemSoundsPlayback:Ljava/lang/Boolean;


# direct methods
.method static constructor <clinit>()V
    .locals 1

    .line 1
    new-instance v0, Lcom/margelo/nitro/camera/CameraSessionConfiguration$Companion;

    .line 2
    .line 3
    invoke-direct {v0}, Ljava/lang/Object;-><init>()V

    .line 4
    .line 5
    .line 6
    sput-object v0, Lcom/margelo/nitro/camera/CameraSessionConfiguration;->Companion:Lcom/margelo/nitro/camera/CameraSessionConfiguration$Companion;

    .line 7
    .line 8
    return-void
.end method

.method public constructor <init>(Ljava/lang/Boolean;Ljava/lang/Boolean;)V
    .locals 0

    .line 1
    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    .line 2
    .line 3
    .line 4
    iput-object p1, p0, Lcom/margelo/nitro/camera/CameraSessionConfiguration;->allowHapticsAndSystemSoundsPlayback:Ljava/lang/Boolean;

    .line 5
    .line 6
    iput-object p2, p0, Lcom/margelo/nitro/camera/CameraSessionConfiguration;->allowBackgroundAudioPlayback:Ljava/lang/Boolean;

    .line 7
    .line 8
    return-void
.end method

.method public static synthetic copy$default(Lcom/margelo/nitro/camera/CameraSessionConfiguration;Ljava/lang/Boolean;Ljava/lang/Boolean;ILjava/lang/Object;)Lcom/margelo/nitro/camera/CameraSessionConfiguration;
    .locals 0

    .line 1
    and-int/lit8 p4, p3, 0x1

    .line 2
    .line 3
    if-eqz p4, :cond_0

    .line 4
    .line 5
    iget-object p1, p0, Lcom/margelo/nitro/camera/CameraSessionConfiguration;->allowHapticsAndSystemSoundsPlayback:Ljava/lang/Boolean;

    .line 6
    .line 7
    :cond_0
    and-int/lit8 p3, p3, 0x2

    .line 8
    .line 9
    if-eqz p3, :cond_1

    .line 10
    .line 11
    iget-object p2, p0, Lcom/margelo/nitro/camera/CameraSessionConfiguration;->allowBackgroundAudioPlayback:Ljava/lang/Boolean;

    .line 12
    .line 13
    :cond_1
    invoke-virtual {p0, p1, p2}, Lcom/margelo/nitro/camera/CameraSessionConfiguration;->copy(Ljava/lang/Boolean;Ljava/lang/Boolean;)Lcom/margelo/nitro/camera/CameraSessionConfiguration;

    .line 14
    .line 15
    .line 16
    move-result-object p0

    .line 17
    return-object p0
.end method

.method private static final fromCpp(Ljava/lang/Boolean;Ljava/lang/Boolean;)Lcom/margelo/nitro/camera/CameraSessionConfiguration;
    .locals 1

    .line 1
    sget-object v0, Lcom/margelo/nitro/camera/CameraSessionConfiguration;->Companion:Lcom/margelo/nitro/camera/CameraSessionConfiguration$Companion;

    .line 2
    .line 3
    invoke-static {v0, p0, p1}, Lcom/margelo/nitro/camera/CameraSessionConfiguration$Companion;->a(Lcom/margelo/nitro/camera/CameraSessionConfiguration$Companion;Ljava/lang/Boolean;Ljava/lang/Boolean;)Lcom/margelo/nitro/camera/CameraSessionConfiguration;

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
    iget-object p0, p0, Lcom/margelo/nitro/camera/CameraSessionConfiguration;->allowHapticsAndSystemSoundsPlayback:Ljava/lang/Boolean;

    .line 2
    .line 3
    return-object p0
.end method

.method public final component2()Ljava/lang/Boolean;
    .locals 0

    .line 1
    iget-object p0, p0, Lcom/margelo/nitro/camera/CameraSessionConfiguration;->allowBackgroundAudioPlayback:Ljava/lang/Boolean;

    .line 2
    .line 3
    return-object p0
.end method

.method public final copy(Ljava/lang/Boolean;Ljava/lang/Boolean;)Lcom/margelo/nitro/camera/CameraSessionConfiguration;
    .locals 0

    .line 1
    new-instance p0, Lcom/margelo/nitro/camera/CameraSessionConfiguration;

    .line 2
    .line 3
    invoke-direct {p0, p1, p2}, Lcom/margelo/nitro/camera/CameraSessionConfiguration;-><init>(Ljava/lang/Boolean;Ljava/lang/Boolean;)V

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
    instance-of v1, p1, Lcom/margelo/nitro/camera/CameraSessionConfiguration;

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
    iget-object v1, p0, Lcom/margelo/nitro/camera/CameraSessionConfiguration;->allowHapticsAndSystemSoundsPlayback:Ljava/lang/Boolean;

    .line 12
    .line 13
    check-cast p1, Lcom/margelo/nitro/camera/CameraSessionConfiguration;

    .line 14
    .line 15
    iget-object v3, p1, Lcom/margelo/nitro/camera/CameraSessionConfiguration;->allowHapticsAndSystemSoundsPlayback:Ljava/lang/Boolean;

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
    iget-object p0, p0, Lcom/margelo/nitro/camera/CameraSessionConfiguration;->allowBackgroundAudioPlayback:Ljava/lang/Boolean;

    .line 24
    .line 25
    iget-object p1, p1, Lcom/margelo/nitro/camera/CameraSessionConfiguration;->allowBackgroundAudioPlayback:Ljava/lang/Boolean;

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

.method public final getAllowBackgroundAudioPlayback()Ljava/lang/Boolean;
    .locals 0

    .line 1
    iget-object p0, p0, Lcom/margelo/nitro/camera/CameraSessionConfiguration;->allowBackgroundAudioPlayback:Ljava/lang/Boolean;

    .line 2
    .line 3
    return-object p0
.end method

.method public final getAllowHapticsAndSystemSoundsPlayback()Ljava/lang/Boolean;
    .locals 0

    .line 1
    iget-object p0, p0, Lcom/margelo/nitro/camera/CameraSessionConfiguration;->allowHapticsAndSystemSoundsPlayback:Ljava/lang/Boolean;

    .line 2
    .line 3
    return-object p0
.end method

.method public hashCode()I
    .locals 1

    .line 1
    iget-object v0, p0, Lcom/margelo/nitro/camera/CameraSessionConfiguration;->allowHapticsAndSystemSoundsPlayback:Ljava/lang/Boolean;

    .line 2
    .line 3
    iget-object p0, p0, Lcom/margelo/nitro/camera/CameraSessionConfiguration;->allowBackgroundAudioPlayback:Ljava/lang/Boolean;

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
    iget-object v0, p0, Lcom/margelo/nitro/camera/CameraSessionConfiguration;->allowHapticsAndSystemSoundsPlayback:Ljava/lang/Boolean;

    .line 2
    .line 3
    iget-object p0, p0, Lcom/margelo/nitro/camera/CameraSessionConfiguration;->allowBackgroundAudioPlayback:Ljava/lang/Boolean;

    .line 4
    .line 5
    new-instance v1, Ljava/lang/StringBuilder;

    .line 6
    .line 7
    const-string v2, "CameraSessionConfiguration(allowHapticsAndSystemSoundsPlayback="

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
    const-string v0, ", allowBackgroundAudioPlayback="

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
