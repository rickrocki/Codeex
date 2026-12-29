.class public final Lcom/margelo/nitro/camera/RecorderSettings;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"


# annotations
.annotation system Ldalvik/annotation/MemberClasses;
    value = {
        Lcom/margelo/nitro/camera/RecorderSettings$Companion;
    }
.end annotation


# static fields
.field public static final Companion:Lcom/margelo/nitro/camera/RecorderSettings$Companion;


# instance fields
.field private final filePath:Ljava/lang/String;

.field private final location:Lcom/margelo/nitro/camera/HybridLocationSpec;

.field private final maxDuration:Ljava/lang/Double;

.field private final maxFileSize:Ljava/lang/Double;


# direct methods
.method static constructor <clinit>()V
    .locals 1

    .line 1
    new-instance v0, Lcom/margelo/nitro/camera/RecorderSettings$Companion;

    .line 2
    .line 3
    invoke-direct {v0}, Ljava/lang/Object;-><init>()V

    .line 4
    .line 5
    .line 6
    sput-object v0, Lcom/margelo/nitro/camera/RecorderSettings;->Companion:Lcom/margelo/nitro/camera/RecorderSettings$Companion;

    .line 7
    .line 8
    return-void
.end method

.method public constructor <init>(Lcom/margelo/nitro/camera/HybridLocationSpec;Ljava/lang/String;Ljava/lang/Double;Ljava/lang/Double;)V
    .locals 0

    .line 1
    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    .line 2
    .line 3
    .line 4
    iput-object p1, p0, Lcom/margelo/nitro/camera/RecorderSettings;->location:Lcom/margelo/nitro/camera/HybridLocationSpec;

    .line 5
    .line 6
    iput-object p2, p0, Lcom/margelo/nitro/camera/RecorderSettings;->filePath:Ljava/lang/String;

    .line 7
    .line 8
    iput-object p3, p0, Lcom/margelo/nitro/camera/RecorderSettings;->maxDuration:Ljava/lang/Double;

    .line 9
    .line 10
    iput-object p4, p0, Lcom/margelo/nitro/camera/RecorderSettings;->maxFileSize:Ljava/lang/Double;

    .line 11
    .line 12
    return-void
.end method

.method public static synthetic copy$default(Lcom/margelo/nitro/camera/RecorderSettings;Lcom/margelo/nitro/camera/HybridLocationSpec;Ljava/lang/String;Ljava/lang/Double;Ljava/lang/Double;ILjava/lang/Object;)Lcom/margelo/nitro/camera/RecorderSettings;
    .locals 0

    .line 1
    and-int/lit8 p6, p5, 0x1

    .line 2
    .line 3
    if-eqz p6, :cond_0

    .line 4
    .line 5
    iget-object p1, p0, Lcom/margelo/nitro/camera/RecorderSettings;->location:Lcom/margelo/nitro/camera/HybridLocationSpec;

    .line 6
    .line 7
    :cond_0
    and-int/lit8 p6, p5, 0x2

    .line 8
    .line 9
    if-eqz p6, :cond_1

    .line 10
    .line 11
    iget-object p2, p0, Lcom/margelo/nitro/camera/RecorderSettings;->filePath:Ljava/lang/String;

    .line 12
    .line 13
    :cond_1
    and-int/lit8 p6, p5, 0x4

    .line 14
    .line 15
    if-eqz p6, :cond_2

    .line 16
    .line 17
    iget-object p3, p0, Lcom/margelo/nitro/camera/RecorderSettings;->maxDuration:Ljava/lang/Double;

    .line 18
    .line 19
    :cond_2
    and-int/lit8 p5, p5, 0x8

    .line 20
    .line 21
    if-eqz p5, :cond_3

    .line 22
    .line 23
    iget-object p4, p0, Lcom/margelo/nitro/camera/RecorderSettings;->maxFileSize:Ljava/lang/Double;

    .line 24
    .line 25
    :cond_3
    invoke-virtual {p0, p1, p2, p3, p4}, Lcom/margelo/nitro/camera/RecorderSettings;->copy(Lcom/margelo/nitro/camera/HybridLocationSpec;Ljava/lang/String;Ljava/lang/Double;Ljava/lang/Double;)Lcom/margelo/nitro/camera/RecorderSettings;

    .line 26
    .line 27
    .line 28
    move-result-object p0

    .line 29
    return-object p0
.end method

.method private static final fromCpp(Lcom/margelo/nitro/camera/HybridLocationSpec;Ljava/lang/String;Ljava/lang/Double;Ljava/lang/Double;)Lcom/margelo/nitro/camera/RecorderSettings;
    .locals 1

    .line 1
    sget-object v0, Lcom/margelo/nitro/camera/RecorderSettings;->Companion:Lcom/margelo/nitro/camera/RecorderSettings$Companion;

    .line 2
    .line 3
    invoke-static {v0, p0, p1, p2, p3}, Lcom/margelo/nitro/camera/RecorderSettings$Companion;->a(Lcom/margelo/nitro/camera/RecorderSettings$Companion;Lcom/margelo/nitro/camera/HybridLocationSpec;Ljava/lang/String;Ljava/lang/Double;Ljava/lang/Double;)Lcom/margelo/nitro/camera/RecorderSettings;

    .line 4
    .line 5
    .line 6
    move-result-object p0

    .line 7
    return-object p0
.end method


# virtual methods
.method public final component1()Lcom/margelo/nitro/camera/HybridLocationSpec;
    .locals 0

    .line 1
    iget-object p0, p0, Lcom/margelo/nitro/camera/RecorderSettings;->location:Lcom/margelo/nitro/camera/HybridLocationSpec;

    .line 2
    .line 3
    return-object p0
.end method

.method public final component2()Ljava/lang/String;
    .locals 0

    .line 1
    iget-object p0, p0, Lcom/margelo/nitro/camera/RecorderSettings;->filePath:Ljava/lang/String;

    .line 2
    .line 3
    return-object p0
.end method

.method public final component3()Ljava/lang/Double;
    .locals 0

    .line 1
    iget-object p0, p0, Lcom/margelo/nitro/camera/RecorderSettings;->maxDuration:Ljava/lang/Double;

    .line 2
    .line 3
    return-object p0
.end method

.method public final component4()Ljava/lang/Double;
    .locals 0

    .line 1
    iget-object p0, p0, Lcom/margelo/nitro/camera/RecorderSettings;->maxFileSize:Ljava/lang/Double;

    .line 2
    .line 3
    return-object p0
.end method

.method public final copy(Lcom/margelo/nitro/camera/HybridLocationSpec;Ljava/lang/String;Ljava/lang/Double;Ljava/lang/Double;)Lcom/margelo/nitro/camera/RecorderSettings;
    .locals 0

    .line 1
    new-instance p0, Lcom/margelo/nitro/camera/RecorderSettings;

    .line 2
    .line 3
    invoke-direct {p0, p1, p2, p3, p4}, Lcom/margelo/nitro/camera/RecorderSettings;-><init>(Lcom/margelo/nitro/camera/HybridLocationSpec;Ljava/lang/String;Ljava/lang/Double;Ljava/lang/Double;)V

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
    instance-of v1, p1, Lcom/margelo/nitro/camera/RecorderSettings;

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
    iget-object v1, p0, Lcom/margelo/nitro/camera/RecorderSettings;->location:Lcom/margelo/nitro/camera/HybridLocationSpec;

    .line 12
    .line 13
    check-cast p1, Lcom/margelo/nitro/camera/RecorderSettings;

    .line 14
    .line 15
    iget-object v3, p1, Lcom/margelo/nitro/camera/RecorderSettings;->location:Lcom/margelo/nitro/camera/HybridLocationSpec;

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
    iget-object v1, p0, Lcom/margelo/nitro/camera/RecorderSettings;->filePath:Ljava/lang/String;

    .line 24
    .line 25
    iget-object v3, p1, Lcom/margelo/nitro/camera/RecorderSettings;->filePath:Ljava/lang/String;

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
    iget-object v1, p0, Lcom/margelo/nitro/camera/RecorderSettings;->maxDuration:Ljava/lang/Double;

    .line 34
    .line 35
    iget-object v3, p1, Lcom/margelo/nitro/camera/RecorderSettings;->maxDuration:Ljava/lang/Double;

    .line 36
    .line 37
    invoke-static {v1, v3}, Ljava/util/Objects;->deepEquals(Ljava/lang/Object;Ljava/lang/Object;)Z

    .line 38
    .line 39
    .line 40
    move-result v1

    .line 41
    if-eqz v1, :cond_2

    .line 42
    .line 43
    iget-object p0, p0, Lcom/margelo/nitro/camera/RecorderSettings;->maxFileSize:Ljava/lang/Double;

    .line 44
    .line 45
    iget-object p1, p1, Lcom/margelo/nitro/camera/RecorderSettings;->maxFileSize:Ljava/lang/Double;

    .line 46
    .line 47
    invoke-static {p0, p1}, Ljava/util/Objects;->deepEquals(Ljava/lang/Object;Ljava/lang/Object;)Z

    .line 48
    .line 49
    .line 50
    move-result p0

    .line 51
    if-eqz p0, :cond_2

    .line 52
    .line 53
    return v0

    .line 54
    :cond_2
    return v2
.end method

.method public final getFilePath()Ljava/lang/String;
    .locals 0

    .line 1
    iget-object p0, p0, Lcom/margelo/nitro/camera/RecorderSettings;->filePath:Ljava/lang/String;

    .line 2
    .line 3
    return-object p0
.end method

.method public final getLocation()Lcom/margelo/nitro/camera/HybridLocationSpec;
    .locals 0

    .line 1
    iget-object p0, p0, Lcom/margelo/nitro/camera/RecorderSettings;->location:Lcom/margelo/nitro/camera/HybridLocationSpec;

    .line 2
    .line 3
    return-object p0
.end method

.method public final getMaxDuration()Ljava/lang/Double;
    .locals 0

    .line 1
    iget-object p0, p0, Lcom/margelo/nitro/camera/RecorderSettings;->maxDuration:Ljava/lang/Double;

    .line 2
    .line 3
    return-object p0
.end method

.method public final getMaxFileSize()Ljava/lang/Double;
    .locals 0

    .line 1
    iget-object p0, p0, Lcom/margelo/nitro/camera/RecorderSettings;->maxFileSize:Ljava/lang/Double;

    .line 2
    .line 3
    return-object p0
.end method

.method public hashCode()I
    .locals 3

    .line 1
    iget-object v0, p0, Lcom/margelo/nitro/camera/RecorderSettings;->location:Lcom/margelo/nitro/camera/HybridLocationSpec;

    .line 2
    .line 3
    iget-object v1, p0, Lcom/margelo/nitro/camera/RecorderSettings;->filePath:Ljava/lang/String;

    .line 4
    .line 5
    iget-object v2, p0, Lcom/margelo/nitro/camera/RecorderSettings;->maxDuration:Ljava/lang/Double;

    .line 6
    .line 7
    iget-object p0, p0, Lcom/margelo/nitro/camera/RecorderSettings;->maxFileSize:Ljava/lang/Double;

    .line 8
    .line 9
    filled-new-array {v0, v1, v2, p0}, [Ljava/lang/Object;

    .line 10
    .line 11
    .line 12
    move-result-object p0

    .line 13
    invoke-static {p0}, Ljava/util/Arrays;->deepHashCode([Ljava/lang/Object;)I

    .line 14
    .line 15
    .line 16
    move-result p0

    .line 17
    return p0
.end method

.method public toString()Ljava/lang/String;
    .locals 5

    .line 1
    iget-object v0, p0, Lcom/margelo/nitro/camera/RecorderSettings;->location:Lcom/margelo/nitro/camera/HybridLocationSpec;

    .line 2
    .line 3
    iget-object v1, p0, Lcom/margelo/nitro/camera/RecorderSettings;->filePath:Ljava/lang/String;

    .line 4
    .line 5
    iget-object v2, p0, Lcom/margelo/nitro/camera/RecorderSettings;->maxDuration:Ljava/lang/Double;

    .line 6
    .line 7
    iget-object p0, p0, Lcom/margelo/nitro/camera/RecorderSettings;->maxFileSize:Ljava/lang/Double;

    .line 8
    .line 9
    new-instance v3, Ljava/lang/StringBuilder;

    .line 10
    .line 11
    const-string v4, "RecorderSettings(location="

    .line 12
    .line 13
    invoke-direct {v3, v4}, Ljava/lang/StringBuilder;-><init>(Ljava/lang/String;)V

    .line 14
    .line 15
    .line 16
    invoke-virtual {v3, v0}, Ljava/lang/StringBuilder;->append(Ljava/lang/Object;)Ljava/lang/StringBuilder;

    .line 17
    .line 18
    .line 19
    const-string v0, ", filePath="

    .line 20
    .line 21
    invoke-virtual {v3, v0}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 22
    .line 23
    .line 24
    invoke-virtual {v3, v1}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 25
    .line 26
    .line 27
    const-string v0, ", maxDuration="

    .line 28
    .line 29
    invoke-virtual {v3, v0}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 30
    .line 31
    .line 32
    invoke-virtual {v3, v2}, Ljava/lang/StringBuilder;->append(Ljava/lang/Object;)Ljava/lang/StringBuilder;

    .line 33
    .line 34
    .line 35
    const-string v0, ", maxFileSize="

    .line 36
    .line 37
    invoke-virtual {v3, v0}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 38
    .line 39
    .line 40
    invoke-virtual {v3, p0}, Ljava/lang/StringBuilder;->append(Ljava/lang/Object;)Ljava/lang/StringBuilder;

    .line 41
    .line 42
    .line 43
    const-string p0, ")"

    .line 44
    .line 45
    invoke-virtual {v3, p0}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 46
    .line 47
    .line 48
    invoke-virtual {v3}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    .line 49
    .line 50
    .line 51
    move-result-object p0

    .line 52
    return-object p0
.end method
