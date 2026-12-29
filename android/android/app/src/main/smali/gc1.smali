.class public final Lgc1;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"


# static fields
.field public static final c:Lgc1;


# instance fields
.field public final a:Landroid/graphics/Bitmap$Config;

.field public final b:Landroid/graphics/Bitmap$Config;


# direct methods
.method static constructor <clinit>()V
    .locals 2

    .line 1
    new-instance v0, Ltl0;

    .line 2
    .line 3
    const/16 v1, 0xd

    .line 4
    .line 5
    invoke-direct {v0, v1}, Ltl0;-><init>(B)V

    .line 6
    .line 7
    .line 8
    sget-object v1, Landroid/graphics/Bitmap$Config;->ARGB_8888:Landroid/graphics/Bitmap$Config;

    .line 9
    .line 10
    iput-object v1, v0, Ltl0;->X:Ljava/lang/Object;

    .line 11
    .line 12
    iput-object v1, v0, Ltl0;->Y:Ljava/lang/Object;

    .line 13
    .line 14
    new-instance v1, Lgc1;

    .line 15
    .line 16
    invoke-direct {v1, v0}, Lgc1;-><init>(Ltl0;)V

    .line 17
    .line 18
    .line 19
    sput-object v1, Lgc1;->c:Lgc1;

    .line 20
    .line 21
    return-void
.end method

.method public constructor <init>(Ltl0;)V
    .locals 1

    .line 1
    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    .line 2
    .line 3
    .line 4
    iget-object v0, p1, Ltl0;->X:Ljava/lang/Object;

    .line 5
    .line 6
    check-cast v0, Landroid/graphics/Bitmap$Config;

    .line 7
    .line 8
    iput-object v0, p0, Lgc1;->a:Landroid/graphics/Bitmap$Config;

    .line 9
    .line 10
    iget-object p1, p1, Ltl0;->Y:Ljava/lang/Object;

    .line 11
    .line 12
    check-cast p1, Landroid/graphics/Bitmap$Config;

    .line 13
    .line 14
    iput-object p1, p0, Lgc1;->b:Landroid/graphics/Bitmap$Config;

    .line 15
    .line 16
    return-void
.end method


# virtual methods
.method public final equals(Ljava/lang/Object;)Z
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
    const/4 v1, 0x0

    .line 6
    if-eqz p1, :cond_3

    .line 7
    .line 8
    const-class v2, Lgc1;

    .line 9
    .line 10
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 11
    .line 12
    .line 13
    move-result-object v3

    .line 14
    if-ne v2, v3, :cond_3

    .line 15
    .line 16
    check-cast p1, Lgc1;

    .line 17
    .line 18
    iget-object v2, p0, Lgc1;->a:Landroid/graphics/Bitmap$Config;

    .line 19
    .line 20
    iget-object v3, p1, Lgc1;->a:Landroid/graphics/Bitmap$Config;

    .line 21
    .line 22
    if-eq v2, v3, :cond_1

    .line 23
    .line 24
    return v1

    .line 25
    :cond_1
    iget-object p0, p0, Lgc1;->b:Landroid/graphics/Bitmap$Config;

    .line 26
    .line 27
    iget-object p1, p1, Lgc1;->b:Landroid/graphics/Bitmap$Config;

    .line 28
    .line 29
    if-eq p0, p1, :cond_2

    .line 30
    .line 31
    return v1

    .line 32
    :cond_2
    return v0

    .line 33
    :cond_3
    return v1
.end method

.method public final hashCode()I
    .locals 2

    .line 1
    iget-object v0, p0, Lgc1;->a:Landroid/graphics/Bitmap$Config;

    .line 2
    .line 3
    invoke-virtual {v0}, Ljava/lang/Enum;->ordinal()I

    .line 4
    .line 5
    .line 6
    move-result v0

    .line 7
    const v1, -0x20f0b425

    .line 8
    .line 9
    .line 10
    add-int/2addr v0, v1

    .line 11
    mul-int/lit8 v0, v0, 0x1f

    .line 12
    .line 13
    iget-object p0, p0, Lgc1;->b:Landroid/graphics/Bitmap$Config;

    .line 14
    .line 15
    if-eqz p0, :cond_0

    .line 16
    .line 17
    invoke-virtual {p0}, Ljava/lang/Enum;->ordinal()I

    .line 18
    .line 19
    .line 20
    move-result p0

    .line 21
    goto :goto_0

    .line 22
    :cond_0
    const/4 p0, 0x0

    .line 23
    :goto_0
    add-int/2addr v0, p0

    .line 24
    const p0, 0xe1781

    .line 25
    .line 26
    .line 27
    mul-int/2addr v0, p0

    .line 28
    return v0
.end method

.method public final toString()Ljava/lang/String;
    .locals 4

    .line 1
    new-instance v0, Ljava/lang/StringBuilder;

    .line 2
    .line 3
    const-string v1, "ImageDecodeOptions{"

    .line 4
    .line 5
    invoke-direct {v0, v1}, Ljava/lang/StringBuilder;-><init>(Ljava/lang/String;)V

    .line 6
    .line 7
    .line 8
    invoke-static {p0}, Luu3;->c(Ljava/lang/Object;)Lag3;

    .line 9
    .line 10
    .line 11
    move-result-object v1

    .line 12
    const-string v2, "minDecodeIntervalMs"

    .line 13
    .line 14
    const/16 v3, 0x64

    .line 15
    .line 16
    invoke-virtual {v1, v3, v2}, Lag3;->C(ILjava/lang/String;)V

    .line 17
    .line 18
    .line 19
    const-string v2, "maxDimensionPx"

    .line 20
    .line 21
    const v3, 0x7fffffff

    .line 22
    .line 23
    .line 24
    invoke-virtual {v1, v3, v2}, Lag3;->C(ILjava/lang/String;)V

    .line 25
    .line 26
    .line 27
    const-string v2, "decodePreviewFrame"

    .line 28
    .line 29
    const/4 v3, 0x0

    .line 30
    invoke-virtual {v1, v2, v3}, Lag3;->D(Ljava/lang/String;Z)V

    .line 31
    .line 32
    .line 33
    const-string v2, "useLastFrameForPreview"

    .line 34
    .line 35
    invoke-virtual {v1, v2, v3}, Lag3;->D(Ljava/lang/String;Z)V

    .line 36
    .line 37
    .line 38
    const-string v2, "useEncodedImageForPreview"

    .line 39
    .line 40
    invoke-virtual {v1, v2, v3}, Lag3;->D(Ljava/lang/String;Z)V

    .line 41
    .line 42
    .line 43
    const-string v2, "decodeAllFrames"

    .line 44
    .line 45
    invoke-virtual {v1, v2, v3}, Lag3;->D(Ljava/lang/String;Z)V

    .line 46
    .line 47
    .line 48
    const-string v2, "forceStaticImage"

    .line 49
    .line 50
    invoke-virtual {v1, v2, v3}, Lag3;->D(Ljava/lang/String;Z)V

    .line 51
    .line 52
    .line 53
    iget-object v2, p0, Lgc1;->a:Landroid/graphics/Bitmap$Config;

    .line 54
    .line 55
    invoke-virtual {v2}, Ljava/lang/Enum;->name()Ljava/lang/String;

    .line 56
    .line 57
    .line 58
    move-result-object v2

    .line 59
    const-string v3, "bitmapConfigName"

    .line 60
    .line 61
    invoke-virtual {v1, v2, v3}, Lag3;->E(Ljava/lang/Object;Ljava/lang/String;)V

    .line 62
    .line 63
    .line 64
    iget-object p0, p0, Lgc1;->b:Landroid/graphics/Bitmap$Config;

    .line 65
    .line 66
    invoke-virtual {p0}, Ljava/lang/Enum;->name()Ljava/lang/String;

    .line 67
    .line 68
    .line 69
    move-result-object p0

    .line 70
    const-string v2, "animatedBitmapConfigName"

    .line 71
    .line 72
    invoke-virtual {v1, p0, v2}, Lag3;->E(Ljava/lang/Object;Ljava/lang/String;)V

    .line 73
    .line 74
    .line 75
    const/4 p0, 0x0

    .line 76
    const-string v2, "customImageDecoder"

    .line 77
    .line 78
    invoke-virtual {v1, p0, v2}, Lag3;->E(Ljava/lang/Object;Ljava/lang/String;)V

    .line 79
    .line 80
    .line 81
    const-string v2, "bitmapTransformation"

    .line 82
    .line 83
    invoke-virtual {v1, p0, v2}, Lag3;->E(Ljava/lang/Object;Ljava/lang/String;)V

    .line 84
    .line 85
    .line 86
    const-string v2, "intermediateImageBitmapTransformation"

    .line 87
    .line 88
    invoke-virtual {v1, p0, v2}, Lag3;->E(Ljava/lang/Object;Ljava/lang/String;)V

    .line 89
    .line 90
    .line 91
    const-string v2, "colorSpace"

    .line 92
    .line 93
    invoke-virtual {v1, p0, v2}, Lag3;->E(Ljava/lang/Object;Ljava/lang/String;)V

    .line 94
    .line 95
    .line 96
    invoke-virtual {v1}, Lag3;->toString()Ljava/lang/String;

    .line 97
    .line 98
    .line 99
    move-result-object p0

    .line 100
    const-string v1, "}"

    .line 101
    .line 102
    invoke-static {v0, p0, v1}, Lc70;->n(Ljava/lang/StringBuilder;Ljava/lang/String;Ljava/lang/String;)Ljava/lang/String;

    .line 103
    .line 104
    .line 105
    move-result-object p0

    .line 106
    return-object p0
.end method
