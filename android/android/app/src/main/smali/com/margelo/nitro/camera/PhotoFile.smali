.class public final Lcom/margelo/nitro/camera/PhotoFile;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"


# annotations
.annotation system Ldalvik/annotation/MemberClasses;
    value = {
        Lcom/margelo/nitro/camera/PhotoFile$Companion;
    }
.end annotation


# static fields
.field public static final Companion:Lcom/margelo/nitro/camera/PhotoFile$Companion;


# instance fields
.field private final containerFormat:Lcom/margelo/nitro/camera/PhotoContainerFormat;

.field private final filePath:Ljava/lang/String;

.field private final height:D

.field private final isMirrored:Z

.field private final isRawPhoto:Z

.field private final orientation:Lcom/margelo/nitro/camera/CameraOrientation;

.field private final timestamp:D

.field private final width:D


# direct methods
.method static constructor <clinit>()V
    .locals 1

    .line 1
    new-instance v0, Lcom/margelo/nitro/camera/PhotoFile$Companion;

    .line 2
    .line 3
    invoke-direct {v0}, Ljava/lang/Object;-><init>()V

    .line 4
    .line 5
    .line 6
    sput-object v0, Lcom/margelo/nitro/camera/PhotoFile;->Companion:Lcom/margelo/nitro/camera/PhotoFile$Companion;

    .line 7
    .line 8
    return-void
.end method

.method public constructor <init>(Ljava/lang/String;DDLcom/margelo/nitro/camera/CameraOrientation;ZDZLcom/margelo/nitro/camera/PhotoContainerFormat;)V
    .locals 0

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    invoke-virtual {p6}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 5
    .line 6
    .line 7
    invoke-virtual {p11}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 8
    .line 9
    .line 10
    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    .line 11
    .line 12
    .line 13
    iput-object p1, p0, Lcom/margelo/nitro/camera/PhotoFile;->filePath:Ljava/lang/String;

    .line 14
    .line 15
    iput-wide p2, p0, Lcom/margelo/nitro/camera/PhotoFile;->width:D

    .line 16
    .line 17
    iput-wide p4, p0, Lcom/margelo/nitro/camera/PhotoFile;->height:D

    .line 18
    .line 19
    iput-object p6, p0, Lcom/margelo/nitro/camera/PhotoFile;->orientation:Lcom/margelo/nitro/camera/CameraOrientation;

    .line 20
    .line 21
    iput-boolean p7, p0, Lcom/margelo/nitro/camera/PhotoFile;->isMirrored:Z

    .line 22
    .line 23
    iput-wide p8, p0, Lcom/margelo/nitro/camera/PhotoFile;->timestamp:D

    .line 24
    .line 25
    iput-boolean p10, p0, Lcom/margelo/nitro/camera/PhotoFile;->isRawPhoto:Z

    .line 26
    .line 27
    iput-object p11, p0, Lcom/margelo/nitro/camera/PhotoFile;->containerFormat:Lcom/margelo/nitro/camera/PhotoContainerFormat;

    .line 28
    .line 29
    return-void
.end method

.method public static synthetic copy$default(Lcom/margelo/nitro/camera/PhotoFile;Ljava/lang/String;DDLcom/margelo/nitro/camera/CameraOrientation;ZDZLcom/margelo/nitro/camera/PhotoContainerFormat;ILjava/lang/Object;)Lcom/margelo/nitro/camera/PhotoFile;
    .locals 0

    .line 1
    and-int/lit8 p13, p12, 0x1

    .line 2
    .line 3
    if-eqz p13, :cond_0

    .line 4
    .line 5
    iget-object p1, p0, Lcom/margelo/nitro/camera/PhotoFile;->filePath:Ljava/lang/String;

    .line 6
    .line 7
    :cond_0
    and-int/lit8 p13, p12, 0x2

    .line 8
    .line 9
    if-eqz p13, :cond_1

    .line 10
    .line 11
    iget-wide p2, p0, Lcom/margelo/nitro/camera/PhotoFile;->width:D

    .line 12
    .line 13
    :cond_1
    and-int/lit8 p13, p12, 0x4

    .line 14
    .line 15
    if-eqz p13, :cond_2

    .line 16
    .line 17
    iget-wide p4, p0, Lcom/margelo/nitro/camera/PhotoFile;->height:D

    .line 18
    .line 19
    :cond_2
    and-int/lit8 p13, p12, 0x8

    .line 20
    .line 21
    if-eqz p13, :cond_3

    .line 22
    .line 23
    iget-object p6, p0, Lcom/margelo/nitro/camera/PhotoFile;->orientation:Lcom/margelo/nitro/camera/CameraOrientation;

    .line 24
    .line 25
    :cond_3
    and-int/lit8 p13, p12, 0x10

    .line 26
    .line 27
    if-eqz p13, :cond_4

    .line 28
    .line 29
    iget-boolean p7, p0, Lcom/margelo/nitro/camera/PhotoFile;->isMirrored:Z

    .line 30
    .line 31
    :cond_4
    and-int/lit8 p13, p12, 0x20

    .line 32
    .line 33
    if-eqz p13, :cond_5

    .line 34
    .line 35
    iget-wide p8, p0, Lcom/margelo/nitro/camera/PhotoFile;->timestamp:D

    .line 36
    .line 37
    :cond_5
    and-int/lit8 p13, p12, 0x40

    .line 38
    .line 39
    if-eqz p13, :cond_6

    .line 40
    .line 41
    iget-boolean p10, p0, Lcom/margelo/nitro/camera/PhotoFile;->isRawPhoto:Z

    .line 42
    .line 43
    :cond_6
    and-int/lit16 p12, p12, 0x80

    .line 44
    .line 45
    if-eqz p12, :cond_7

    .line 46
    .line 47
    iget-object p11, p0, Lcom/margelo/nitro/camera/PhotoFile;->containerFormat:Lcom/margelo/nitro/camera/PhotoContainerFormat;

    .line 48
    .line 49
    :cond_7
    move p12, p10

    .line 50
    move-object p13, p11

    .line 51
    move-wide p10, p8

    .line 52
    move-object p8, p6

    .line 53
    move p9, p7

    .line 54
    move-wide p6, p4

    .line 55
    move-wide p4, p2

    .line 56
    move-object p2, p0

    .line 57
    move-object p3, p1

    .line 58
    invoke-virtual/range {p2 .. p13}, Lcom/margelo/nitro/camera/PhotoFile;->copy(Ljava/lang/String;DDLcom/margelo/nitro/camera/CameraOrientation;ZDZLcom/margelo/nitro/camera/PhotoContainerFormat;)Lcom/margelo/nitro/camera/PhotoFile;

    .line 59
    .line 60
    .line 61
    move-result-object p0

    .line 62
    return-object p0
.end method

.method private static final fromCpp(Ljava/lang/String;DDLcom/margelo/nitro/camera/CameraOrientation;ZDZLcom/margelo/nitro/camera/PhotoContainerFormat;)Lcom/margelo/nitro/camera/PhotoFile;
    .locals 12

    .line 1
    sget-object v0, Lcom/margelo/nitro/camera/PhotoFile;->Companion:Lcom/margelo/nitro/camera/PhotoFile$Companion;

    .line 2
    .line 3
    move-object v1, p0

    .line 4
    move-wide v2, p1

    .line 5
    move-wide v4, p3

    .line 6
    move-object/from16 v6, p5

    .line 7
    .line 8
    move/from16 v7, p6

    .line 9
    .line 10
    move-wide/from16 v8, p7

    .line 11
    .line 12
    move/from16 v10, p9

    .line 13
    .line 14
    move-object/from16 v11, p10

    .line 15
    .line 16
    invoke-static/range {v0 .. v11}, Lcom/margelo/nitro/camera/PhotoFile$Companion;->a(Lcom/margelo/nitro/camera/PhotoFile$Companion;Ljava/lang/String;DDLcom/margelo/nitro/camera/CameraOrientation;ZDZLcom/margelo/nitro/camera/PhotoContainerFormat;)Lcom/margelo/nitro/camera/PhotoFile;

    .line 17
    .line 18
    .line 19
    move-result-object p0

    .line 20
    return-object p0
.end method


# virtual methods
.method public final component1()Ljava/lang/String;
    .locals 0

    .line 1
    iget-object p0, p0, Lcom/margelo/nitro/camera/PhotoFile;->filePath:Ljava/lang/String;

    .line 2
    .line 3
    return-object p0
.end method

.method public final component2()D
    .locals 2

    .line 1
    iget-wide v0, p0, Lcom/margelo/nitro/camera/PhotoFile;->width:D

    .line 2
    .line 3
    return-wide v0
.end method

.method public final component3()D
    .locals 2

    .line 1
    iget-wide v0, p0, Lcom/margelo/nitro/camera/PhotoFile;->height:D

    .line 2
    .line 3
    return-wide v0
.end method

.method public final component4()Lcom/margelo/nitro/camera/CameraOrientation;
    .locals 0

    .line 1
    iget-object p0, p0, Lcom/margelo/nitro/camera/PhotoFile;->orientation:Lcom/margelo/nitro/camera/CameraOrientation;

    .line 2
    .line 3
    return-object p0
.end method

.method public final component5()Z
    .locals 0

    .line 1
    iget-boolean p0, p0, Lcom/margelo/nitro/camera/PhotoFile;->isMirrored:Z

    .line 2
    .line 3
    return p0
.end method

.method public final component6()D
    .locals 2

    .line 1
    iget-wide v0, p0, Lcom/margelo/nitro/camera/PhotoFile;->timestamp:D

    .line 2
    .line 3
    return-wide v0
.end method

.method public final component7()Z
    .locals 0

    .line 1
    iget-boolean p0, p0, Lcom/margelo/nitro/camera/PhotoFile;->isRawPhoto:Z

    .line 2
    .line 3
    return p0
.end method

.method public final component8()Lcom/margelo/nitro/camera/PhotoContainerFormat;
    .locals 0

    .line 1
    iget-object p0, p0, Lcom/margelo/nitro/camera/PhotoFile;->containerFormat:Lcom/margelo/nitro/camera/PhotoContainerFormat;

    .line 2
    .line 3
    return-object p0
.end method

.method public final copy(Ljava/lang/String;DDLcom/margelo/nitro/camera/CameraOrientation;ZDZLcom/margelo/nitro/camera/PhotoContainerFormat;)Lcom/margelo/nitro/camera/PhotoFile;
    .locals 0

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    invoke-virtual {p6}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 5
    .line 6
    .line 7
    invoke-virtual {p11}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 8
    .line 9
    .line 10
    new-instance p0, Lcom/margelo/nitro/camera/PhotoFile;

    .line 11
    .line 12
    invoke-direct/range {p0 .. p11}, Lcom/margelo/nitro/camera/PhotoFile;-><init>(Ljava/lang/String;DDLcom/margelo/nitro/camera/CameraOrientation;ZDZLcom/margelo/nitro/camera/PhotoContainerFormat;)V

    .line 13
    .line 14
    .line 15
    return-object p0
.end method

.method public equals(Ljava/lang/Object;)Z
    .locals 5

    .line 1
    const/4 v0, 0x1

    .line 2
    if-ne p0, p1, :cond_0

    .line 3
    .line 4
    return v0

    .line 5
    :cond_0
    instance-of v1, p1, Lcom/margelo/nitro/camera/PhotoFile;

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
    iget-object v1, p0, Lcom/margelo/nitro/camera/PhotoFile;->filePath:Ljava/lang/String;

    .line 12
    .line 13
    check-cast p1, Lcom/margelo/nitro/camera/PhotoFile;

    .line 14
    .line 15
    iget-object v3, p1, Lcom/margelo/nitro/camera/PhotoFile;->filePath:Ljava/lang/String;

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
    iget-wide v3, p0, Lcom/margelo/nitro/camera/PhotoFile;->width:D

    .line 24
    .line 25
    invoke-static {v3, v4}, Ljava/lang/Double;->valueOf(D)Ljava/lang/Double;

    .line 26
    .line 27
    .line 28
    move-result-object v1

    .line 29
    iget-wide v3, p1, Lcom/margelo/nitro/camera/PhotoFile;->width:D

    .line 30
    .line 31
    invoke-static {v3, v4}, Ljava/lang/Double;->valueOf(D)Ljava/lang/Double;

    .line 32
    .line 33
    .line 34
    move-result-object v3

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
    iget-wide v3, p0, Lcom/margelo/nitro/camera/PhotoFile;->height:D

    .line 42
    .line 43
    invoke-static {v3, v4}, Ljava/lang/Double;->valueOf(D)Ljava/lang/Double;

    .line 44
    .line 45
    .line 46
    move-result-object v1

    .line 47
    iget-wide v3, p1, Lcom/margelo/nitro/camera/PhotoFile;->height:D

    .line 48
    .line 49
    invoke-static {v3, v4}, Ljava/lang/Double;->valueOf(D)Ljava/lang/Double;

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
    iget-object v1, p0, Lcom/margelo/nitro/camera/PhotoFile;->orientation:Lcom/margelo/nitro/camera/CameraOrientation;

    .line 60
    .line 61
    iget-object v3, p1, Lcom/margelo/nitro/camera/PhotoFile;->orientation:Lcom/margelo/nitro/camera/CameraOrientation;

    .line 62
    .line 63
    invoke-static {v1, v3}, Ljava/util/Objects;->deepEquals(Ljava/lang/Object;Ljava/lang/Object;)Z

    .line 64
    .line 65
    .line 66
    move-result v1

    .line 67
    if-eqz v1, :cond_2

    .line 68
    .line 69
    iget-boolean v1, p0, Lcom/margelo/nitro/camera/PhotoFile;->isMirrored:Z

    .line 70
    .line 71
    invoke-static {v1}, Ljava/lang/Boolean;->valueOf(Z)Ljava/lang/Boolean;

    .line 72
    .line 73
    .line 74
    move-result-object v1

    .line 75
    iget-boolean v3, p1, Lcom/margelo/nitro/camera/PhotoFile;->isMirrored:Z

    .line 76
    .line 77
    invoke-static {v3}, Ljava/lang/Boolean;->valueOf(Z)Ljava/lang/Boolean;

    .line 78
    .line 79
    .line 80
    move-result-object v3

    .line 81
    invoke-static {v1, v3}, Ljava/util/Objects;->deepEquals(Ljava/lang/Object;Ljava/lang/Object;)Z

    .line 82
    .line 83
    .line 84
    move-result v1

    .line 85
    if-eqz v1, :cond_2

    .line 86
    .line 87
    iget-wide v3, p0, Lcom/margelo/nitro/camera/PhotoFile;->timestamp:D

    .line 88
    .line 89
    invoke-static {v3, v4}, Ljava/lang/Double;->valueOf(D)Ljava/lang/Double;

    .line 90
    .line 91
    .line 92
    move-result-object v1

    .line 93
    iget-wide v3, p1, Lcom/margelo/nitro/camera/PhotoFile;->timestamp:D

    .line 94
    .line 95
    invoke-static {v3, v4}, Ljava/lang/Double;->valueOf(D)Ljava/lang/Double;

    .line 96
    .line 97
    .line 98
    move-result-object v3

    .line 99
    invoke-static {v1, v3}, Ljava/util/Objects;->deepEquals(Ljava/lang/Object;Ljava/lang/Object;)Z

    .line 100
    .line 101
    .line 102
    move-result v1

    .line 103
    if-eqz v1, :cond_2

    .line 104
    .line 105
    iget-boolean v1, p0, Lcom/margelo/nitro/camera/PhotoFile;->isRawPhoto:Z

    .line 106
    .line 107
    invoke-static {v1}, Ljava/lang/Boolean;->valueOf(Z)Ljava/lang/Boolean;

    .line 108
    .line 109
    .line 110
    move-result-object v1

    .line 111
    iget-boolean v3, p1, Lcom/margelo/nitro/camera/PhotoFile;->isRawPhoto:Z

    .line 112
    .line 113
    invoke-static {v3}, Ljava/lang/Boolean;->valueOf(Z)Ljava/lang/Boolean;

    .line 114
    .line 115
    .line 116
    move-result-object v3

    .line 117
    invoke-static {v1, v3}, Ljava/util/Objects;->deepEquals(Ljava/lang/Object;Ljava/lang/Object;)Z

    .line 118
    .line 119
    .line 120
    move-result v1

    .line 121
    if-eqz v1, :cond_2

    .line 122
    .line 123
    iget-object p0, p0, Lcom/margelo/nitro/camera/PhotoFile;->containerFormat:Lcom/margelo/nitro/camera/PhotoContainerFormat;

    .line 124
    .line 125
    iget-object p1, p1, Lcom/margelo/nitro/camera/PhotoFile;->containerFormat:Lcom/margelo/nitro/camera/PhotoContainerFormat;

    .line 126
    .line 127
    invoke-static {p0, p1}, Ljava/util/Objects;->deepEquals(Ljava/lang/Object;Ljava/lang/Object;)Z

    .line 128
    .line 129
    .line 130
    move-result p0

    .line 131
    if-eqz p0, :cond_2

    .line 132
    .line 133
    return v0

    .line 134
    :cond_2
    return v2
.end method

.method public final getContainerFormat()Lcom/margelo/nitro/camera/PhotoContainerFormat;
    .locals 0

    .line 1
    iget-object p0, p0, Lcom/margelo/nitro/camera/PhotoFile;->containerFormat:Lcom/margelo/nitro/camera/PhotoContainerFormat;

    .line 2
    .line 3
    return-object p0
.end method

.method public final getFilePath()Ljava/lang/String;
    .locals 0

    .line 1
    iget-object p0, p0, Lcom/margelo/nitro/camera/PhotoFile;->filePath:Ljava/lang/String;

    .line 2
    .line 3
    return-object p0
.end method

.method public final getHeight()D
    .locals 2

    .line 1
    iget-wide v0, p0, Lcom/margelo/nitro/camera/PhotoFile;->height:D

    .line 2
    .line 3
    return-wide v0
.end method

.method public final getOrientation()Lcom/margelo/nitro/camera/CameraOrientation;
    .locals 0

    .line 1
    iget-object p0, p0, Lcom/margelo/nitro/camera/PhotoFile;->orientation:Lcom/margelo/nitro/camera/CameraOrientation;

    .line 2
    .line 3
    return-object p0
.end method

.method public final getTimestamp()D
    .locals 2

    .line 1
    iget-wide v0, p0, Lcom/margelo/nitro/camera/PhotoFile;->timestamp:D

    .line 2
    .line 3
    return-wide v0
.end method

.method public final getWidth()D
    .locals 2

    .line 1
    iget-wide v0, p0, Lcom/margelo/nitro/camera/PhotoFile;->width:D

    .line 2
    .line 3
    return-wide v0
.end method

.method public hashCode()I
    .locals 8

    .line 1
    iget-object v0, p0, Lcom/margelo/nitro/camera/PhotoFile;->filePath:Ljava/lang/String;

    .line 2
    .line 3
    iget-wide v1, p0, Lcom/margelo/nitro/camera/PhotoFile;->width:D

    .line 4
    .line 5
    invoke-static {v1, v2}, Ljava/lang/Double;->valueOf(D)Ljava/lang/Double;

    .line 6
    .line 7
    .line 8
    move-result-object v1

    .line 9
    iget-wide v2, p0, Lcom/margelo/nitro/camera/PhotoFile;->height:D

    .line 10
    .line 11
    invoke-static {v2, v3}, Ljava/lang/Double;->valueOf(D)Ljava/lang/Double;

    .line 12
    .line 13
    .line 14
    move-result-object v2

    .line 15
    iget-object v3, p0, Lcom/margelo/nitro/camera/PhotoFile;->orientation:Lcom/margelo/nitro/camera/CameraOrientation;

    .line 16
    .line 17
    iget-boolean v4, p0, Lcom/margelo/nitro/camera/PhotoFile;->isMirrored:Z

    .line 18
    .line 19
    invoke-static {v4}, Ljava/lang/Boolean;->valueOf(Z)Ljava/lang/Boolean;

    .line 20
    .line 21
    .line 22
    move-result-object v4

    .line 23
    iget-wide v5, p0, Lcom/margelo/nitro/camera/PhotoFile;->timestamp:D

    .line 24
    .line 25
    invoke-static {v5, v6}, Ljava/lang/Double;->valueOf(D)Ljava/lang/Double;

    .line 26
    .line 27
    .line 28
    move-result-object v5

    .line 29
    iget-boolean v6, p0, Lcom/margelo/nitro/camera/PhotoFile;->isRawPhoto:Z

    .line 30
    .line 31
    invoke-static {v6}, Ljava/lang/Boolean;->valueOf(Z)Ljava/lang/Boolean;

    .line 32
    .line 33
    .line 34
    move-result-object v6

    .line 35
    iget-object v7, p0, Lcom/margelo/nitro/camera/PhotoFile;->containerFormat:Lcom/margelo/nitro/camera/PhotoContainerFormat;

    .line 36
    .line 37
    filled-new-array/range {v0 .. v7}, [Ljava/lang/Object;

    .line 38
    .line 39
    .line 40
    move-result-object p0

    .line 41
    invoke-static {p0}, Ljava/util/Arrays;->deepHashCode([Ljava/lang/Object;)I

    .line 42
    .line 43
    .line 44
    move-result p0

    .line 45
    return p0
.end method

.method public final isMirrored()Z
    .locals 0

    .line 1
    iget-boolean p0, p0, Lcom/margelo/nitro/camera/PhotoFile;->isMirrored:Z

    .line 2
    .line 3
    return p0
.end method

.method public final isRawPhoto()Z
    .locals 0

    .line 1
    iget-boolean p0, p0, Lcom/margelo/nitro/camera/PhotoFile;->isRawPhoto:Z

    .line 2
    .line 3
    return p0
.end method

.method public toString()Ljava/lang/String;
    .locals 12

    .line 1
    iget-object v0, p0, Lcom/margelo/nitro/camera/PhotoFile;->filePath:Ljava/lang/String;

    .line 2
    .line 3
    iget-wide v1, p0, Lcom/margelo/nitro/camera/PhotoFile;->width:D

    .line 4
    .line 5
    iget-wide v3, p0, Lcom/margelo/nitro/camera/PhotoFile;->height:D

    .line 6
    .line 7
    iget-object v5, p0, Lcom/margelo/nitro/camera/PhotoFile;->orientation:Lcom/margelo/nitro/camera/CameraOrientation;

    .line 8
    .line 9
    iget-boolean v6, p0, Lcom/margelo/nitro/camera/PhotoFile;->isMirrored:Z

    .line 10
    .line 11
    iget-wide v7, p0, Lcom/margelo/nitro/camera/PhotoFile;->timestamp:D

    .line 12
    .line 13
    iget-boolean v9, p0, Lcom/margelo/nitro/camera/PhotoFile;->isRawPhoto:Z

    .line 14
    .line 15
    iget-object p0, p0, Lcom/margelo/nitro/camera/PhotoFile;->containerFormat:Lcom/margelo/nitro/camera/PhotoContainerFormat;

    .line 16
    .line 17
    new-instance v10, Ljava/lang/StringBuilder;

    .line 18
    .line 19
    const-string v11, "PhotoFile(filePath="

    .line 20
    .line 21
    invoke-direct {v10, v11}, Ljava/lang/StringBuilder;-><init>(Ljava/lang/String;)V

    .line 22
    .line 23
    .line 24
    invoke-virtual {v10, v0}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 25
    .line 26
    .line 27
    const-string v0, ", width="

    .line 28
    .line 29
    invoke-virtual {v10, v0}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 30
    .line 31
    .line 32
    invoke-virtual {v10, v1, v2}, Ljava/lang/StringBuilder;->append(D)Ljava/lang/StringBuilder;

    .line 33
    .line 34
    .line 35
    const-string v0, ", height="

    .line 36
    .line 37
    invoke-virtual {v10, v0}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 38
    .line 39
    .line 40
    invoke-virtual {v10, v3, v4}, Ljava/lang/StringBuilder;->append(D)Ljava/lang/StringBuilder;

    .line 41
    .line 42
    .line 43
    const-string v0, ", orientation="

    .line 44
    .line 45
    invoke-virtual {v10, v0}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 46
    .line 47
    .line 48
    invoke-virtual {v10, v5}, Ljava/lang/StringBuilder;->append(Ljava/lang/Object;)Ljava/lang/StringBuilder;

    .line 49
    .line 50
    .line 51
    const-string v0, ", isMirrored="

    .line 52
    .line 53
    invoke-virtual {v10, v0}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 54
    .line 55
    .line 56
    invoke-virtual {v10, v6}, Ljava/lang/StringBuilder;->append(Z)Ljava/lang/StringBuilder;

    .line 57
    .line 58
    .line 59
    const-string v0, ", timestamp="

    .line 60
    .line 61
    invoke-virtual {v10, v0}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 62
    .line 63
    .line 64
    invoke-virtual {v10, v7, v8}, Ljava/lang/StringBuilder;->append(D)Ljava/lang/StringBuilder;

    .line 65
    .line 66
    .line 67
    const-string v0, ", isRawPhoto="

    .line 68
    .line 69
    invoke-virtual {v10, v0}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 70
    .line 71
    .line 72
    invoke-virtual {v10, v9}, Ljava/lang/StringBuilder;->append(Z)Ljava/lang/StringBuilder;

    .line 73
    .line 74
    .line 75
    const-string v0, ", containerFormat="

    .line 76
    .line 77
    invoke-virtual {v10, v0}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 78
    .line 79
    .line 80
    invoke-virtual {v10, p0}, Ljava/lang/StringBuilder;->append(Ljava/lang/Object;)Ljava/lang/StringBuilder;

    .line 81
    .line 82
    .line 83
    const-string p0, ")"

    .line 84
    .line 85
    invoke-virtual {v10, p0}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 86
    .line 87
    .line 88
    invoke-virtual {v10}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    .line 89
    .line 90
    .line 91
    move-result-object p0

    .line 92
    return-object p0
.end method
