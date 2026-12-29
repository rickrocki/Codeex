.class public final Lcom/dsh/mobile/PhotoPrepModule;
.super Lcom/facebook/react/bridge/ReactContextBaseJavaModule;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"


# annotations
.annotation system Ldalvik/annotation/MemberClasses;
    value = {
        Lcom/dsh/mobile/PhotoPrepModule$Companion;,
        Lcom/dsh/mobile/PhotoPrepModule$HeaderOnly;,
        Lcom/dsh/mobile/PhotoPrepModule$PhotoPrepException;,
        Lcom/dsh/mobile/PhotoPrepModule$SourceExif;
    }
.end annotation


# static fields
.field private static final Companion:Lcom/dsh/mobile/PhotoPrepModule$Companion;

.field private static final HEIF_BRANDS:Ljava/util/Set;
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "Ljava/util/Set<",
            "Ljava/lang/String;",
            ">;"
        }
    .end annotation
.end field

.field public static final MIME_GIF:Ljava/lang/String; = "image/gif"
    .annotation runtime Ljava/lang/Deprecated;
    .end annotation
.end field

.field public static final MIME_HEIC:Ljava/lang/String; = "image/heic"
    .annotation runtime Ljava/lang/Deprecated;
    .end annotation
.end field

.field public static final MIME_HEIF:Ljava/lang/String; = "image/heif"
    .annotation runtime Ljava/lang/Deprecated;
    .end annotation
.end field

.field public static final MIME_JPEG:Ljava/lang/String; = "image/jpeg"
    .annotation runtime Ljava/lang/Deprecated;
    .end annotation
.end field

.field public static final MIME_PNG:Ljava/lang/String; = "image/png"
    .annotation runtime Ljava/lang/Deprecated;
    .end annotation
.end field

.field public static final MIME_WEBP:Ljava/lang/String; = "image/webp"
    .annotation runtime Ljava/lang/Deprecated;
    .end annotation
.end field


# instance fields
.field private final worker:Ljava/util/concurrent/ExecutorService;


# direct methods
.method static constructor <clinit>()V
    .locals 12

    .line 1
    new-instance v0, Lcom/dsh/mobile/PhotoPrepModule$Companion;

    .line 2
    .line 3
    const/4 v1, 0x0

    .line 4
    invoke-direct {v0, v1}, Lcom/dsh/mobile/PhotoPrepModule$Companion;-><init>(Lkotlin/jvm/internal/DefaultConstructorMarker;)V

    .line 5
    .line 6
    .line 7
    sput-object v0, Lcom/dsh/mobile/PhotoPrepModule;->Companion:Lcom/dsh/mobile/PhotoPrepModule$Companion;

    .line 8
    .line 9
    const-string v10, "msf1"

    .line 10
    .line 11
    const-string v11, "heif"

    .line 12
    .line 13
    const-string v2, "heic"

    .line 14
    .line 15
    const-string v3, "heix"

    .line 16
    .line 17
    const-string v4, "hevc"

    .line 18
    .line 19
    const-string v5, "heim"

    .line 20
    .line 21
    const-string v6, "heis"

    .line 22
    .line 23
    const-string v7, "hevm"

    .line 24
    .line 25
    const-string v8, "hevs"

    .line 26
    .line 27
    const-string v9, "mif1"

    .line 28
    .line 29
    filled-new-array/range {v2 .. v11}, [Ljava/lang/String;

    .line 30
    .line 31
    .line 32
    move-result-object v0

    .line 33
    invoke-static {v0}, Lbb;->F([Ljava/lang/Object;)Ljava/util/Set;

    .line 34
    .line 35
    .line 36
    move-result-object v0

    .line 37
    sput-object v0, Lcom/dsh/mobile/PhotoPrepModule;->HEIF_BRANDS:Ljava/util/Set;

    .line 38
    .line 39
    return-void
.end method

.method public constructor <init>(Lcom/facebook/react/bridge/ReactApplicationContext;)V
    .locals 0

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    invoke-direct {p0, p1}, Lcom/facebook/react/bridge/ReactContextBaseJavaModule;-><init>(Lcom/facebook/react/bridge/ReactApplicationContext;)V

    .line 5
    .line 6
    .line 7
    invoke-static {}, Ljava/util/concurrent/Executors;->newSingleThreadExecutor()Ljava/util/concurrent/ExecutorService;

    .line 8
    .line 9
    .line 10
    move-result-object p1

    .line 11
    iput-object p1, p0, Lcom/dsh/mobile/PhotoPrepModule;->worker:Ljava/util/concurrent/ExecutorService;

    .line 12
    .line 13
    return-void
.end method

.method public static synthetic a(Lcom/facebook/react/bridge/Promise;Lcom/dsh/mobile/PhotoPrepModule;Ljava/io/File;Ljava/lang/String;DDDDI)V
    .locals 0

    .line 1
    invoke-static/range {p0 .. p12}, Lcom/dsh/mobile/PhotoPrepModule;->decodeRegion$lambda$0(Lcom/facebook/react/bridge/Promise;Lcom/dsh/mobile/PhotoPrepModule;Ljava/io/File;Ljava/lang/String;DDDDI)V

    .line 2
    .line 3
    .line 4
    return-void
.end method

.method public static final synthetic access$getHEIF_BRANDS$cp()Ljava/util/Set;
    .locals 1

    .line 1
    sget-object v0, Lcom/dsh/mobile/PhotoPrepModule;->HEIF_BRANDS:Ljava/util/Set;

    .line 2
    .line 3
    return-object v0
.end method

.method public static synthetic b(Lpc2;Landroid/graphics/ImageDecoder;Landroid/graphics/ImageDecoder$ImageInfo;Landroid/graphics/ImageDecoder$Source;)V
    .locals 0

    .line 1
    invoke-static {p0, p1, p2, p3}, Lcom/dsh/mobile/PhotoPrepModule;->heifDims$lambda$0(Lpc2;Landroid/graphics/ImageDecoder;Landroid/graphics/ImageDecoder$ImageInfo;Landroid/graphics/ImageDecoder$Source;)V

    .line 2
    .line 3
    .line 4
    return-void
.end method

.method public static synthetic c(DDDLjava/lang/String;DLjava/lang/String;)Ln13;
    .locals 0

    .line 1
    invoke-static/range {p0 .. p9}, Lcom/dsh/mobile/PhotoPrepModule;->prepare$lambda$0$0(DDDLjava/lang/String;DLjava/lang/String;)Ln13;

    .line 2
    .line 3
    .line 4
    move-result-object p0

    .line 5
    return-object p0
.end method

.method public static synthetic d(ILandroid/graphics/ImageDecoder;Landroid/graphics/ImageDecoder$ImageInfo;Landroid/graphics/ImageDecoder$Source;)V
    .locals 0

    .line 1
    invoke-static {p0, p1, p2, p3}, Lcom/dsh/mobile/PhotoPrepModule;->decodeWithSystemDecoder$lambda$0(ILandroid/graphics/ImageDecoder;Landroid/graphics/ImageDecoder$ImageInfo;Landroid/graphics/ImageDecoder$Source;)V

    .line 2
    .line 3
    .line 4
    return-void
.end method

.method private final decodeForOutput(Ljava/io/File;Li12;II)Landroid/graphics/Bitmap;
    .locals 8
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "(",
            "Ljava/io/File;",
            "Li12;",
            "II)",
            "Landroid/graphics/Bitmap;"
        }
    .end annotation

    .line 1
    iget-object v0, p2, Li12;->W:Ljava/lang/Object;

    .line 2
    .line 3
    check-cast v0, Ljava/lang/Number;

    .line 4
    .line 5
    invoke-virtual {v0}, Ljava/lang/Number;->intValue()I

    .line 6
    .line 7
    .line 8
    move-result v0

    .line 9
    iget-object p2, p2, Li12;->X:Ljava/lang/Object;

    .line 10
    .line 11
    check-cast p2, Ljava/lang/Number;

    .line 12
    .line 13
    invoke-virtual {p2}, Ljava/lang/Number;->intValue()I

    .line 14
    .line 15
    .line 16
    move-result p2

    .line 17
    invoke-static {v0, p2}, Ljava/lang/Math;->max(II)I

    .line 18
    .line 19
    .line 20
    move-result p2

    .line 21
    invoke-direct {p0, p2, p4}, Lcom/dsh/mobile/PhotoPrepModule;->sampleSizeFor(II)I

    .line 22
    .line 23
    .line 24
    move-result p2

    .line 25
    new-instance v0, Landroid/graphics/BitmapFactory$Options;

    .line 26
    .line 27
    invoke-direct {v0}, Landroid/graphics/BitmapFactory$Options;-><init>()V

    .line 28
    .line 29
    .line 30
    iput p2, v0, Landroid/graphics/BitmapFactory$Options;->inSampleSize:I

    .line 31
    .line 32
    sget-object p2, Landroid/graphics/Bitmap$Config;->ARGB_8888:Landroid/graphics/Bitmap$Config;

    .line 33
    .line 34
    iput-object p2, v0, Landroid/graphics/BitmapFactory$Options;->inPreferredConfig:Landroid/graphics/Bitmap$Config;

    .line 35
    .line 36
    :try_start_0
    invoke-virtual {p1}, Ljava/io/File;->getAbsolutePath()Ljava/lang/String;

    .line 37
    .line 38
    .line 39
    move-result-object p2

    .line 40
    invoke-static {p2, v0}, Landroid/graphics/BitmapFactory;->decodeFile(Ljava/lang/String;Landroid/graphics/BitmapFactory$Options;)Landroid/graphics/Bitmap;

    .line 41
    .line 42
    .line 43
    move-result-object v1
    :try_end_0
    .catch Ljava/lang/OutOfMemoryError; {:try_start_0 .. :try_end_0} :catch_1

    .line 44
    if-nez v1, :cond_0

    .line 45
    .line 46
    invoke-direct {p0, p1, p4}, Lcom/dsh/mobile/PhotoPrepModule;->decodeWithSystemDecoder(Ljava/io/File;I)Landroid/graphics/Bitmap;

    .line 47
    .line 48
    .line 49
    move-result-object p0

    .line 50
    return-object p0

    .line 51
    :cond_0
    const/4 p1, 0x6

    .line 52
    if-eq p3, p1, :cond_1

    .line 53
    .line 54
    const/16 p1, 0x8

    .line 55
    .line 56
    if-eq p3, p1, :cond_1

    .line 57
    .line 58
    const/4 p1, 0x5

    .line 59
    if-eq p3, p1, :cond_1

    .line 60
    .line 61
    const/4 p1, 0x7

    .line 62
    if-eq p3, p1, :cond_1

    .line 63
    .line 64
    const/4 p1, 0x0

    .line 65
    goto :goto_0

    .line 66
    :cond_1
    const/4 p1, 0x1

    .line 67
    :goto_0
    if-eqz p1, :cond_2

    .line 68
    .line 69
    invoke-virtual {v1}, Landroid/graphics/Bitmap;->getHeight()I

    .line 70
    .line 71
    .line 72
    move-result p1

    .line 73
    invoke-virtual {v1}, Landroid/graphics/Bitmap;->getWidth()I

    .line 74
    .line 75
    .line 76
    move-result p2

    .line 77
    goto :goto_1

    .line 78
    :cond_2
    invoke-virtual {v1}, Landroid/graphics/Bitmap;->getWidth()I

    .line 79
    .line 80
    .line 81
    move-result p1

    .line 82
    invoke-virtual {v1}, Landroid/graphics/Bitmap;->getHeight()I

    .line 83
    .line 84
    .line 85
    move-result p2

    .line 86
    :goto_1
    const-wide/high16 v2, 0x3ff0000000000000L    # 1.0

    .line 87
    .line 88
    if-lez p4, :cond_3

    .line 89
    .line 90
    invoke-static {p1, p2}, Ljava/lang/Math;->max(II)I

    .line 91
    .line 92
    .line 93
    move-result v0

    .line 94
    if-le v0, p4, :cond_3

    .line 95
    .line 96
    int-to-double v4, p4

    .line 97
    invoke-static {p1, p2}, Ljava/lang/Math;->max(II)I

    .line 98
    .line 99
    .line 100
    move-result p1

    .line 101
    int-to-double p1, p1

    .line 102
    div-double/2addr v4, p1

    .line 103
    goto :goto_2

    .line 104
    :cond_3
    move-wide v4, v2

    .line 105
    :goto_2
    cmpg-double p1, v4, v2

    .line 106
    .line 107
    if-ltz p1, :cond_4

    .line 108
    .line 109
    invoke-direct {p0, p3}, Lcom/dsh/mobile/PhotoPrepModule;->isUpright(I)Z

    .line 110
    .line 111
    .line 112
    move-result p0

    .line 113
    if-eqz p0, :cond_4

    .line 114
    .line 115
    return-object v1

    .line 116
    :cond_4
    new-instance v6, Landroid/graphics/Matrix;

    .line 117
    .line 118
    invoke-direct {v6}, Landroid/graphics/Matrix;-><init>()V

    .line 119
    .line 120
    .line 121
    const/high16 p0, 0x42b40000    # 90.0f

    .line 122
    .line 123
    const/high16 p2, 0x43870000    # 270.0f

    .line 124
    .line 125
    const/high16 p4, 0x3f800000    # 1.0f

    .line 126
    .line 127
    const/high16 v0, -0x40800000    # -1.0f

    .line 128
    .line 129
    packed-switch p3, :pswitch_data_0

    .line 130
    .line 131
    .line 132
    goto :goto_3

    .line 133
    :pswitch_0
    invoke-virtual {v6, p2}, Landroid/graphics/Matrix;->postRotate(F)Z

    .line 134
    .line 135
    .line 136
    goto :goto_3

    .line 137
    :pswitch_1
    invoke-virtual {v6, p2}, Landroid/graphics/Matrix;->postRotate(F)Z

    .line 138
    .line 139
    .line 140
    invoke-virtual {v6, v0, p4}, Landroid/graphics/Matrix;->postScale(FF)Z

    .line 141
    .line 142
    .line 143
    goto :goto_3

    .line 144
    :pswitch_2
    invoke-virtual {v6, p0}, Landroid/graphics/Matrix;->postRotate(F)Z

    .line 145
    .line 146
    .line 147
    goto :goto_3

    .line 148
    :pswitch_3
    invoke-virtual {v6, p0}, Landroid/graphics/Matrix;->postRotate(F)Z

    .line 149
    .line 150
    .line 151
    invoke-virtual {v6, v0, p4}, Landroid/graphics/Matrix;->postScale(FF)Z

    .line 152
    .line 153
    .line 154
    goto :goto_3

    .line 155
    :pswitch_4
    invoke-virtual {v6, p4, v0}, Landroid/graphics/Matrix;->postScale(FF)Z

    .line 156
    .line 157
    .line 158
    goto :goto_3

    .line 159
    :pswitch_5
    const/high16 p0, 0x43340000    # 180.0f

    .line 160
    .line 161
    invoke-virtual {v6, p0}, Landroid/graphics/Matrix;->postRotate(F)Z

    .line 162
    .line 163
    .line 164
    goto :goto_3

    .line 165
    :pswitch_6
    invoke-virtual {v6, v0, p4}, Landroid/graphics/Matrix;->postScale(FF)Z

    .line 166
    .line 167
    .line 168
    :goto_3
    if-gez p1, :cond_5

    .line 169
    .line 170
    double-to-float p0, v4

    .line 171
    invoke-virtual {v6, p0, p0}, Landroid/graphics/Matrix;->postScale(FF)Z

    .line 172
    .line 173
    .line 174
    :cond_5
    :try_start_1
    invoke-virtual {v1}, Landroid/graphics/Bitmap;->getWidth()I

    .line 175
    .line 176
    .line 177
    move-result v4

    .line 178
    invoke-virtual {v1}, Landroid/graphics/Bitmap;->getHeight()I

    .line 179
    .line 180
    .line 181
    move-result v5

    .line 182
    const/4 v7, 0x1

    .line 183
    const/4 v2, 0x0

    .line 184
    const/4 v3, 0x0

    .line 185
    invoke-static/range {v1 .. v7}, Landroid/graphics/Bitmap;->createBitmap(Landroid/graphics/Bitmap;IIIILandroid/graphics/Matrix;Z)Landroid/graphics/Bitmap;

    .line 186
    .line 187
    .line 188
    move-result-object p0
    :try_end_1
    .catch Ljava/lang/Exception; {:try_start_1 .. :try_end_1} :catch_0

    .line 189
    goto :goto_4

    .line 190
    :catch_0
    const/4 p0, 0x0

    .line 191
    :goto_4
    if-eqz p0, :cond_6

    .line 192
    .line 193
    invoke-virtual {p0, v1}, Ljava/lang/Object;->equals(Ljava/lang/Object;)Z

    .line 194
    .line 195
    .line 196
    move-result p1

    .line 197
    if-nez p1, :cond_6

    .line 198
    .line 199
    invoke-virtual {v1}, Landroid/graphics/Bitmap;->recycle()V

    .line 200
    .line 201
    .line 202
    return-object p0

    .line 203
    :cond_6
    return-object v1

    .line 204
    :catch_1
    new-instance v2, Lcom/dsh/mobile/PhotoPrepModule$PhotoPrepException;

    .line 205
    .line 206
    const/4 v6, 0x4

    .line 207
    const/4 v7, 0x0

    .line 208
    const-string v3, "photo_unsupported"

    .line 209
    .line 210
    const-string v4, "\u8fd9\u5f20\u56fe\u592a\u5927\uff0c\u8fd9\u53f0\u624b\u673a\u89e3\u4e0d\u4e86"

    .line 211
    .line 212
    const/4 v5, 0x0

    .line 213
    invoke-direct/range {v2 .. v7}, Lcom/dsh/mobile/PhotoPrepModule$PhotoPrepException;-><init>(Ljava/lang/String;Ljava/lang/String;Ljava/lang/Throwable;ILkotlin/jvm/internal/DefaultConstructorMarker;)V

    .line 214
    .line 215
    .line 216
    throw v2

    .line 217
    :pswitch_data_0
    .packed-switch 0x2
        :pswitch_6
        :pswitch_5
        :pswitch_4
        :pswitch_3
        :pswitch_2
        :pswitch_1
        :pswitch_0
    .end packed-switch
.end method

.method private static final decodeRegion$lambda$0(Lcom/facebook/react/bridge/Promise;Lcom/dsh/mobile/PhotoPrepModule;Ljava/io/File;Ljava/lang/String;DDDDI)V
    .locals 1

    .line 1
    :try_start_0
    invoke-direct/range {p1 .. p12}, Lcom/dsh/mobile/PhotoPrepModule;->runDecodeRegion(Ljava/io/File;Ljava/lang/String;DDDDI)Lcom/facebook/react/bridge/WritableMap;

    .line 2
    .line 3
    .line 4
    move-result-object p1

    .line 5
    invoke-interface {p0, p1}, Lcom/facebook/react/bridge/Promise;->resolve(Ljava/lang/Object;)V
    :try_end_0
    .catch Lcom/dsh/mobile/PhotoPrepModule$PhotoPrepException; {:try_start_0 .. :try_end_0} :catch_2
    .catch Ljava/lang/OutOfMemoryError; {:try_start_0 .. :try_end_0} :catch_1
    .catch Ljava/lang/Exception; {:try_start_0 .. :try_end_0} :catch_0

    .line 6
    .line 7
    .line 8
    return-void

    .line 9
    :catch_0
    move-exception v0

    .line 10
    move-object p1, v0

    .line 11
    const-string p2, "photo_bad_source"

    .line 12
    .line 13
    const-string p3, "\u8fd9\u5f20\u56fe\u7247\u5904\u7406\u4e0d\u4e86"

    .line 14
    .line 15
    invoke-interface {p0, p2, p3, p1}, Lcom/facebook/react/bridge/Promise;->reject(Ljava/lang/String;Ljava/lang/String;Ljava/lang/Throwable;)V

    .line 16
    .line 17
    .line 18
    goto :goto_0

    .line 19
    :catch_1
    const-string p1, "photo_unsupported"

    .line 20
    .line 21
    const-string p2, "\u8fd9\u5f20\u56fe\u592a\u5927\uff0c\u8fd9\u53f0\u624b\u673a\u89e3\u4e0d\u4e86"

    .line 22
    .line 23
    invoke-interface {p0, p1, p2}, Lcom/facebook/react/bridge/Promise;->reject(Ljava/lang/String;Ljava/lang/String;)V

    .line 24
    .line 25
    .line 26
    goto :goto_0

    .line 27
    :catch_2
    move-exception v0

    .line 28
    move-object p1, v0

    .line 29
    invoke-virtual {p1}, Lcom/dsh/mobile/PhotoPrepModule$PhotoPrepException;->getCode()Ljava/lang/String;

    .line 30
    .line 31
    .line 32
    move-result-object p2

    .line 33
    invoke-virtual {p1}, Ljava/lang/Throwable;->getMessage()Ljava/lang/String;

    .line 34
    .line 35
    .line 36
    move-result-object p1

    .line 37
    const/4 p3, 0x0

    .line 38
    invoke-interface {p0, p2, p1, p3}, Lcom/facebook/react/bridge/Promise;->reject(Ljava/lang/String;Ljava/lang/String;Ljava/lang/Throwable;)V

    .line 39
    .line 40
    .line 41
    :goto_0
    return-void
.end method

.method private final decodeWithSystemDecoder(Ljava/io/File;I)Landroid/graphics/Bitmap;
    .locals 8

    .line 1
    sget p0, Landroid/os/Build$VERSION;->SDK_INT:I

    .line 2
    .line 3
    const/16 v0, 0x1c

    .line 4
    .line 5
    if-lt p0, v0, :cond_0

    .line 6
    .line 7
    :try_start_0
    invoke-static {p1}, Ljk;->f(Ljava/io/File;)Landroid/graphics/ImageDecoder$Source;

    .line 8
    .line 9
    .line 10
    move-result-object p0

    .line 11
    new-instance p1, Li22;

    .line 12
    .line 13
    invoke-direct {p1, p2}, Li22;-><init>(I)V

    .line 14
    .line 15
    .line 16
    invoke-static {p0, p1}, Ljk;->e(Landroid/graphics/ImageDecoder$Source;Li22;)Landroid/graphics/Bitmap;

    .line 17
    .line 18
    .line 19
    move-result-object p0

    .line 20
    invoke-virtual {p0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;
    :try_end_0
    .catch Ljava/lang/OutOfMemoryError; {:try_start_0 .. :try_end_0} :catch_1
    .catch Ljava/lang/Exception; {:try_start_0 .. :try_end_0} :catch_0

    .line 21
    .line 22
    .line 23
    return-object p0

    .line 24
    :catch_0
    move-exception v0

    .line 25
    move-object p0, v0

    .line 26
    new-instance p1, Lcom/dsh/mobile/PhotoPrepModule$PhotoPrepException;

    .line 27
    .line 28
    const-string p2, "photo_unsupported"

    .line 29
    .line 30
    const-string v0, "\u8fd9\u4e2a\u683c\u5f0f\u89e3\u4e0d\u51fa\u6765"

    .line 31
    .line 32
    invoke-direct {p1, p2, v0, p0}, Lcom/dsh/mobile/PhotoPrepModule$PhotoPrepException;-><init>(Ljava/lang/String;Ljava/lang/String;Ljava/lang/Throwable;)V

    .line 33
    .line 34
    .line 35
    throw p1

    .line 36
    :catch_1
    new-instance v1, Lcom/dsh/mobile/PhotoPrepModule$PhotoPrepException;

    .line 37
    .line 38
    const/4 v5, 0x4

    .line 39
    const/4 v6, 0x0

    .line 40
    const-string v2, "photo_unsupported"

    .line 41
    .line 42
    const-string v3, "\u8fd9\u5f20\u56fe\u592a\u5927\uff0c\u8fd9\u53f0\u624b\u673a\u89e3\u4e0d\u4e86"

    .line 43
    .line 44
    const/4 v4, 0x0

    .line 45
    invoke-direct/range {v1 .. v6}, Lcom/dsh/mobile/PhotoPrepModule$PhotoPrepException;-><init>(Ljava/lang/String;Ljava/lang/String;Ljava/lang/Throwable;ILkotlin/jvm/internal/DefaultConstructorMarker;)V

    .line 46
    .line 47
    .line 48
    throw v1

    .line 49
    :cond_0
    new-instance v2, Lcom/dsh/mobile/PhotoPrepModule$PhotoPrepException;

    .line 50
    .line 51
    const/4 v6, 0x4

    .line 52
    const/4 v7, 0x0

    .line 53
    const-string v3, "photo_unsupported"

    .line 54
    .line 55
    const-string v4, "\u8fd9\u4e2a\u683c\u5f0f\u89e3\u4e0d\u51fa\u6765"

    .line 56
    .line 57
    const/4 v5, 0x0

    .line 58
    invoke-direct/range {v2 .. v7}, Lcom/dsh/mobile/PhotoPrepModule$PhotoPrepException;-><init>(Ljava/lang/String;Ljava/lang/String;Ljava/lang/Throwable;ILkotlin/jvm/internal/DefaultConstructorMarker;)V

    .line 59
    .line 60
    .line 61
    throw v2
.end method

.method private static final decodeWithSystemDecoder$lambda$0(ILandroid/graphics/ImageDecoder;Landroid/graphics/ImageDecoder$ImageInfo;Landroid/graphics/ImageDecoder$Source;)V
    .locals 4

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    invoke-virtual {p2}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 5
    .line 6
    .line 7
    invoke-virtual {p3}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 8
    .line 9
    .line 10
    invoke-static {p1}, Ljk;->q(Landroid/graphics/ImageDecoder;)V

    .line 11
    .line 12
    .line 13
    if-lez p0, :cond_2

    .line 14
    .line 15
    invoke-static {p2}, Ljk;->o(Landroid/graphics/ImageDecoder$ImageInfo;)Landroid/util/Size;

    .line 16
    .line 17
    .line 18
    move-result-object p2

    .line 19
    invoke-virtual {p2}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 20
    .line 21
    .line 22
    invoke-virtual {p2}, Landroid/util/Size;->getWidth()I

    .line 23
    .line 24
    .line 25
    move-result p3

    .line 26
    invoke-virtual {p2}, Landroid/util/Size;->getHeight()I

    .line 27
    .line 28
    .line 29
    move-result v0

    .line 30
    invoke-static {p3, v0}, Ljava/lang/Math;->max(II)I

    .line 31
    .line 32
    .line 33
    move-result p3

    .line 34
    if-le p3, p0, :cond_2

    .line 35
    .line 36
    int-to-double v0, p0

    .line 37
    int-to-double v2, p3

    .line 38
    div-double/2addr v0, v2

    .line 39
    invoke-virtual {p2}, Landroid/util/Size;->getWidth()I

    .line 40
    .line 41
    .line 42
    move-result p0

    .line 43
    int-to-double v2, p0

    .line 44
    mul-double/2addr v2, v0

    .line 45
    invoke-static {v2, v3}, Lhj3;->a(D)I

    .line 46
    .line 47
    .line 48
    move-result p0

    .line 49
    const/4 p3, 0x1

    .line 50
    if-ge p0, p3, :cond_0

    .line 51
    .line 52
    move p0, p3

    .line 53
    :cond_0
    invoke-virtual {p2}, Landroid/util/Size;->getHeight()I

    .line 54
    .line 55
    .line 56
    move-result p2

    .line 57
    int-to-double v2, p2

    .line 58
    mul-double/2addr v2, v0

    .line 59
    invoke-static {v2, v3}, Lhj3;->a(D)I

    .line 60
    .line 61
    .line 62
    move-result p2

    .line 63
    if-lt p2, p3, :cond_1

    .line 64
    .line 65
    move p3, p2

    .line 66
    :cond_1
    invoke-static {p1, p0, p3}, Ljk;->r(Landroid/graphics/ImageDecoder;II)V

    .line 67
    .line 68
    .line 69
    :cond_2
    return-void
.end method

.method private final describe(Ljava/io/File;Ljava/lang/String;IILi12;JLjava/lang/Double;ZZ)Lcom/facebook/react/bridge/WritableMap;
    .locals 2
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "(",
            "Ljava/io/File;",
            "Ljava/lang/String;",
            "II",
            "Li12;",
            "J",
            "Ljava/lang/Double;",
            "ZZ)",
            "Lcom/facebook/react/bridge/WritableMap;"
        }
    .end annotation

    .line 1
    invoke-static {}, Lcom/facebook/react/bridge/Arguments;->createMap()Lcom/facebook/react/bridge/WritableMap;

    .line 2
    .line 3
    .line 4
    move-result-object p0

    .line 5
    const-string v0, "path"

    .line 6
    .line 7
    invoke-virtual {p1}, Ljava/io/File;->getAbsolutePath()Ljava/lang/String;

    .line 8
    .line 9
    .line 10
    move-result-object v1

    .line 11
    invoke-interface {p0, v0, v1}, Lcom/facebook/react/bridge/WritableMap;->putString(Ljava/lang/String;Ljava/lang/String;)V

    .line 12
    .line 13
    .line 14
    invoke-static {p1}, Landroid/net/Uri;->fromFile(Ljava/io/File;)Landroid/net/Uri;

    .line 15
    .line 16
    .line 17
    move-result-object v0

    .line 18
    invoke-virtual {v0}, Landroid/net/Uri;->toString()Ljava/lang/String;

    .line 19
    .line 20
    .line 21
    move-result-object v0

    .line 22
    const-string v1, "uri"

    .line 23
    .line 24
    invoke-interface {p0, v1, v0}, Lcom/facebook/react/bridge/WritableMap;->putString(Ljava/lang/String;Ljava/lang/String;)V

    .line 25
    .line 26
    .line 27
    const-string v0, "mediaType"

    .line 28
    .line 29
    invoke-interface {p0, v0, p2}, Lcom/facebook/react/bridge/WritableMap;->putString(Ljava/lang/String;Ljava/lang/String;)V

    .line 30
    .line 31
    .line 32
    const-string p2, "width"

    .line 33
    .line 34
    invoke-interface {p0, p2, p3}, Lcom/facebook/react/bridge/WritableMap;->putInt(Ljava/lang/String;I)V

    .line 35
    .line 36
    .line 37
    const-string p2, "height"

    .line 38
    .line 39
    invoke-interface {p0, p2, p4}, Lcom/facebook/react/bridge/WritableMap;->putInt(Ljava/lang/String;I)V

    .line 40
    .line 41
    .line 42
    invoke-virtual {p1}, Ljava/io/File;->length()J

    .line 43
    .line 44
    .line 45
    move-result-wide p1

    .line 46
    long-to-double p1, p1

    .line 47
    const-string p3, "bytes"

    .line 48
    .line 49
    invoke-interface {p0, p3, p1, p2}, Lcom/facebook/react/bridge/WritableMap;->putDouble(Ljava/lang/String;D)V

    .line 50
    .line 51
    .line 52
    iget-object p1, p5, Li12;->W:Ljava/lang/Object;

    .line 53
    .line 54
    check-cast p1, Ljava/lang/Number;

    .line 55
    .line 56
    invoke-virtual {p1}, Ljava/lang/Number;->intValue()I

    .line 57
    .line 58
    .line 59
    move-result p1

    .line 60
    const-string p2, "originalWidth"

    .line 61
    .line 62
    invoke-interface {p0, p2, p1}, Lcom/facebook/react/bridge/WritableMap;->putInt(Ljava/lang/String;I)V

    .line 63
    .line 64
    .line 65
    iget-object p1, p5, Li12;->X:Ljava/lang/Object;

    .line 66
    .line 67
    check-cast p1, Ljava/lang/Number;

    .line 68
    .line 69
    invoke-virtual {p1}, Ljava/lang/Number;->intValue()I

    .line 70
    .line 71
    .line 72
    move-result p1

    .line 73
    const-string p2, "originalHeight"

    .line 74
    .line 75
    invoke-interface {p0, p2, p1}, Lcom/facebook/react/bridge/WritableMap;->putInt(Ljava/lang/String;I)V

    .line 76
    .line 77
    .line 78
    const-string p1, "originalBytes"

    .line 79
    .line 80
    long-to-double p2, p6

    .line 81
    invoke-interface {p0, p1, p2, p3}, Lcom/facebook/react/bridge/WritableMap;->putDouble(Ljava/lang/String;D)V

    .line 82
    .line 83
    .line 84
    const-string p1, "takenAt"

    .line 85
    .line 86
    if-nez p8, :cond_0

    .line 87
    .line 88
    invoke-interface {p0, p1}, Lcom/facebook/react/bridge/WritableMap;->putNull(Ljava/lang/String;)V

    .line 89
    .line 90
    .line 91
    goto :goto_0

    .line 92
    :cond_0
    invoke-virtual {p8}, Ljava/lang/Double;->doubleValue()D

    .line 93
    .line 94
    .line 95
    move-result-wide p2

    .line 96
    invoke-interface {p0, p1, p2, p3}, Lcom/facebook/react/bridge/WritableMap;->putDouble(Ljava/lang/String;D)V

    .line 97
    .line 98
    .line 99
    :goto_0
    const-string p1, "compressed"

    .line 100
    .line 101
    invoke-interface {p0, p1, p9}, Lcom/facebook/react/bridge/WritableMap;->putBoolean(Ljava/lang/String;Z)V

    .line 102
    .line 103
    .line 104
    const-string p1, "keptOriginal"

    .line 105
    .line 106
    invoke-interface {p0, p1, p10}, Lcom/facebook/react/bridge/WritableMap;->putBoolean(Ljava/lang/String;Z)V

    .line 107
    .line 108
    .line 109
    return-object p0
.end method

.method private final displayDims(III)Li12;
    .locals 0
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "(III)",
            "Li12;"
        }
    .end annotation

    .line 1
    const/4 p0, 0x5

    .line 2
    if-eq p3, p0, :cond_0

    .line 3
    .line 4
    const/4 p0, 0x6

    .line 5
    if-eq p3, p0, :cond_0

    .line 6
    .line 7
    const/4 p0, 0x7

    .line 8
    if-eq p3, p0, :cond_0

    .line 9
    .line 10
    const/16 p0, 0x8

    .line 11
    .line 12
    if-eq p3, p0, :cond_0

    .line 13
    .line 14
    invoke-static {p1}, Ljava/lang/Integer;->valueOf(I)Ljava/lang/Integer;

    .line 15
    .line 16
    .line 17
    move-result-object p0

    .line 18
    invoke-static {p2}, Ljava/lang/Integer;->valueOf(I)Ljava/lang/Integer;

    .line 19
    .line 20
    .line 21
    move-result-object p1

    .line 22
    new-instance p2, Li12;

    .line 23
    .line 24
    invoke-direct {p2, p0, p1}, Li12;-><init>(Ljava/lang/Object;Ljava/lang/Object;)V

    .line 25
    .line 26
    .line 27
    return-object p2

    .line 28
    :cond_0
    invoke-static {p2}, Ljava/lang/Integer;->valueOf(I)Ljava/lang/Integer;

    .line 29
    .line 30
    .line 31
    move-result-object p0

    .line 32
    invoke-static {p1}, Ljava/lang/Integer;->valueOf(I)Ljava/lang/Integer;

    .line 33
    .line 34
    .line 35
    move-result-object p1

    .line 36
    new-instance p2, Li12;

    .line 37
    .line 38
    invoke-direct {p2, p0, p1}, Li12;-><init>(Ljava/lang/Object;Ljava/lang/Object;)V

    .line 39
    .line 40
    .line 41
    return-object p2
.end method

.method private final displayToRaw(DDIII)Li12;
    .locals 2
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "(DDIII)",
            "Li12;"
        }
    .end annotation

    .line 1
    const/4 p0, 0x3

    .line 2
    if-eq p7, p0, :cond_2

    .line 3
    .line 4
    const/4 p0, 0x6

    .line 5
    if-eq p7, p0, :cond_1

    .line 6
    .line 7
    const/16 p0, 0x8

    .line 8
    .line 9
    if-eq p7, p0, :cond_0

    .line 10
    .line 11
    invoke-static {p1, p2}, Ljava/lang/Double;->valueOf(D)Ljava/lang/Double;

    .line 12
    .line 13
    .line 14
    move-result-object p0

    .line 15
    invoke-static {p3, p4}, Ljava/lang/Double;->valueOf(D)Ljava/lang/Double;

    .line 16
    .line 17
    .line 18
    move-result-object p1

    .line 19
    new-instance p2, Li12;

    .line 20
    .line 21
    invoke-direct {p2, p0, p1}, Li12;-><init>(Ljava/lang/Object;Ljava/lang/Object;)V

    .line 22
    .line 23
    .line 24
    return-object p2

    .line 25
    :cond_0
    int-to-double p5, p5

    .line 26
    sub-double/2addr p5, p3

    .line 27
    invoke-static {p5, p6}, Ljava/lang/Double;->valueOf(D)Ljava/lang/Double;

    .line 28
    .line 29
    .line 30
    move-result-object p0

    .line 31
    invoke-static {p1, p2}, Ljava/lang/Double;->valueOf(D)Ljava/lang/Double;

    .line 32
    .line 33
    .line 34
    move-result-object p1

    .line 35
    new-instance p2, Li12;

    .line 36
    .line 37
    invoke-direct {p2, p0, p1}, Li12;-><init>(Ljava/lang/Object;Ljava/lang/Object;)V

    .line 38
    .line 39
    .line 40
    return-object p2

    .line 41
    :cond_1
    invoke-static {p3, p4}, Ljava/lang/Double;->valueOf(D)Ljava/lang/Double;

    .line 42
    .line 43
    .line 44
    move-result-object p0

    .line 45
    int-to-double p3, p6

    .line 46
    sub-double/2addr p3, p1

    .line 47
    invoke-static {p3, p4}, Ljava/lang/Double;->valueOf(D)Ljava/lang/Double;

    .line 48
    .line 49
    .line 50
    move-result-object p1

    .line 51
    new-instance p2, Li12;

    .line 52
    .line 53
    invoke-direct {p2, p0, p1}, Li12;-><init>(Ljava/lang/Object;Ljava/lang/Object;)V

    .line 54
    .line 55
    .line 56
    return-object p2

    .line 57
    :cond_2
    int-to-double v0, p5

    .line 58
    sub-double/2addr v0, p1

    .line 59
    invoke-static {v0, v1}, Ljava/lang/Double;->valueOf(D)Ljava/lang/Double;

    .line 60
    .line 61
    .line 62
    move-result-object p0

    .line 63
    int-to-double p1, p6

    .line 64
    sub-double/2addr p1, p3

    .line 65
    invoke-static {p1, p2}, Ljava/lang/Double;->valueOf(D)Ljava/lang/Double;

    .line 66
    .line 67
    .line 68
    move-result-object p1

    .line 69
    new-instance p2, Li12;

    .line 70
    .line 71
    invoke-direct {p2, p0, p1}, Li12;-><init>(Ljava/lang/Object;Ljava/lang/Object;)V

    .line 72
    .line 73
    .line 74
    return-object p2
.end method

.method public static synthetic e(DDDDLcom/facebook/react/bridge/Promise;Lcom/dsh/mobile/PhotoPrepModule;Ljava/io/File;Ljava/lang/String;IDZ)V
    .locals 0

    .line 1
    invoke-static/range {p0 .. p15}, Lcom/dsh/mobile/PhotoPrepModule;->prepare$lambda$0(DDDDLcom/facebook/react/bridge/Promise;Lcom/dsh/mobile/PhotoPrepModule;Ljava/io/File;Ljava/lang/String;IDZ)V

    .line 2
    .line 3
    .line 4
    return-void
.end method

.method private final heifDims(Ljava/io/File;)Li12;
    .locals 1
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "(",
            "Ljava/io/File;",
            ")",
            "Li12;"
        }
    .end annotation

    .line 1
    new-instance p0, Lpc2;

    .line 2
    .line 3
    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    .line 4
    .line 5
    .line 6
    :try_start_0
    invoke-static {p1}, Ljk;->f(Ljava/io/File;)Landroid/graphics/ImageDecoder$Source;

    .line 7
    .line 8
    .line 9
    move-result-object p1

    .line 10
    new-instance v0, Lh22;

    .line 11
    .line 12
    invoke-direct {v0, p0}, Lh22;-><init>(Lpc2;)V

    .line 13
    .line 14
    .line 15
    invoke-static {p1, v0}, Ljk;->h(Landroid/graphics/ImageDecoder$Source;Lh22;)Landroid/graphics/drawable/Drawable;

    .line 16
    .line 17
    .line 18
    move-result-object p1

    .line 19
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;
    :try_end_0
    .catch Lcom/dsh/mobile/PhotoPrepModule$HeaderOnly; {:try_start_0 .. :try_end_0} :catch_1
    .catch Ljava/lang/Exception; {:try_start_0 .. :try_end_0} :catch_0

    .line 20
    .line 21
    .line 22
    goto :goto_0

    .line 23
    :catch_0
    iget-object p1, p0, Lpc2;->W:Ljava/lang/Object;

    .line 24
    .line 25
    if-nez p1, :cond_0

    .line 26
    .line 27
    const/4 p0, 0x0

    .line 28
    return-object p0

    .line 29
    :catch_1
    :cond_0
    :goto_0
    iget-object p0, p0, Lpc2;->W:Ljava/lang/Object;

    .line 30
    .line 31
    check-cast p0, Li12;

    .line 32
    .line 33
    return-object p0
.end method

.method private static final heifDims$lambda$0(Lpc2;Landroid/graphics/ImageDecoder;Landroid/graphics/ImageDecoder$ImageInfo;Landroid/graphics/ImageDecoder$Source;)V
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
    invoke-virtual {p3}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 8
    .line 9
    .line 10
    invoke-static {p2}, Ljk;->o(Landroid/graphics/ImageDecoder$ImageInfo;)Landroid/util/Size;

    .line 11
    .line 12
    .line 13
    move-result-object p1

    .line 14
    invoke-virtual {p1}, Landroid/util/Size;->getWidth()I

    .line 15
    .line 16
    .line 17
    move-result p1

    .line 18
    invoke-static {p1}, Ljava/lang/Integer;->valueOf(I)Ljava/lang/Integer;

    .line 19
    .line 20
    .line 21
    move-result-object p1

    .line 22
    invoke-static {p2}, Ljk;->o(Landroid/graphics/ImageDecoder$ImageInfo;)Landroid/util/Size;

    .line 23
    .line 24
    .line 25
    move-result-object p2

    .line 26
    invoke-virtual {p2}, Landroid/util/Size;->getHeight()I

    .line 27
    .line 28
    .line 29
    move-result p2

    .line 30
    invoke-static {p2}, Ljava/lang/Integer;->valueOf(I)Ljava/lang/Integer;

    .line 31
    .line 32
    .line 33
    move-result-object p2

    .line 34
    new-instance p3, Li12;

    .line 35
    .line 36
    invoke-direct {p3, p1, p2}, Li12;-><init>(Ljava/lang/Object;Ljava/lang/Object;)V

    .line 37
    .line 38
    .line 39
    iput-object p3, p0, Lpc2;->W:Ljava/lang/Object;

    .line 40
    .line 41
    new-instance p0, Lcom/dsh/mobile/PhotoPrepModule$HeaderOnly;

    .line 42
    .line 43
    invoke-direct {p0}, Lcom/dsh/mobile/PhotoPrepModule$HeaderOnly;-><init>()V

    .line 44
    .line 45
    .line 46
    throw p0
.end method

.method private final isUpright(I)Z
    .locals 0

    .line 1
    const/4 p0, 0x1

    .line 2
    if-eq p1, p0, :cond_0

    .line 3
    .line 4
    if-eqz p1, :cond_0

    .line 5
    .line 6
    const/4 p0, 0x0

    .line 7
    :cond_0
    return p0
.end method

.method private final localFileOf(Ljava/lang/String;)Ljava/io/File;
    .locals 1

    .line 1
    invoke-static {p1}, Lrq2;->R(Ljava/lang/CharSequence;)Ljava/lang/CharSequence;

    .line 2
    .line 3
    .line 4
    move-result-object p0

    .line 5
    invoke-virtual {p0}, Ljava/lang/Object;->toString()Ljava/lang/String;

    .line 6
    .line 7
    .line 8
    move-result-object p0

    .line 9
    invoke-virtual {p0}, Ljava/lang/String;->length()I

    .line 10
    .line 11
    .line 12
    move-result p1

    .line 13
    if-eqz p1, :cond_1

    .line 14
    .line 15
    const-string p1, "file://"

    .line 16
    .line 17
    const/4 v0, 0x0

    .line 18
    invoke-static {p0, p1, v0}, Lzq2;->o(Ljava/lang/String;Ljava/lang/String;Z)Z

    .line 19
    .line 20
    .line 21
    move-result p1

    .line 22
    if-eqz p1, :cond_0

    .line 23
    .line 24
    invoke-static {p0}, Landroid/net/Uri;->parse(Ljava/lang/String;)Landroid/net/Uri;

    .line 25
    .line 26
    .line 27
    move-result-object p0

    .line 28
    invoke-virtual {p0}, Landroid/net/Uri;->getPath()Ljava/lang/String;

    .line 29
    .line 30
    .line 31
    move-result-object p0

    .line 32
    if-eqz p0, :cond_1

    .line 33
    .line 34
    invoke-virtual {p0}, Ljava/lang/String;->length()I

    .line 35
    .line 36
    .line 37
    move-result p1

    .line 38
    if-eqz p1, :cond_1

    .line 39
    .line 40
    new-instance p1, Ljava/io/File;

    .line 41
    .line 42
    invoke-direct {p1, p0}, Ljava/io/File;-><init>(Ljava/lang/String;)V

    .line 43
    .line 44
    .line 45
    return-object p1

    .line 46
    :cond_0
    const-string p1, "/"

    .line 47
    .line 48
    invoke-static {p0, p1, v0}, Lzq2;->o(Ljava/lang/String;Ljava/lang/String;Z)Z

    .line 49
    .line 50
    .line 51
    move-result p1

    .line 52
    if-eqz p1, :cond_1

    .line 53
    .line 54
    new-instance p1, Ljava/io/File;

    .line 55
    .line 56
    invoke-direct {p1, p0}, Ljava/io/File;-><init>(Ljava/lang/String;)V

    .line 57
    .line 58
    .line 59
    return-object p1

    .line 60
    :cond_1
    const/4 p0, 0x0

    .line 61
    return-object p0
.end method

.method private final numberOr(Lcom/facebook/react/bridge/ReadableMap;Ljava/lang/String;D)D
    .locals 1

    .line 1
    invoke-interface {p1, p2}, Lcom/facebook/react/bridge/ReadableMap;->hasKey(Ljava/lang/String;)Z

    .line 2
    .line 3
    .line 4
    move-result p0

    .line 5
    if-eqz p0, :cond_0

    .line 6
    .line 7
    invoke-interface {p1, p2}, Lcom/facebook/react/bridge/ReadableMap;->getType(Ljava/lang/String;)Lcom/facebook/react/bridge/ReadableType;

    .line 8
    .line 9
    .line 10
    move-result-object p0

    .line 11
    sget-object v0, Lcom/facebook/react/bridge/ReadableType;->Number:Lcom/facebook/react/bridge/ReadableType;

    .line 12
    .line 13
    if-ne p0, v0, :cond_0

    .line 14
    .line 15
    invoke-interface {p1, p2}, Lcom/facebook/react/bridge/ReadableMap;->getDouble(Ljava/lang/String;)D

    .line 16
    .line 17
    .line 18
    move-result-wide p0

    .line 19
    return-wide p0

    .line 20
    :cond_0
    return-wide p3
.end method

.method private final orientRegion(Landroid/graphics/Bitmap;II)Landroid/graphics/Bitmap;
    .locals 8

    .line 1
    new-instance v5, Landroid/graphics/Matrix;

    .line 2
    .line 3
    invoke-direct {v5}, Landroid/graphics/Matrix;-><init>()V

    .line 4
    .line 5
    .line 6
    const/4 v0, 0x3

    .line 7
    const/16 v1, 0x8

    .line 8
    .line 9
    const/4 v2, 0x6

    .line 10
    if-eq p2, v0, :cond_1

    .line 11
    .line 12
    if-eq p2, v2, :cond_0

    .line 13
    .line 14
    if-ne p2, v1, :cond_2

    .line 15
    .line 16
    const/high16 v0, 0x43870000    # 270.0f

    .line 17
    .line 18
    invoke-virtual {v5, v0}, Landroid/graphics/Matrix;->postRotate(F)Z

    .line 19
    .line 20
    .line 21
    goto :goto_0

    .line 22
    :cond_0
    const/high16 v0, 0x42b40000    # 90.0f

    .line 23
    .line 24
    invoke-virtual {v5, v0}, Landroid/graphics/Matrix;->postRotate(F)Z

    .line 25
    .line 26
    .line 27
    goto :goto_0

    .line 28
    :cond_1
    const/high16 v0, 0x43340000    # 180.0f

    .line 29
    .line 30
    invoke-virtual {v5, v0}, Landroid/graphics/Matrix;->postRotate(F)Z

    .line 31
    .line 32
    .line 33
    :cond_2
    :goto_0
    if-eq p2, v2, :cond_3

    .line 34
    .line 35
    if-eq p2, v1, :cond_3

    .line 36
    .line 37
    const/4 v0, 0x5

    .line 38
    if-eq p2, v0, :cond_3

    .line 39
    .line 40
    const/4 v0, 0x7

    .line 41
    if-eq p2, v0, :cond_3

    .line 42
    .line 43
    const/4 v0, 0x0

    .line 44
    goto :goto_1

    .line 45
    :cond_3
    const/4 v0, 0x1

    .line 46
    :goto_1
    if-eqz v0, :cond_4

    .line 47
    .line 48
    invoke-virtual {p1}, Landroid/graphics/Bitmap;->getHeight()I

    .line 49
    .line 50
    .line 51
    move-result v0

    .line 52
    invoke-virtual {p1}, Landroid/graphics/Bitmap;->getWidth()I

    .line 53
    .line 54
    .line 55
    move-result v1

    .line 56
    goto :goto_2

    .line 57
    :cond_4
    invoke-virtual {p1}, Landroid/graphics/Bitmap;->getWidth()I

    .line 58
    .line 59
    .line 60
    move-result v0

    .line 61
    invoke-virtual {p1}, Landroid/graphics/Bitmap;->getHeight()I

    .line 62
    .line 63
    .line 64
    move-result v1

    .line 65
    :goto_2
    invoke-static {v0, v1}, Ljava/lang/Math;->max(II)I

    .line 66
    .line 67
    .line 68
    move-result v0

    .line 69
    const-wide/high16 v1, 0x3ff0000000000000L    # 1.0

    .line 70
    .line 71
    if-le v0, p3, :cond_5

    .line 72
    .line 73
    int-to-double v3, p3

    .line 74
    int-to-double v6, v0

    .line 75
    div-double/2addr v3, v6

    .line 76
    goto :goto_3

    .line 77
    :cond_5
    move-wide v3, v1

    .line 78
    :goto_3
    cmpg-double p3, v3, v1

    .line 79
    .line 80
    if-gez p3, :cond_6

    .line 81
    .line 82
    double-to-float v0, v3

    .line 83
    invoke-virtual {v5, v0, v0}, Landroid/graphics/Matrix;->postScale(FF)Z

    .line 84
    .line 85
    .line 86
    :cond_6
    invoke-direct {p0, p2}, Lcom/dsh/mobile/PhotoPrepModule;->isUpright(I)Z

    .line 87
    .line 88
    .line 89
    move-result p0

    .line 90
    if-eqz p0, :cond_7

    .line 91
    .line 92
    if-ltz p3, :cond_7

    .line 93
    .line 94
    move-object v0, p1

    .line 95
    goto :goto_4

    .line 96
    :cond_7
    invoke-virtual {p1}, Landroid/graphics/Bitmap;->getWidth()I

    .line 97
    .line 98
    .line 99
    move-result v3

    .line 100
    invoke-virtual {p1}, Landroid/graphics/Bitmap;->getHeight()I

    .line 101
    .line 102
    .line 103
    move-result v4

    .line 104
    const/4 v6, 0x1

    .line 105
    const/4 v1, 0x0

    .line 106
    const/4 v2, 0x0

    .line 107
    move-object v0, p1

    .line 108
    invoke-static/range {v0 .. v6}, Landroid/graphics/Bitmap;->createBitmap(Landroid/graphics/Bitmap;IIIILandroid/graphics/Matrix;Z)Landroid/graphics/Bitmap;

    .line 109
    .line 110
    .line 111
    move-result-object p0

    .line 112
    invoke-virtual {p0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 113
    .line 114
    .line 115
    if-eq p0, v0, :cond_8

    .line 116
    .line 117
    return-object p0

    .line 118
    :cond_8
    :goto_4
    return-object v0
.end method

.method private final parseExifTime(Ljava/lang/String;)Ljava/lang/Double;
    .locals 2

    .line 1
    if-eqz p1, :cond_0

    .line 2
    .line 3
    invoke-static {p1}, Lrq2;->x(Ljava/lang/CharSequence;)Z

    .line 4
    .line 5
    .line 6
    move-result p0

    .line 7
    if-nez p0, :cond_0

    .line 8
    .line 9
    invoke-static {p1}, Lrq2;->R(Ljava/lang/CharSequence;)Ljava/lang/CharSequence;

    .line 10
    .line 11
    .line 12
    move-result-object p0

    .line 13
    invoke-virtual {p0}, Ljava/lang/Object;->toString()Ljava/lang/String;

    .line 14
    .line 15
    .line 16
    move-result-object p0

    .line 17
    const-string p1, "0000"

    .line 18
    .line 19
    const/4 v0, 0x0

    .line 20
    invoke-static {p0, p1, v0}, Lzq2;->o(Ljava/lang/String;Ljava/lang/String;Z)Z

    .line 21
    .line 22
    .line 23
    move-result p1

    .line 24
    if-nez p1, :cond_0

    .line 25
    .line 26
    :try_start_0
    new-instance p1, Ljava/text/SimpleDateFormat;

    .line 27
    .line 28
    const-string v0, "yyyy:MM:dd HH:mm:ss"

    .line 29
    .line 30
    sget-object v1, Ljava/util/Locale;->US:Ljava/util/Locale;

    .line 31
    .line 32
    invoke-direct {p1, v0, v1}, Ljava/text/SimpleDateFormat;-><init>(Ljava/lang/String;Ljava/util/Locale;)V

    .line 33
    .line 34
    .line 35
    invoke-virtual {p1, p0}, Ljava/text/DateFormat;->parse(Ljava/lang/String;)Ljava/util/Date;

    .line 36
    .line 37
    .line 38
    move-result-object p0

    .line 39
    if-eqz p0, :cond_0

    .line 40
    .line 41
    invoke-virtual {p0}, Ljava/util/Date;->getTime()J

    .line 42
    .line 43
    .line 44
    move-result-wide p0

    .line 45
    long-to-double p0, p0

    .line 46
    invoke-static {p0, p1}, Ljava/lang/Double;->valueOf(D)Ljava/lang/Double;

    .line 47
    .line 48
    .line 49
    move-result-object p0
    :try_end_0
    .catch Ljava/lang/Exception; {:try_start_0 .. :try_end_0} :catch_0

    .line 50
    return-object p0

    .line 51
    :catch_0
    :cond_0
    const/4 p0, 0x0

    .line 52
    return-object p0
.end method

.method private static final prepare$lambda$0(DDDDLcom/facebook/react/bridge/Promise;Lcom/dsh/mobile/PhotoPrepModule;Ljava/io/File;Ljava/lang/String;IDZ)V
    .locals 27

    .line 1
    move-object/from16 v1, p8

    .line 2
    .line 3
    sget-object v0, Lcom/dsh/mobile/ActionTraceRecorder;->INSTANCE:Lcom/dsh/mobile/ActionTraceRecorder;

    .line 4
    .line 5
    invoke-virtual {v0}, Lcom/dsh/mobile/ActionTraceRecorder;->now()D

    .line 6
    .line 7
    .line 8
    move-result-wide v17

    .line 9
    const-wide/16 v2, 0x0

    .line 10
    .line 11
    cmpl-double v19, p0, v2

    .line 12
    .line 13
    if-lez v19, :cond_0

    .line 14
    .line 15
    sub-double v10, v17, p4

    .line 16
    .line 17
    const/16 v15, 0x20

    .line 18
    .line 19
    const/16 v16, 0x0

    .line 20
    .line 21
    const-string v3, "native:media:prepare-queue"

    .line 22
    .line 23
    const/4 v12, 0x0

    .line 24
    move-wide/from16 v4, p0

    .line 25
    .line 26
    move-wide/from16 v6, p2

    .line 27
    .line 28
    move-wide/from16 v8, p4

    .line 29
    .line 30
    move-wide/from16 v13, p6

    .line 31
    .line 32
    move-object v2, v0

    .line 33
    invoke-static/range {v2 .. v16}, Lcom/dsh/mobile/ActionTraceRecorder;->record$default(Lcom/dsh/mobile/ActionTraceRecorder;Ljava/lang/String;DDDDLjava/lang/String;DILjava/lang/Object;)V

    .line 34
    .line 35
    .line 36
    :cond_0
    :try_start_0
    new-instance v20, Lf22;

    .line 37
    .line 38
    move-wide/from16 v21, p0

    .line 39
    .line 40
    move-wide/from16 v23, p2

    .line 41
    .line 42
    move-wide/from16 v25, p6

    .line 43
    .line 44
    invoke-direct/range {v20 .. v26}, Lf22;-><init>(DDD)V

    .line 45
    .line 46
    .line 47
    move-object/from16 v2, p9

    .line 48
    .line 49
    move-object/from16 v3, p10

    .line 50
    .line 51
    move-object/from16 v4, p11

    .line 52
    .line 53
    move/from16 v5, p12

    .line 54
    .line 55
    move-wide/from16 v6, p13

    .line 56
    .line 57
    move/from16 v8, p15

    .line 58
    .line 59
    move-object/from16 v9, v20

    .line 60
    .line 61
    invoke-direct/range {v2 .. v9}, Lcom/dsh/mobile/PhotoPrepModule;->runPrepare(Ljava/io/File;Ljava/lang/String;IDZLkotlin/jvm/functions/Function3;)Lcom/facebook/react/bridge/WritableMap;

    .line 62
    .line 63
    .line 64
    move-result-object v2

    .line 65
    invoke-interface {v1, v2}, Lcom/facebook/react/bridge/Promise;->resolve(Ljava/lang/Object;)V
    :try_end_0
    .catch Lcom/dsh/mobile/PhotoPrepModule$PhotoPrepException; {:try_start_0 .. :try_end_0} :catch_2
    .catch Ljava/lang/OutOfMemoryError; {:try_start_0 .. :try_end_0} :catch_1
    .catch Ljava/lang/Exception; {:try_start_0 .. :try_end_0} :catch_0
    .catchall {:try_start_0 .. :try_end_0} :catchall_0

    .line 66
    .line 67
    .line 68
    if-lez v19, :cond_1

    .line 69
    .line 70
    invoke-virtual {v0}, Lcom/dsh/mobile/ActionTraceRecorder;->now()D

    .line 71
    .line 72
    .line 73
    move-result-wide v1

    .line 74
    sub-double v8, v1, v17

    .line 75
    .line 76
    const/16 v13, 0x20

    .line 77
    .line 78
    const/4 v14, 0x0

    .line 79
    const-string v1, "native:media:prepare-work"

    .line 80
    .line 81
    const/4 v10, 0x0

    .line 82
    move-wide/from16 v2, p0

    .line 83
    .line 84
    move-wide/from16 v4, p2

    .line 85
    .line 86
    move-wide/from16 v11, p6

    .line 87
    .line 88
    move-wide/from16 v6, v17

    .line 89
    .line 90
    invoke-static/range {v0 .. v14}, Lcom/dsh/mobile/ActionTraceRecorder;->record$default(Lcom/dsh/mobile/ActionTraceRecorder;Ljava/lang/String;DDDDLjava/lang/String;DILjava/lang/Object;)V

    .line 91
    .line 92
    .line 93
    return-void

    .line 94
    :catchall_0
    move-exception v0

    .line 95
    move-wide/from16 v7, v17

    .line 96
    .line 97
    goto :goto_1

    .line 98
    :catch_0
    move-exception v0

    .line 99
    move-wide/from16 v7, v17

    .line 100
    .line 101
    :try_start_1
    const-string v2, "photo_bad_source"

    .line 102
    .line 103
    const-string v3, "\u8fd9\u5f20\u56fe\u7247\u5904\u7406\u4e0d\u4e86"

    .line 104
    .line 105
    invoke-interface {v1, v2, v3, v0}, Lcom/facebook/react/bridge/Promise;->reject(Ljava/lang/String;Ljava/lang/String;Ljava/lang/Throwable;)V

    .line 106
    .line 107
    .line 108
    if-lez v19, :cond_1

    .line 109
    .line 110
    goto :goto_0

    .line 111
    :catch_1
    move-wide/from16 v7, v17

    .line 112
    .line 113
    const-string v0, "photo_unsupported"

    .line 114
    .line 115
    const-string v2, "\u8fd9\u5f20\u56fe\u592a\u5927\uff0c\u8fd9\u53f0\u624b\u673a\u89e3\u4e0d\u4e86"

    .line 116
    .line 117
    invoke-interface {v1, v0, v2}, Lcom/facebook/react/bridge/Promise;->reject(Ljava/lang/String;Ljava/lang/String;)V

    .line 118
    .line 119
    .line 120
    if-lez v19, :cond_1

    .line 121
    .line 122
    goto :goto_0

    .line 123
    :catch_2
    move-exception v0

    .line 124
    move-wide/from16 v7, v17

    .line 125
    .line 126
    invoke-virtual {v0}, Lcom/dsh/mobile/PhotoPrepModule$PhotoPrepException;->getCode()Ljava/lang/String;

    .line 127
    .line 128
    .line 129
    move-result-object v2

    .line 130
    invoke-virtual {v0}, Ljava/lang/Throwable;->getMessage()Ljava/lang/String;

    .line 131
    .line 132
    .line 133
    move-result-object v0

    .line 134
    const/4 v3, 0x0

    .line 135
    invoke-interface {v1, v2, v0, v3}, Lcom/facebook/react/bridge/Promise;->reject(Ljava/lang/String;Ljava/lang/String;Ljava/lang/Throwable;)V
    :try_end_1
    .catchall {:try_start_1 .. :try_end_1} :catchall_1

    .line 136
    .line 137
    .line 138
    if-lez v19, :cond_1

    .line 139
    .line 140
    :goto_0
    sget-object v1, Lcom/dsh/mobile/ActionTraceRecorder;->INSTANCE:Lcom/dsh/mobile/ActionTraceRecorder;

    .line 141
    .line 142
    invoke-virtual {v1}, Lcom/dsh/mobile/ActionTraceRecorder;->now()D

    .line 143
    .line 144
    .line 145
    move-result-wide v2

    .line 146
    sub-double v9, v2, v7

    .line 147
    .line 148
    const/16 v14, 0x20

    .line 149
    .line 150
    const/4 v15, 0x0

    .line 151
    const-string v2, "native:media:prepare-work"

    .line 152
    .line 153
    const/4 v11, 0x0

    .line 154
    move-wide/from16 v3, p0

    .line 155
    .line 156
    move-wide/from16 v5, p2

    .line 157
    .line 158
    move-wide/from16 v12, p6

    .line 159
    .line 160
    invoke-static/range {v1 .. v15}, Lcom/dsh/mobile/ActionTraceRecorder;->record$default(Lcom/dsh/mobile/ActionTraceRecorder;Ljava/lang/String;DDDDLjava/lang/String;DILjava/lang/Object;)V

    .line 161
    .line 162
    .line 163
    :cond_1
    return-void

    .line 164
    :catchall_1
    move-exception v0

    .line 165
    :goto_1
    if-lez v19, :cond_2

    .line 166
    .line 167
    sget-object v1, Lcom/dsh/mobile/ActionTraceRecorder;->INSTANCE:Lcom/dsh/mobile/ActionTraceRecorder;

    .line 168
    .line 169
    invoke-virtual {v1}, Lcom/dsh/mobile/ActionTraceRecorder;->now()D

    .line 170
    .line 171
    .line 172
    move-result-wide v2

    .line 173
    sub-double v9, v2, v7

    .line 174
    .line 175
    const/16 v14, 0x20

    .line 176
    .line 177
    const/4 v15, 0x0

    .line 178
    const-string v2, "native:media:prepare-work"

    .line 179
    .line 180
    const/4 v11, 0x0

    .line 181
    move-wide/from16 v3, p0

    .line 182
    .line 183
    move-wide/from16 v5, p2

    .line 184
    .line 185
    move-wide/from16 v12, p6

    .line 186
    .line 187
    invoke-static/range {v1 .. v15}, Lcom/dsh/mobile/ActionTraceRecorder;->record$default(Lcom/dsh/mobile/ActionTraceRecorder;Ljava/lang/String;DDDDLjava/lang/String;DILjava/lang/Object;)V

    .line 188
    .line 189
    .line 190
    :cond_2
    throw v0
.end method

.method private static final prepare$lambda$0$0(DDDLjava/lang/String;DLjava/lang/String;)Ln13;
    .locals 14

    .line 1
    invoke-virtual/range {p6 .. p6}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    invoke-virtual/range {p9 .. p9}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 5
    .line 6
    .line 7
    const-wide/16 v0, 0x0

    .line 8
    .line 9
    cmpl-double v0, p0, v0

    .line 10
    .line 11
    if-lez v0, :cond_0

    .line 12
    .line 13
    sget-object v1, Lcom/dsh/mobile/ActionTraceRecorder;->INSTANCE:Lcom/dsh/mobile/ActionTraceRecorder;

    .line 14
    .line 15
    const-string v0, "native:media:"

    .line 16
    .line 17
    move-object/from16 v2, p6

    .line 18
    .line 19
    invoke-virtual {v0, v2}, Ljava/lang/String;->concat(Ljava/lang/String;)Ljava/lang/String;

    .line 20
    .line 21
    .line 22
    move-result-object v2

    .line 23
    invoke-virtual {v1}, Lcom/dsh/mobile/ActionTraceRecorder;->now()D

    .line 24
    .line 25
    .line 26
    move-result-wide v3

    .line 27
    sub-double v9, v3, p7

    .line 28
    .line 29
    move-wide v3, p0

    .line 30
    move-wide/from16 v5, p2

    .line 31
    .line 32
    move-wide/from16 v12, p4

    .line 33
    .line 34
    move-wide/from16 v7, p7

    .line 35
    .line 36
    move-object/from16 v11, p9

    .line 37
    .line 38
    invoke-virtual/range {v1 .. v13}, Lcom/dsh/mobile/ActionTraceRecorder;->record(Ljava/lang/String;DDDDLjava/lang/String;D)V

    .line 39
    .line 40
    .line 41
    :cond_0
    sget-object p0, Ln13;->a:Ln13;

    .line 42
    .line 43
    return-object p0
.end method

.method private final readExif(Ljava/io/File;)Lcom/dsh/mobile/PhotoPrepModule$SourceExif;
    .locals 3

    .line 1
    const/4 v0, 0x1

    .line 2
    :try_start_0
    new-instance v1, Lxo0;

    .line 3
    .line 4
    invoke-direct {v1, p1}, Lxo0;-><init>(Ljava/io/File;)V

    .line 5
    .line 6
    .line 7
    const-string p1, "Orientation"

    .line 8
    .line 9
    invoke-virtual {v1, v0, p1}, Lxo0;->d(ILjava/lang/String;)I

    .line 10
    .line 11
    .line 12
    move-result p1

    .line 13
    const-string v2, "DateTimeOriginal"

    .line 14
    .line 15
    invoke-virtual {v1, v2}, Lxo0;->c(Ljava/lang/String;)Ljava/lang/String;

    .line 16
    .line 17
    .line 18
    move-result-object v2

    .line 19
    if-nez v2, :cond_0

    .line 20
    .line 21
    const-string v2, "DateTime"

    .line 22
    .line 23
    invoke-virtual {v1, v2}, Lxo0;->c(Ljava/lang/String;)Ljava/lang/String;

    .line 24
    .line 25
    .line 26
    move-result-object v2

    .line 27
    :cond_0
    new-instance v1, Lcom/dsh/mobile/PhotoPrepModule$SourceExif;

    .line 28
    .line 29
    invoke-direct {p0, v2}, Lcom/dsh/mobile/PhotoPrepModule;->parseExifTime(Ljava/lang/String;)Ljava/lang/Double;

    .line 30
    .line 31
    .line 32
    move-result-object p0

    .line 33
    invoke-direct {v1, p1, p0}, Lcom/dsh/mobile/PhotoPrepModule$SourceExif;-><init>(ILjava/lang/Double;)V
    :try_end_0
    .catch Ljava/lang/Exception; {:try_start_0 .. :try_end_0} :catch_0

    .line 34
    .line 35
    .line 36
    return-object v1

    .line 37
    :catch_0
    new-instance p0, Lcom/dsh/mobile/PhotoPrepModule$SourceExif;

    .line 38
    .line 39
    const/4 p1, 0x0

    .line 40
    invoke-direct {p0, v0, p1}, Lcom/dsh/mobile/PhotoPrepModule$SourceExif;-><init>(ILjava/lang/Double;)V

    .line 41
    .line 42
    .line 43
    return-object p0
.end method

.method private final readRawBounds(Ljava/io/File;Ljava/lang/String;)Li12;
    .locals 6
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "(",
            "Ljava/io/File;",
            "Ljava/lang/String;",
            ")",
            "Li12;"
        }
    .end annotation

    .line 1
    new-instance v0, Landroid/graphics/BitmapFactory$Options;

    .line 2
    .line 3
    invoke-direct {v0}, Landroid/graphics/BitmapFactory$Options;-><init>()V

    .line 4
    .line 5
    .line 6
    const/4 v1, 0x1

    .line 7
    iput-boolean v1, v0, Landroid/graphics/BitmapFactory$Options;->inJustDecodeBounds:Z

    .line 8
    .line 9
    :try_start_0
    invoke-virtual {p1}, Ljava/io/File;->getAbsolutePath()Ljava/lang/String;

    .line 10
    .line 11
    .line 12
    move-result-object v1

    .line 13
    invoke-static {v1, v0}, Landroid/graphics/BitmapFactory;->decodeFile(Ljava/lang/String;Landroid/graphics/BitmapFactory$Options;)Landroid/graphics/Bitmap;
    :try_end_0
    .catch Ljava/lang/Exception; {:try_start_0 .. :try_end_0} :catch_0

    .line 14
    .line 15
    .line 16
    iget v1, v0, Landroid/graphics/BitmapFactory$Options;->outWidth:I

    .line 17
    .line 18
    if-lez v1, :cond_0

    .line 19
    .line 20
    iget v2, v0, Landroid/graphics/BitmapFactory$Options;->outHeight:I

    .line 21
    .line 22
    if-lez v2, :cond_0

    .line 23
    .line 24
    invoke-static {v1}, Ljava/lang/Integer;->valueOf(I)Ljava/lang/Integer;

    .line 25
    .line 26
    .line 27
    move-result-object p0

    .line 28
    iget p1, v0, Landroid/graphics/BitmapFactory$Options;->outHeight:I

    .line 29
    .line 30
    invoke-static {p1}, Ljava/lang/Integer;->valueOf(I)Ljava/lang/Integer;

    .line 31
    .line 32
    .line 33
    move-result-object p1

    .line 34
    new-instance p2, Li12;

    .line 35
    .line 36
    invoke-direct {p2, p0, p1}, Li12;-><init>(Ljava/lang/Object;Ljava/lang/Object;)V

    .line 37
    .line 38
    .line 39
    return-object p2

    .line 40
    :cond_0
    const-string v0, "image/heic"

    .line 41
    .line 42
    invoke-static {p2, v0}, Lag1;->b(Ljava/lang/Object;Ljava/lang/Object;)Z

    .line 43
    .line 44
    .line 45
    move-result v0

    .line 46
    if-nez v0, :cond_1

    .line 47
    .line 48
    const-string v0, "image/heif"

    .line 49
    .line 50
    invoke-static {p2, v0}, Lag1;->b(Ljava/lang/Object;Ljava/lang/Object;)Z

    .line 51
    .line 52
    .line 53
    move-result p2

    .line 54
    if-eqz p2, :cond_2

    .line 55
    .line 56
    :cond_1
    sget p2, Landroid/os/Build$VERSION;->SDK_INT:I

    .line 57
    .line 58
    const/16 v0, 0x1c

    .line 59
    .line 60
    if-lt p2, v0, :cond_2

    .line 61
    .line 62
    invoke-direct {p0, p1}, Lcom/dsh/mobile/PhotoPrepModule;->heifDims(Ljava/io/File;)Li12;

    .line 63
    .line 64
    .line 65
    move-result-object p0

    .line 66
    if-eqz p0, :cond_2

    .line 67
    .line 68
    return-object p0

    .line 69
    :cond_2
    new-instance v0, Lcom/dsh/mobile/PhotoPrepModule$PhotoPrepException;

    .line 70
    .line 71
    const/4 v4, 0x4

    .line 72
    const/4 v5, 0x0

    .line 73
    const-string v1, "photo_unsupported"

    .line 74
    .line 75
    const-string v2, "\u8fd9\u4e2a\u683c\u5f0f\u89e3\u4e0d\u51fa\u6765"

    .line 76
    .line 77
    const/4 v3, 0x0

    .line 78
    invoke-direct/range {v0 .. v5}, Lcom/dsh/mobile/PhotoPrepModule$PhotoPrepException;-><init>(Ljava/lang/String;Ljava/lang/String;Ljava/lang/Throwable;ILkotlin/jvm/internal/DefaultConstructorMarker;)V

    .line 79
    .line 80
    .line 81
    throw v0

    .line 82
    :catch_0
    move-exception v0

    .line 83
    move-object p0, v0

    .line 84
    new-instance p1, Lcom/dsh/mobile/PhotoPrepModule$PhotoPrepException;

    .line 85
    .line 86
    const-string p2, "photo_unsupported"

    .line 87
    .line 88
    const-string v0, "\u8fd9\u4e2a\u683c\u5f0f\u89e3\u4e0d\u51fa\u6765"

    .line 89
    .line 90
    invoke-direct {p1, p2, v0, p0}, Lcom/dsh/mobile/PhotoPrepModule$PhotoPrepException;-><init>(Ljava/lang/String;Ljava/lang/String;Ljava/lang/Throwable;)V

    .line 91
    .line 92
    .line 93
    throw p1
.end method

.method private final runDecodeRegion(Ljava/io/File;Ljava/lang/String;DDDDI)Lcom/facebook/react/bridge/WritableMap;
    .locals 13

    .line 1
    invoke-virtual {p1}, Ljava/io/File;->isFile()Z

    .line 2
    .line 3
    .line 4
    move-result v0

    .line 5
    if-eqz v0, :cond_e

    .line 6
    .line 7
    invoke-virtual {p1}, Ljava/io/File;->canRead()Z

    .line 8
    .line 9
    .line 10
    move-result v0

    .line 11
    if-eqz v0, :cond_e

    .line 12
    .line 13
    invoke-virtual {p1}, Ljava/io/File;->length()J

    .line 14
    .line 15
    .line 16
    move-result-wide v0

    .line 17
    const-wide/16 v2, 0x0

    .line 18
    .line 19
    cmp-long v0, v0, v2

    .line 20
    .line 21
    if-eqz v0, :cond_e

    .line 22
    .line 23
    invoke-direct/range {p0 .. p1}, Lcom/dsh/mobile/PhotoPrepModule;->readExif(Ljava/io/File;)Lcom/dsh/mobile/PhotoPrepModule$SourceExif;

    .line 24
    .line 25
    .line 26
    move-result-object v0

    .line 27
    invoke-virtual {v0}, Lcom/dsh/mobile/PhotoPrepModule$SourceExif;->getOrientation()I

    .line 28
    .line 29
    .line 30
    move-result v0

    .line 31
    const/4 v1, 0x1

    .line 32
    invoke-static {v1}, Ljava/lang/Integer;->valueOf(I)Ljava/lang/Integer;

    .line 33
    .line 34
    .line 35
    move-result-object v1

    .line 36
    const/4 v2, 0x0

    .line 37
    invoke-static {v2}, Ljava/lang/Integer;->valueOf(I)Ljava/lang/Integer;

    .line 38
    .line 39
    .line 40
    move-result-object v3

    .line 41
    const/4 v4, 0x6

    .line 42
    invoke-static {v4}, Ljava/lang/Integer;->valueOf(I)Ljava/lang/Integer;

    .line 43
    .line 44
    .line 45
    move-result-object v4

    .line 46
    const/4 v5, 0x3

    .line 47
    invoke-static {v5}, Ljava/lang/Integer;->valueOf(I)Ljava/lang/Integer;

    .line 48
    .line 49
    .line 50
    move-result-object v5

    .line 51
    const/16 v6, 0x8

    .line 52
    .line 53
    invoke-static {v6}, Ljava/lang/Integer;->valueOf(I)Ljava/lang/Integer;

    .line 54
    .line 55
    .line 56
    move-result-object v6

    .line 57
    filled-new-array {v1, v3, v4, v5, v6}, [Ljava/lang/Integer;

    .line 58
    .line 59
    .line 60
    move-result-object v1

    .line 61
    invoke-static {v1}, Lbb;->F([Ljava/lang/Object;)Ljava/util/Set;

    .line 62
    .line 63
    .line 64
    move-result-object v1

    .line 65
    invoke-static {v0}, Ljava/lang/Integer;->valueOf(I)Ljava/lang/Integer;

    .line 66
    .line 67
    .line 68
    move-result-object v3

    .line 69
    invoke-interface {v1, v3}, Ljava/util/Set;->contains(Ljava/lang/Object;)Z

    .line 70
    .line 71
    .line 72
    move-result v1

    .line 73
    if-eqz v1, :cond_d

    .line 74
    .line 75
    :try_start_0
    invoke-virtual {p1}, Ljava/io/File;->getAbsolutePath()Ljava/lang/String;

    .line 76
    .line 77
    .line 78
    move-result-object p1

    .line 79
    invoke-static {p1, v2}, Landroid/graphics/BitmapRegionDecoder;->newInstance(Ljava/lang/String;Z)Landroid/graphics/BitmapRegionDecoder;

    .line 80
    .line 81
    .line 82
    move-result-object p1
    :try_end_0
    .catch Ljava/lang/Exception; {:try_start_0 .. :try_end_0} :catch_1

    .line 83
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 84
    .line 85
    .line 86
    :try_start_1
    invoke-virtual {p1}, Landroid/graphics/BitmapRegionDecoder;->getWidth()I

    .line 87
    .line 88
    .line 89
    move-result v1

    .line 90
    invoke-virtual {p1}, Landroid/graphics/BitmapRegionDecoder;->getHeight()I

    .line 91
    .line 92
    .line 93
    move-result v2

    .line 94
    invoke-static/range {p3 .. p4}, Ljava/lang/Double;->valueOf(D)Ljava/lang/Double;

    .line 95
    .line 96
    .line 97
    move-result-object v3

    .line 98
    invoke-static/range {p5 .. p6}, Ljava/lang/Double;->valueOf(D)Ljava/lang/Double;

    .line 99
    .line 100
    .line 101
    move-result-object v4

    .line 102
    new-instance v5, Li12;

    .line 103
    .line 104
    invoke-direct {v5, v3, v4}, Li12;-><init>(Ljava/lang/Object;Ljava/lang/Object;)V

    .line 105
    .line 106
    .line 107
    add-double v3, p3, p7

    .line 108
    .line 109
    invoke-static {v3, v4}, Ljava/lang/Double;->valueOf(D)Ljava/lang/Double;

    .line 110
    .line 111
    .line 112
    move-result-object v6

    .line 113
    invoke-static/range {p5 .. p6}, Ljava/lang/Double;->valueOf(D)Ljava/lang/Double;

    .line 114
    .line 115
    .line 116
    move-result-object v7

    .line 117
    new-instance v8, Li12;

    .line 118
    .line 119
    invoke-direct {v8, v6, v7}, Li12;-><init>(Ljava/lang/Object;Ljava/lang/Object;)V

    .line 120
    .line 121
    .line 122
    invoke-static/range {p3 .. p4}, Ljava/lang/Double;->valueOf(D)Ljava/lang/Double;

    .line 123
    .line 124
    .line 125
    move-result-object v6

    .line 126
    add-double v9, p5, p9

    .line 127
    .line 128
    invoke-static {v9, v10}, Ljava/lang/Double;->valueOf(D)Ljava/lang/Double;

    .line 129
    .line 130
    .line 131
    move-result-object v7

    .line 132
    new-instance v11, Li12;

    .line 133
    .line 134
    invoke-direct {v11, v6, v7}, Li12;-><init>(Ljava/lang/Object;Ljava/lang/Object;)V

    .line 135
    .line 136
    .line 137
    invoke-static {v3, v4}, Ljava/lang/Double;->valueOf(D)Ljava/lang/Double;

    .line 138
    .line 139
    .line 140
    move-result-object v3

    .line 141
    invoke-static {v9, v10}, Ljava/lang/Double;->valueOf(D)Ljava/lang/Double;

    .line 142
    .line 143
    .line 144
    move-result-object v4

    .line 145
    new-instance v6, Li12;

    .line 146
    .line 147
    invoke-direct {v6, v3, v4}, Li12;-><init>(Ljava/lang/Object;Ljava/lang/Object;)V

    .line 148
    .line 149
    .line 150
    filled-new-array {v5, v8, v11, v6}, [Li12;

    .line 151
    .line 152
    .line 153
    move-result-object v3

    .line 154
    invoke-static {v3}, Lq20;->g([Ljava/lang/Object;)Ljava/util/List;

    .line 155
    .line 156
    .line 157
    move-result-object v3

    .line 158
    new-instance v4, Ljava/util/ArrayList;

    .line 159
    .line 160
    const/16 v5, 0xa

    .line 161
    .line 162
    invoke-static {v3, v5}, Lr20;->m(Ljava/lang/Iterable;I)I

    .line 163
    .line 164
    .line 165
    move-result v5

    .line 166
    invoke-direct {v4, v5}, Ljava/util/ArrayList;-><init>(I)V

    .line 167
    .line 168
    .line 169
    invoke-interface {v3}, Ljava/lang/Iterable;->iterator()Ljava/util/Iterator;

    .line 170
    .line 171
    .line 172
    move-result-object v3

    .line 173
    :goto_0
    invoke-interface {v3}, Ljava/util/Iterator;->hasNext()Z

    .line 174
    .line 175
    .line 176
    move-result v5

    .line 177
    if-eqz v5, :cond_0

    .line 178
    .line 179
    invoke-interface {v3}, Ljava/util/Iterator;->next()Ljava/lang/Object;

    .line 180
    .line 181
    .line 182
    move-result-object v5

    .line 183
    check-cast v5, Li12;

    .line 184
    .line 185
    iget-object v6, v5, Li12;->W:Ljava/lang/Object;

    .line 186
    .line 187
    check-cast v6, Ljava/lang/Number;

    .line 188
    .line 189
    invoke-virtual {v6}, Ljava/lang/Number;->doubleValue()D

    .line 190
    .line 191
    .line 192
    move-result-wide v6

    .line 193
    iget-object v5, v5, Li12;->X:Ljava/lang/Object;

    .line 194
    .line 195
    check-cast v5, Ljava/lang/Number;

    .line 196
    .line 197
    invoke-virtual {v5}, Ljava/lang/Number;->doubleValue()D

    .line 198
    .line 199
    .line 200
    move-result-wide v8

    .line 201
    move-object/from16 p3, p0

    .line 202
    .line 203
    move/from16 p10, v0

    .line 204
    .line 205
    move/from16 p8, v1

    .line 206
    .line 207
    move/from16 p9, v2

    .line 208
    .line 209
    move-wide/from16 p4, v6

    .line 210
    .line 211
    move-wide/from16 p6, v8

    .line 212
    .line 213
    invoke-direct/range {p3 .. p10}, Lcom/dsh/mobile/PhotoPrepModule;->displayToRaw(DDIII)Li12;

    .line 214
    .line 215
    .line 216
    move-result-object v0

    .line 217
    move/from16 v5, p8

    .line 218
    .line 219
    move/from16 v6, p9

    .line 220
    .line 221
    move/from16 v2, p10

    .line 222
    .line 223
    invoke-interface {v4, v0}, Ljava/util/Collection;->add(Ljava/lang/Object;)Z

    .line 224
    .line 225
    .line 226
    move v0, v2

    .line 227
    move v1, v5

    .line 228
    move v2, v6

    .line 229
    goto :goto_0

    .line 230
    :cond_0
    move v5, v1

    .line 231
    move v6, v2

    .line 232
    move v2, v0

    .line 233
    invoke-interface {v4}, Ljava/lang/Iterable;->iterator()Ljava/util/Iterator;

    .line 234
    .line 235
    .line 236
    move-result-object v0

    .line 237
    invoke-interface {v0}, Ljava/util/Iterator;->hasNext()Z

    .line 238
    .line 239
    .line 240
    move-result v3

    .line 241
    if-eqz v3, :cond_c

    .line 242
    .line 243
    invoke-interface {v0}, Ljava/util/Iterator;->next()Ljava/lang/Object;

    .line 244
    .line 245
    .line 246
    move-result-object v3

    .line 247
    check-cast v3, Li12;

    .line 248
    .line 249
    iget-object v3, v3, Li12;->W:Ljava/lang/Object;

    .line 250
    .line 251
    check-cast v3, Ljava/lang/Number;

    .line 252
    .line 253
    invoke-virtual {v3}, Ljava/lang/Number;->doubleValue()D

    .line 254
    .line 255
    .line 256
    move-result-wide v7

    .line 257
    :goto_1
    invoke-interface {v0}, Ljava/util/Iterator;->hasNext()Z

    .line 258
    .line 259
    .line 260
    move-result v3

    .line 261
    if-eqz v3, :cond_1

    .line 262
    .line 263
    invoke-interface {v0}, Ljava/util/Iterator;->next()Ljava/lang/Object;

    .line 264
    .line 265
    .line 266
    move-result-object v3

    .line 267
    check-cast v3, Li12;

    .line 268
    .line 269
    iget-object v3, v3, Li12;->W:Ljava/lang/Object;

    .line 270
    .line 271
    check-cast v3, Ljava/lang/Number;

    .line 272
    .line 273
    invoke-virtual {v3}, Ljava/lang/Number;->doubleValue()D

    .line 274
    .line 275
    .line 276
    move-result-wide v9

    .line 277
    invoke-static {v7, v8, v9, v10}, Ljava/lang/Math;->min(DD)D

    .line 278
    .line 279
    .line 280
    move-result-wide v7

    .line 281
    goto :goto_1

    .line 282
    :cond_1
    const-wide/16 v9, 0x0

    .line 283
    .line 284
    invoke-static {v9, v10, v7, v8}, Ljava/lang/Math;->max(DD)D

    .line 285
    .line 286
    .line 287
    move-result-wide v7

    .line 288
    double-to-int v0, v7

    .line 289
    invoke-interface {v4}, Ljava/lang/Iterable;->iterator()Ljava/util/Iterator;

    .line 290
    .line 291
    .line 292
    move-result-object v3

    .line 293
    invoke-interface {v3}, Ljava/util/Iterator;->hasNext()Z

    .line 294
    .line 295
    .line 296
    move-result v7

    .line 297
    if-eqz v7, :cond_b

    .line 298
    .line 299
    invoke-interface {v3}, Ljava/util/Iterator;->next()Ljava/lang/Object;

    .line 300
    .line 301
    .line 302
    move-result-object v7

    .line 303
    check-cast v7, Li12;

    .line 304
    .line 305
    iget-object v7, v7, Li12;->X:Ljava/lang/Object;

    .line 306
    .line 307
    check-cast v7, Ljava/lang/Number;

    .line 308
    .line 309
    invoke-virtual {v7}, Ljava/lang/Number;->doubleValue()D

    .line 310
    .line 311
    .line 312
    move-result-wide v7

    .line 313
    :goto_2
    invoke-interface {v3}, Ljava/util/Iterator;->hasNext()Z

    .line 314
    .line 315
    .line 316
    move-result v11

    .line 317
    if-eqz v11, :cond_2

    .line 318
    .line 319
    invoke-interface {v3}, Ljava/util/Iterator;->next()Ljava/lang/Object;

    .line 320
    .line 321
    .line 322
    move-result-object v11

    .line 323
    check-cast v11, Li12;

    .line 324
    .line 325
    iget-object v11, v11, Li12;->X:Ljava/lang/Object;

    .line 326
    .line 327
    check-cast v11, Ljava/lang/Number;

    .line 328
    .line 329
    invoke-virtual {v11}, Ljava/lang/Number;->doubleValue()D

    .line 330
    .line 331
    .line 332
    move-result-wide v11

    .line 333
    invoke-static {v7, v8, v11, v12}, Ljava/lang/Math;->min(DD)D

    .line 334
    .line 335
    .line 336
    move-result-wide v7

    .line 337
    goto :goto_2

    .line 338
    :cond_2
    invoke-static {v9, v10, v7, v8}, Ljava/lang/Math;->max(DD)D

    .line 339
    .line 340
    .line 341
    move-result-wide v7

    .line 342
    double-to-int v3, v7

    .line 343
    int-to-double v7, v5

    .line 344
    invoke-interface {v4}, Ljava/lang/Iterable;->iterator()Ljava/util/Iterator;

    .line 345
    .line 346
    .line 347
    move-result-object v5

    .line 348
    invoke-interface {v5}, Ljava/util/Iterator;->hasNext()Z

    .line 349
    .line 350
    .line 351
    move-result v9

    .line 352
    if-eqz v9, :cond_a

    .line 353
    .line 354
    invoke-interface {v5}, Ljava/util/Iterator;->next()Ljava/lang/Object;

    .line 355
    .line 356
    .line 357
    move-result-object v9

    .line 358
    check-cast v9, Li12;

    .line 359
    .line 360
    iget-object v9, v9, Li12;->W:Ljava/lang/Object;

    .line 361
    .line 362
    check-cast v9, Ljava/lang/Number;

    .line 363
    .line 364
    invoke-virtual {v9}, Ljava/lang/Number;->doubleValue()D

    .line 365
    .line 366
    .line 367
    move-result-wide v9

    .line 368
    :goto_3
    invoke-interface {v5}, Ljava/util/Iterator;->hasNext()Z

    .line 369
    .line 370
    .line 371
    move-result v11

    .line 372
    if-eqz v11, :cond_3

    .line 373
    .line 374
    invoke-interface {v5}, Ljava/util/Iterator;->next()Ljava/lang/Object;

    .line 375
    .line 376
    .line 377
    move-result-object v11

    .line 378
    check-cast v11, Li12;

    .line 379
    .line 380
    iget-object v11, v11, Li12;->W:Ljava/lang/Object;

    .line 381
    .line 382
    check-cast v11, Ljava/lang/Number;

    .line 383
    .line 384
    invoke-virtual {v11}, Ljava/lang/Number;->doubleValue()D

    .line 385
    .line 386
    .line 387
    move-result-wide v11

    .line 388
    invoke-static {v9, v10, v11, v12}, Ljava/lang/Math;->max(DD)D

    .line 389
    .line 390
    .line 391
    move-result-wide v9

    .line 392
    goto :goto_3

    .line 393
    :cond_3
    invoke-static {v7, v8, v9, v10}, Ljava/lang/Math;->min(DD)D

    .line 394
    .line 395
    .line 396
    move-result-wide v7

    .line 397
    double-to-int v5, v7

    .line 398
    add-int/lit8 v7, v0, 0x1

    .line 399
    .line 400
    if-ge v5, v7, :cond_4

    .line 401
    .line 402
    move v5, v7

    .line 403
    :cond_4
    int-to-double v6, v6

    .line 404
    invoke-interface {v4}, Ljava/lang/Iterable;->iterator()Ljava/util/Iterator;

    .line 405
    .line 406
    .line 407
    move-result-object v4

    .line 408
    invoke-interface {v4}, Ljava/util/Iterator;->hasNext()Z

    .line 409
    .line 410
    .line 411
    move-result v8

    .line 412
    if-eqz v8, :cond_9

    .line 413
    .line 414
    invoke-interface {v4}, Ljava/util/Iterator;->next()Ljava/lang/Object;

    .line 415
    .line 416
    .line 417
    move-result-object v8

    .line 418
    check-cast v8, Li12;

    .line 419
    .line 420
    iget-object v8, v8, Li12;->X:Ljava/lang/Object;

    .line 421
    .line 422
    check-cast v8, Ljava/lang/Number;

    .line 423
    .line 424
    invoke-virtual {v8}, Ljava/lang/Number;->doubleValue()D

    .line 425
    .line 426
    .line 427
    move-result-wide v8

    .line 428
    :goto_4
    invoke-interface {v4}, Ljava/util/Iterator;->hasNext()Z

    .line 429
    .line 430
    .line 431
    move-result v10

    .line 432
    if-eqz v10, :cond_5

    .line 433
    .line 434
    invoke-interface {v4}, Ljava/util/Iterator;->next()Ljava/lang/Object;

    .line 435
    .line 436
    .line 437
    move-result-object v10

    .line 438
    check-cast v10, Li12;

    .line 439
    .line 440
    iget-object v10, v10, Li12;->X:Ljava/lang/Object;

    .line 441
    .line 442
    check-cast v10, Ljava/lang/Number;

    .line 443
    .line 444
    invoke-virtual {v10}, Ljava/lang/Number;->doubleValue()D

    .line 445
    .line 446
    .line 447
    move-result-wide v10

    .line 448
    invoke-static {v8, v9, v10, v11}, Ljava/lang/Math;->max(DD)D

    .line 449
    .line 450
    .line 451
    move-result-wide v8

    .line 452
    goto :goto_4

    .line 453
    :cond_5
    invoke-static {v6, v7, v8, v9}, Ljava/lang/Math;->min(DD)D

    .line 454
    .line 455
    .line 456
    move-result-wide v6

    .line 457
    double-to-int v4, v6

    .line 458
    add-int/lit8 v6, v3, 0x1

    .line 459
    .line 460
    if-ge v4, v6, :cond_6

    .line 461
    .line 462
    move v4, v6

    .line 463
    :cond_6
    new-instance v6, Landroid/graphics/Rect;

    .line 464
    .line 465
    invoke-direct {v6, v0, v3, v5, v4}, Landroid/graphics/Rect;-><init>(IIII)V

    .line 466
    .line 467
    .line 468
    new-instance v0, Landroid/graphics/BitmapFactory$Options;

    .line 469
    .line 470
    invoke-direct {v0}, Landroid/graphics/BitmapFactory$Options;-><init>()V

    .line 471
    .line 472
    .line 473
    sget-object v3, Landroid/graphics/Bitmap$Config;->ARGB_8888:Landroid/graphics/Bitmap$Config;

    .line 474
    .line 475
    iput-object v3, v0, Landroid/graphics/BitmapFactory$Options;->inPreferredConfig:Landroid/graphics/Bitmap$Config;
    :try_end_1
    .catchall {:try_start_1 .. :try_end_1} :catchall_1

    .line 476
    .line 477
    :try_start_2
    invoke-virtual {p1, v6, v0}, Landroid/graphics/BitmapRegionDecoder;->decodeRegion(Landroid/graphics/Rect;Landroid/graphics/BitmapFactory$Options;)Landroid/graphics/Bitmap;

    .line 478
    .line 479
    .line 480
    move-result-object v3
    :try_end_2
    .catch Ljava/lang/OutOfMemoryError; {:try_start_2 .. :try_end_2} :catch_0
    .catchall {:try_start_2 .. :try_end_2} :catchall_1

    .line 481
    if-eqz v3, :cond_8

    .line 482
    .line 483
    move/from16 v0, p11

    .line 484
    .line 485
    :try_start_3
    invoke-direct {p0, v3, v2, v0}, Lcom/dsh/mobile/PhotoPrepModule;->orientRegion(Landroid/graphics/Bitmap;II)Landroid/graphics/Bitmap;

    .line 486
    .line 487
    .line 488
    move-result-object v0

    .line 489
    new-instance v2, Ljava/io/File;

    .line 490
    .line 491
    invoke-direct {v2, p2}, Ljava/io/File;-><init>(Ljava/lang/String;)V

    .line 492
    .line 493
    .line 494
    invoke-virtual {v2}, Ljava/io/File;->getParentFile()Ljava/io/File;

    .line 495
    .line 496
    .line 497
    move-result-object p2

    .line 498
    if-eqz p2, :cond_7

    .line 499
    .line 500
    invoke-virtual {p2}, Ljava/io/File;->mkdirs()Z

    .line 501
    .line 502
    .line 503
    :cond_7
    const-string p2, "image/png"

    .line 504
    .line 505
    const-wide/high16 v4, 0x3ff0000000000000L    # 1.0

    .line 506
    .line 507
    move-object/from16 p5, p2

    .line 508
    .line 509
    move-object/from16 p3, v0

    .line 510
    .line 511
    move-object/from16 p4, v2

    .line 512
    .line 513
    move-wide/from16 p6, v4

    .line 514
    .line 515
    move-object p2, p0

    .line 516
    invoke-direct/range {p2 .. p7}, Lcom/dsh/mobile/PhotoPrepModule;->writeBitmap(Landroid/graphics/Bitmap;Ljava/io/File;Ljava/lang/String;D)V

    .line 517
    .line 518
    .line 519
    move-object/from16 p0, p3

    .line 520
    .line 521
    move-object/from16 p2, p4

    .line 522
    .line 523
    invoke-static {}, Lcom/facebook/react/bridge/Arguments;->createMap()Lcom/facebook/react/bridge/WritableMap;

    .line 524
    .line 525
    .line 526
    move-result-object v0

    .line 527
    const-string v1, "path"

    .line 528
    .line 529
    invoke-virtual {p2}, Ljava/io/File;->getAbsolutePath()Ljava/lang/String;

    .line 530
    .line 531
    .line 532
    move-result-object v2

    .line 533
    invoke-interface {v0, v1, v2}, Lcom/facebook/react/bridge/WritableMap;->putString(Ljava/lang/String;Ljava/lang/String;)V

    .line 534
    .line 535
    .line 536
    const-string v1, "uri"

    .line 537
    .line 538
    invoke-static {p2}, Landroid/net/Uri;->fromFile(Ljava/io/File;)Landroid/net/Uri;

    .line 539
    .line 540
    .line 541
    move-result-object p2

    .line 542
    invoke-virtual {p2}, Landroid/net/Uri;->toString()Ljava/lang/String;

    .line 543
    .line 544
    .line 545
    move-result-object p2

    .line 546
    invoke-interface {v0, v1, p2}, Lcom/facebook/react/bridge/WritableMap;->putString(Ljava/lang/String;Ljava/lang/String;)V

    .line 547
    .line 548
    .line 549
    const-string p2, "width"

    .line 550
    .line 551
    invoke-virtual {p0}, Landroid/graphics/Bitmap;->getWidth()I

    .line 552
    .line 553
    .line 554
    move-result v1

    .line 555
    invoke-interface {v0, p2, v1}, Lcom/facebook/react/bridge/WritableMap;->putInt(Ljava/lang/String;I)V

    .line 556
    .line 557
    .line 558
    const-string p2, "height"

    .line 559
    .line 560
    invoke-virtual {p0}, Landroid/graphics/Bitmap;->getHeight()I

    .line 561
    .line 562
    .line 563
    move-result p0

    .line 564
    invoke-interface {v0, p2, p0}, Lcom/facebook/react/bridge/WritableMap;->putInt(Ljava/lang/String;I)V
    :try_end_3
    .catchall {:try_start_3 .. :try_end_3} :catchall_0

    .line 565
    .line 566
    .line 567
    :try_start_4
    invoke-virtual {v3}, Landroid/graphics/Bitmap;->recycle()V
    :try_end_4
    .catchall {:try_start_4 .. :try_end_4} :catchall_1

    .line 568
    .line 569
    .line 570
    invoke-virtual {p1}, Landroid/graphics/BitmapRegionDecoder;->recycle()V

    .line 571
    .line 572
    .line 573
    return-object v0

    .line 574
    :catchall_0
    move-exception v0

    .line 575
    move-object p0, v0

    .line 576
    :try_start_5
    invoke-virtual {v3}, Landroid/graphics/Bitmap;->recycle()V

    .line 577
    .line 578
    .line 579
    throw p0

    .line 580
    :cond_8
    new-instance p2, Lcom/dsh/mobile/PhotoPrepModule$PhotoPrepException;

    .line 581
    .line 582
    const-string p0, "photo_unsupported"

    .line 583
    .line 584
    const-string v0, "\u8fd9\u4e00\u5757\u89e3\u4e0d\u51fa\u6765"

    .line 585
    .line 586
    const/4 v1, 0x4

    .line 587
    const/4 v2, 0x0

    .line 588
    const/4 v3, 0x0

    .line 589
    move-object/from16 p3, p0

    .line 590
    .line 591
    move-object/from16 p4, v0

    .line 592
    .line 593
    move/from16 p6, v1

    .line 594
    .line 595
    move-object/from16 p7, v2

    .line 596
    .line 597
    move-object/from16 p5, v3

    .line 598
    .line 599
    invoke-direct/range {p2 .. p7}, Lcom/dsh/mobile/PhotoPrepModule$PhotoPrepException;-><init>(Ljava/lang/String;Ljava/lang/String;Ljava/lang/Throwable;ILkotlin/jvm/internal/DefaultConstructorMarker;)V

    .line 600
    .line 601
    .line 602
    throw p2

    .line 603
    :catch_0
    new-instance p2, Lcom/dsh/mobile/PhotoPrepModule$PhotoPrepException;

    .line 604
    .line 605
    const-string p0, "photo_unsupported"

    .line 606
    .line 607
    const-string v0, "\u8fd9\u5f20\u56fe\u592a\u5927\uff0c\u8fd9\u53f0\u624b\u673a\u89e3\u4e0d\u4e86"

    .line 608
    .line 609
    const/4 v1, 0x4

    .line 610
    const/4 v2, 0x0

    .line 611
    const/4 v3, 0x0

    .line 612
    move-object/from16 p3, p0

    .line 613
    .line 614
    move-object/from16 p4, v0

    .line 615
    .line 616
    move/from16 p6, v1

    .line 617
    .line 618
    move-object/from16 p7, v2

    .line 619
    .line 620
    move-object/from16 p5, v3

    .line 621
    .line 622
    invoke-direct/range {p2 .. p7}, Lcom/dsh/mobile/PhotoPrepModule$PhotoPrepException;-><init>(Ljava/lang/String;Ljava/lang/String;Ljava/lang/Throwable;ILkotlin/jvm/internal/DefaultConstructorMarker;)V

    .line 623
    .line 624
    .line 625
    throw p2

    .line 626
    :cond_9
    new-instance p0, Ljava/util/NoSuchElementException;

    .line 627
    .line 628
    invoke-direct {p0}, Ljava/util/NoSuchElementException;-><init>()V

    .line 629
    .line 630
    .line 631
    throw p0

    .line 632
    :cond_a
    new-instance p0, Ljava/util/NoSuchElementException;

    .line 633
    .line 634
    invoke-direct {p0}, Ljava/util/NoSuchElementException;-><init>()V

    .line 635
    .line 636
    .line 637
    throw p0

    .line 638
    :cond_b
    new-instance p0, Ljava/util/NoSuchElementException;

    .line 639
    .line 640
    invoke-direct {p0}, Ljava/util/NoSuchElementException;-><init>()V

    .line 641
    .line 642
    .line 643
    throw p0

    .line 644
    :cond_c
    new-instance p0, Ljava/util/NoSuchElementException;

    .line 645
    .line 646
    invoke-direct {p0}, Ljava/util/NoSuchElementException;-><init>()V

    .line 647
    .line 648
    .line 649
    throw p0
    :try_end_5
    .catchall {:try_start_5 .. :try_end_5} :catchall_1

    .line 650
    :catchall_1
    move-exception v0

    .line 651
    move-object p0, v0

    .line 652
    invoke-virtual {p1}, Landroid/graphics/BitmapRegionDecoder;->recycle()V

    .line 653
    .line 654
    .line 655
    throw p0

    .line 656
    :catch_1
    move-exception v0

    .line 657
    move-object p0, v0

    .line 658
    new-instance p1, Lcom/dsh/mobile/PhotoPrepModule$PhotoPrepException;

    .line 659
    .line 660
    const-string p2, "photo_unsupported"

    .line 661
    .line 662
    const-string v0, "\u8fd9\u4e2a\u683c\u5f0f\u4e0d\u652f\u6301\u6309\u533a\u57df\u89e3\u7801"

    .line 663
    .line 664
    invoke-direct {p1, p2, v0, p0}, Lcom/dsh/mobile/PhotoPrepModule$PhotoPrepException;-><init>(Ljava/lang/String;Ljava/lang/String;Ljava/lang/Throwable;)V

    .line 665
    .line 666
    .line 667
    throw p1

    .line 668
    :cond_d
    new-instance p0, Lcom/dsh/mobile/PhotoPrepModule$PhotoPrepException;

    .line 669
    .line 670
    const/4 p1, 0x4

    .line 671
    const/4 p2, 0x0

    .line 672
    const-string v0, "photo_unsupported"

    .line 673
    .line 674
    const-string v1, "\u8fd9\u4e2a\u671d\u5411\u4e0d\u652f\u6301\u6309\u533a\u57df\u89e3\u7801"

    .line 675
    .line 676
    const/4 v2, 0x0

    .line 677
    move-object/from16 p3, p0

    .line 678
    .line 679
    move/from16 p7, p1

    .line 680
    .line 681
    move-object/from16 p8, p2

    .line 682
    .line 683
    move-object/from16 p4, v0

    .line 684
    .line 685
    move-object/from16 p5, v1

    .line 686
    .line 687
    move-object/from16 p6, v2

    .line 688
    .line 689
    invoke-direct/range {p3 .. p8}, Lcom/dsh/mobile/PhotoPrepModule$PhotoPrepException;-><init>(Ljava/lang/String;Ljava/lang/String;Ljava/lang/Throwable;ILkotlin/jvm/internal/DefaultConstructorMarker;)V

    .line 690
    .line 691
    .line 692
    throw p0

    .line 693
    :cond_e
    new-instance p1, Lcom/dsh/mobile/PhotoPrepModule$PhotoPrepException;

    .line 694
    .line 695
    const/4 p0, 0x4

    .line 696
    const/4 p2, 0x0

    .line 697
    const-string v0, "photo_bad_source"

    .line 698
    .line 699
    const-string v1, "\u6e90\u6587\u4ef6\u8bfb\u4e0d\u51fa\u6765"

    .line 700
    .line 701
    const/4 v2, 0x0

    .line 702
    move/from16 p5, p0

    .line 703
    .line 704
    move-object/from16 p6, p2

    .line 705
    .line 706
    move-object p2, v0

    .line 707
    move-object/from16 p3, v1

    .line 708
    .line 709
    move-object/from16 p4, v2

    .line 710
    .line 711
    invoke-direct/range {p1 .. p6}, Lcom/dsh/mobile/PhotoPrepModule$PhotoPrepException;-><init>(Ljava/lang/String;Ljava/lang/String;Ljava/lang/Throwable;ILkotlin/jvm/internal/DefaultConstructorMarker;)V

    .line 712
    .line 713
    .line 714
    throw p1
.end method

.method private final runPrepare(Ljava/io/File;Ljava/lang/String;IDZLkotlin/jvm/functions/Function3;)Lcom/facebook/react/bridge/WritableMap;
    .locals 24
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "(",
            "Ljava/io/File;",
            "Ljava/lang/String;",
            "IDZ",
            "Lkotlin/jvm/functions/Function3;",
            ")",
            "Lcom/facebook/react/bridge/WritableMap;"
        }
    .end annotation

    .line 1
    move-object/from16 v0, p0

    .line 2
    .line 3
    move-object/from16 v1, p1

    .line 4
    .line 5
    move-object/from16 v4, p7

    .line 6
    .line 7
    const-string v5, "encode-write"

    .line 8
    .line 9
    const-string v6, "copy"

    .line 10
    .line 11
    invoke-virtual {v1}, Ljava/io/File;->isFile()Z

    .line 12
    .line 13
    .line 14
    move-result v7

    .line 15
    if-eqz v7, :cond_d

    .line 16
    .line 17
    invoke-virtual {v1}, Ljava/io/File;->canRead()Z

    .line 18
    .line 19
    .line 20
    move-result v7

    .line 21
    if-eqz v7, :cond_d

    .line 22
    .line 23
    invoke-virtual {v1}, Ljava/io/File;->length()J

    .line 24
    .line 25
    .line 26
    move-result-wide v7

    .line 27
    const-wide/16 v9, 0x0

    .line 28
    .line 29
    cmp-long v7, v7, v9

    .line 30
    .line 31
    if-eqz v7, :cond_d

    .line 32
    .line 33
    new-instance v7, Ljava/io/File;

    .line 34
    .line 35
    move-object/from16 v8, p2

    .line 36
    .line 37
    invoke-direct {v7, v8}, Ljava/io/File;-><init>(Ljava/lang/String;)V

    .line 38
    .line 39
    .line 40
    invoke-virtual {v7}, Ljava/io/File;->getAbsolutePath()Ljava/lang/String;

    .line 41
    .line 42
    .line 43
    move-result-object v8

    .line 44
    invoke-virtual {v1}, Ljava/io/File;->getAbsolutePath()Ljava/lang/String;

    .line 45
    .line 46
    .line 47
    move-result-object v9

    .line 48
    invoke-static {v8, v9}, Lag1;->b(Ljava/lang/Object;Ljava/lang/Object;)Z

    .line 49
    .line 50
    .line 51
    move-result v8

    .line 52
    if-nez v8, :cond_c

    .line 53
    .line 54
    sget-object v8, Lcom/dsh/mobile/ActionTraceRecorder;->INSTANCE:Lcom/dsh/mobile/ActionTraceRecorder;

    .line 55
    .line 56
    invoke-virtual {v8}, Lcom/dsh/mobile/ActionTraceRecorder;->now()D

    .line 57
    .line 58
    .line 59
    move-result-wide v9

    .line 60
    move-wide/from16 v11, p4

    .line 61
    .line 62
    invoke-direct/range {p0 .. p1}, Lcom/dsh/mobile/PhotoPrepModule;->sourceMime(Ljava/io/File;)Ljava/lang/String;

    .line 63
    .line 64
    .line 65
    move-result-object v2

    .line 66
    if-eqz v2, :cond_b

    .line 67
    .line 68
    move-object v3, v5

    .line 69
    invoke-direct {v0, v1, v2}, Lcom/dsh/mobile/PhotoPrepModule;->readRawBounds(Ljava/io/File;Ljava/lang/String;)Li12;

    .line 70
    .line 71
    .line 72
    move-result-object v5

    .line 73
    invoke-direct/range {p0 .. p1}, Lcom/dsh/mobile/PhotoPrepModule;->readExif(Ljava/io/File;)Lcom/dsh/mobile/PhotoPrepModule$SourceExif;

    .line 74
    .line 75
    .line 76
    move-result-object v13

    .line 77
    iget-object v14, v5, Li12;->W:Ljava/lang/Object;

    .line 78
    .line 79
    iget-object v15, v5, Li12;->X:Ljava/lang/Object;

    .line 80
    .line 81
    check-cast v14, Ljava/lang/Number;

    .line 82
    .line 83
    invoke-virtual {v14}, Ljava/lang/Number;->intValue()I

    .line 84
    .line 85
    .line 86
    move-result v14

    .line 87
    move-object/from16 v16, v15

    .line 88
    .line 89
    check-cast v16, Ljava/lang/Number;

    .line 90
    .line 91
    move-object/from16 p2, v8

    .line 92
    .line 93
    invoke-virtual/range {v16 .. v16}, Ljava/lang/Number;->intValue()I

    .line 94
    .line 95
    .line 96
    move-result v8

    .line 97
    move-wide/from16 v16, v9

    .line 98
    .line 99
    invoke-virtual {v13}, Lcom/dsh/mobile/PhotoPrepModule$SourceExif;->getOrientation()I

    .line 100
    .line 101
    .line 102
    move-result v9

    .line 103
    invoke-direct {v0, v14, v8, v9}, Lcom/dsh/mobile/PhotoPrepModule;->displayDims(III)Li12;

    .line 104
    .line 105
    .line 106
    move-result-object v8

    .line 107
    invoke-virtual {v1}, Ljava/io/File;->length()J

    .line 108
    .line 109
    .line 110
    move-result-wide v9

    .line 111
    invoke-static/range {v16 .. v17}, Ljava/lang/Double;->valueOf(D)Ljava/lang/Double;

    .line 112
    .line 113
    .line 114
    move-result-object v14

    .line 115
    iget-object v0, v5, Li12;->W:Ljava/lang/Object;

    .line 116
    .line 117
    move-object/from16 v16, v5

    .line 118
    .line 119
    new-instance v5, Ljava/lang/StringBuilder;

    .line 120
    .line 121
    move-object/from16 v17, v13

    .line 122
    .line 123
    const-string v13, "width="

    .line 124
    .line 125
    invoke-direct {v5, v13}, Ljava/lang/StringBuilder;-><init>(Ljava/lang/String;)V

    .line 126
    .line 127
    .line 128
    invoke-virtual {v5, v0}, Ljava/lang/StringBuilder;->append(Ljava/lang/Object;)Ljava/lang/StringBuilder;

    .line 129
    .line 130
    .line 131
    const-string v0, " height="

    .line 132
    .line 133
    invoke-virtual {v5, v0}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 134
    .line 135
    .line 136
    invoke-virtual {v5, v15}, Ljava/lang/StringBuilder;->append(Ljava/lang/Object;)Ljava/lang/StringBuilder;

    .line 137
    .line 138
    .line 139
    const-string v15, " bytes="

    .line 140
    .line 141
    invoke-virtual {v5, v15}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 142
    .line 143
    .line 144
    invoke-virtual {v5, v9, v10}, Ljava/lang/StringBuilder;->append(J)Ljava/lang/StringBuilder;

    .line 145
    .line 146
    .line 147
    invoke-virtual {v5}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    .line 148
    .line 149
    .line 150
    move-result-object v5

    .line 151
    const-string v15, "metadata"

    .line 152
    .line 153
    invoke-interface {v4, v15, v14, v5}, Lkotlin/jvm/functions/Function3;->a(Ljava/lang/Object;Ljava/lang/Object;Ljava/lang/Object;)Ljava/lang/Object;

    .line 154
    .line 155
    .line 156
    iget-object v5, v8, Li12;->W:Ljava/lang/Object;

    .line 157
    .line 158
    iget-object v14, v8, Li12;->X:Ljava/lang/Object;

    .line 159
    .line 160
    check-cast v5, Ljava/lang/Number;

    .line 161
    .line 162
    invoke-virtual {v5}, Ljava/lang/Number;->intValue()I

    .line 163
    .line 164
    .line 165
    move-result v5

    .line 166
    check-cast v14, Ljava/lang/Number;

    .line 167
    .line 168
    invoke-virtual {v14}, Ljava/lang/Number;->intValue()I

    .line 169
    .line 170
    .line 171
    move-result v15

    .line 172
    invoke-static {v5, v15}, Ljava/lang/Math;->max(II)I

    .line 173
    .line 174
    .line 175
    move-result v5

    .line 176
    if-eqz p6, :cond_0

    .line 177
    .line 178
    const/4 v15, 0x0

    .line 179
    goto :goto_0

    .line 180
    :cond_0
    move/from16 v15, p3

    .line 181
    .line 182
    :goto_0
    const/16 v18, 0x1

    .line 183
    .line 184
    if-lez v15, :cond_1

    .line 185
    .line 186
    if-le v5, v15, :cond_1

    .line 187
    .line 188
    move/from16 p3, v18

    .line 189
    .line 190
    goto :goto_1

    .line 191
    :cond_1
    const/16 p3, 0x0

    .line 192
    .line 193
    :goto_1
    const-string v5, "image/png"

    .line 194
    .line 195
    invoke-virtual {v2, v5}, Ljava/lang/Object;->equals(Ljava/lang/Object;)Z

    .line 196
    .line 197
    .line 198
    move-result v19

    .line 199
    move-wide/from16 v20, v9

    .line 200
    .line 201
    const-string v9, "image/jpeg"

    .line 202
    .line 203
    if-nez v19, :cond_2

    .line 204
    .line 205
    invoke-virtual {v2, v9}, Ljava/lang/Object;->equals(Ljava/lang/Object;)Z

    .line 206
    .line 207
    .line 208
    move-result v10

    .line 209
    if-nez v10, :cond_2

    .line 210
    .line 211
    const/4 v10, 0x0

    .line 212
    :goto_2
    move-object/from16 v19, v9

    .line 213
    .line 214
    goto :goto_3

    .line 215
    :cond_2
    move/from16 v10, v18

    .line 216
    .line 217
    goto :goto_2

    .line 218
    :goto_3
    const-string v9, "image/gif"

    .line 219
    .line 220
    invoke-virtual {v2, v9}, Ljava/lang/Object;->equals(Ljava/lang/Object;)Z

    .line 221
    .line 222
    .line 223
    move-result v9

    .line 224
    if-nez v9, :cond_5

    .line 225
    .line 226
    const-string v9, "image/webp"

    .line 227
    .line 228
    invoke-virtual {v2, v9}, Ljava/lang/Object;->equals(Ljava/lang/Object;)Z

    .line 229
    .line 230
    .line 231
    move-result v9

    .line 232
    if-nez v9, :cond_5

    .line 233
    .line 234
    if-eqz p6, :cond_3

    .line 235
    .line 236
    move/from16 v18, v10

    .line 237
    .line 238
    goto :goto_4

    .line 239
    :cond_3
    if-nez p3, :cond_4

    .line 240
    .line 241
    const-wide/high16 v22, 0x3ff0000000000000L    # 1.0

    .line 242
    .line 243
    cmpl-double v9, v11, v22

    .line 244
    .line 245
    if-ltz v9, :cond_4

    .line 246
    .line 247
    if-nez v10, :cond_5

    .line 248
    .line 249
    :cond_4
    const/16 v18, 0x0

    .line 250
    .line 251
    :cond_5
    :goto_4
    invoke-virtual {v7}, Ljava/io/File;->getParentFile()Ljava/io/File;

    .line 252
    .line 253
    .line 254
    move-result-object v9

    .line 255
    if-eqz v9, :cond_6

    .line 256
    .line 257
    invoke-virtual {v9}, Ljava/io/File;->mkdirs()Z

    .line 258
    .line 259
    .line 260
    :cond_6
    if-eqz v18, :cond_7

    .line 261
    .line 262
    invoke-virtual/range {p2 .. p2}, Lcom/dsh/mobile/ActionTraceRecorder;->now()D

    .line 263
    .line 264
    .line 265
    move-result-wide v9

    .line 266
    :try_start_0
    invoke-static {v1, v7}, Lgs0;->a(Ljava/io/File;Ljava/io/File;)V
    :try_end_0
    .catch Ljava/lang/Exception; {:try_start_0 .. :try_end_0} :catch_0
    .catchall {:try_start_0 .. :try_end_0} :catchall_0

    .line 267
    .line 268
    .line 269
    invoke-static {v9, v10}, Ljava/lang/Double;->valueOf(D)Ljava/lang/Double;

    .line 270
    .line 271
    .line 272
    move-result-object v0

    .line 273
    invoke-interface {v4, v6, v0, v2}, Lkotlin/jvm/functions/Function3;->a(Ljava/lang/Object;Ljava/lang/Object;Ljava/lang/Object;)Ljava/lang/Object;

    .line 274
    .line 275
    .line 276
    iget-object v0, v8, Li12;->W:Ljava/lang/Object;

    .line 277
    .line 278
    check-cast v0, Ljava/lang/Number;

    .line 279
    .line 280
    invoke-virtual {v0}, Ljava/lang/Number;->intValue()I

    .line 281
    .line 282
    .line 283
    move-result v3

    .line 284
    invoke-virtual {v14}, Ljava/lang/Number;->intValue()I

    .line 285
    .line 286
    .line 287
    move-result v4

    .line 288
    invoke-virtual/range {v17 .. v17}, Lcom/dsh/mobile/PhotoPrepModule$SourceExif;->getTakenAt()Ljava/lang/Double;

    .line 289
    .line 290
    .line 291
    move-result-object v8

    .line 292
    const/4 v9, 0x0

    .line 293
    const/4 v10, 0x1

    .line 294
    move-object/from16 v0, p0

    .line 295
    .line 296
    move-object v1, v7

    .line 297
    move-object/from16 v5, v16

    .line 298
    .line 299
    move-wide/from16 v6, v20

    .line 300
    .line 301
    invoke-direct/range {v0 .. v10}, Lcom/dsh/mobile/PhotoPrepModule;->describe(Ljava/io/File;Ljava/lang/String;IILi12;JLjava/lang/Double;ZZ)Lcom/facebook/react/bridge/WritableMap;

    .line 302
    .line 303
    .line 304
    move-result-object v0

    .line 305
    return-object v0

    .line 306
    :catch_0
    move-exception v0

    .line 307
    :try_start_1
    new-instance v1, Lcom/dsh/mobile/PhotoPrepModule$PhotoPrepException;

    .line 308
    .line 309
    const-string v3, "photo_write_failed"

    .line 310
    .line 311
    const-string v5, "\u5199\u4e0d\u8fdb\u76ee\u6807\u8def\u5f84"

    .line 312
    .line 313
    invoke-direct {v1, v3, v5, v0}, Lcom/dsh/mobile/PhotoPrepModule$PhotoPrepException;-><init>(Ljava/lang/String;Ljava/lang/String;Ljava/lang/Throwable;)V

    .line 314
    .line 315
    .line 316
    throw v1
    :try_end_1
    .catchall {:try_start_1 .. :try_end_1} :catchall_0

    .line 317
    :catchall_0
    move-exception v0

    .line 318
    invoke-static {v9, v10}, Ljava/lang/Double;->valueOf(D)Ljava/lang/Double;

    .line 319
    .line 320
    .line 321
    move-result-object v1

    .line 322
    invoke-interface {v4, v6, v1, v2}, Lkotlin/jvm/functions/Function3;->a(Ljava/lang/Object;Ljava/lang/Object;Ljava/lang/Object;)Ljava/lang/Object;

    .line 323
    .line 324
    .line 325
    throw v0

    .line 326
    :cond_7
    move-object/from16 v6, p0

    .line 327
    .line 328
    move-object/from16 v8, v16

    .line 329
    .line 330
    invoke-virtual {v2, v5}, Ljava/lang/Object;->equals(Ljava/lang/Object;)Z

    .line 331
    .line 332
    .line 333
    move-result v2

    .line 334
    if-eqz v2, :cond_8

    .line 335
    .line 336
    move-object v2, v5

    .line 337
    goto :goto_5

    .line 338
    :cond_8
    move-object/from16 v2, v19

    .line 339
    .line 340
    :goto_5
    if-nez p3, :cond_9

    .line 341
    .line 342
    const/4 v15, 0x0

    .line 343
    :cond_9
    if-eqz p6, :cond_a

    .line 344
    .line 345
    const-wide v9, 0x3fee666666666666L    # 0.95

    .line 346
    .line 347
    .line 348
    .line 349
    .line 350
    invoke-static {v11, v12, v9, v10}, Ljava/lang/Math;->max(DD)D

    .line 351
    .line 352
    .line 353
    move-result-wide v9

    .line 354
    goto :goto_6

    .line 355
    :cond_a
    move-wide v9, v11

    .line 356
    :goto_6
    invoke-virtual/range {p2 .. p2}, Lcom/dsh/mobile/ActionTraceRecorder;->now()D

    .line 357
    .line 358
    .line 359
    move-result-wide v11

    .line 360
    invoke-virtual/range {v17 .. v17}, Lcom/dsh/mobile/PhotoPrepModule$SourceExif;->getOrientation()I

    .line 361
    .line 362
    .line 363
    move-result v5

    .line 364
    invoke-direct {v6, v1, v8, v5, v15}, Lcom/dsh/mobile/PhotoPrepModule;->decodeForOutput(Ljava/io/File;Li12;II)Landroid/graphics/Bitmap;

    .line 365
    .line 366
    .line 367
    move-result-object v1

    .line 368
    invoke-static {v11, v12}, Ljava/lang/Double;->valueOf(D)Ljava/lang/Double;

    .line 369
    .line 370
    .line 371
    move-result-object v5

    .line 372
    invoke-virtual {v1}, Landroid/graphics/Bitmap;->getWidth()I

    .line 373
    .line 374
    .line 375
    move-result v11

    .line 376
    invoke-virtual {v1}, Landroid/graphics/Bitmap;->getHeight()I

    .line 377
    .line 378
    .line 379
    move-result v12

    .line 380
    invoke-static {v11, v12, v13, v0}, Lc70;->g(IILjava/lang/String;Ljava/lang/String;)Ljava/lang/String;

    .line 381
    .line 382
    .line 383
    move-result-object v0

    .line 384
    const-string v11, "decode"

    .line 385
    .line 386
    invoke-interface {v4, v11, v5, v0}, Lkotlin/jvm/functions/Function3;->a(Ljava/lang/Object;Ljava/lang/Object;Ljava/lang/Object;)Ljava/lang/Object;

    .line 387
    .line 388
    .line 389
    invoke-virtual {v1}, Landroid/graphics/Bitmap;->getWidth()I

    .line 390
    .line 391
    .line 392
    move-result v0

    .line 393
    invoke-virtual {v1}, Landroid/graphics/Bitmap;->getHeight()I

    .line 394
    .line 395
    .line 396
    move-result v5

    .line 397
    invoke-virtual/range {p2 .. p2}, Lcom/dsh/mobile/ActionTraceRecorder;->now()D

    .line 398
    .line 399
    .line 400
    move-result-wide v11

    .line 401
    move-object/from16 p2, v1

    .line 402
    .line 403
    move-object/from16 p4, v2

    .line 404
    .line 405
    move-object/from16 p1, v6

    .line 406
    .line 407
    move-object/from16 p3, v7

    .line 408
    .line 409
    move-wide/from16 p5, v9

    .line 410
    .line 411
    :try_start_2
    invoke-direct/range {p1 .. p6}, Lcom/dsh/mobile/PhotoPrepModule;->writeBitmap(Landroid/graphics/Bitmap;Ljava/io/File;Ljava/lang/String;D)V
    :try_end_2
    .catchall {:try_start_2 .. :try_end_2} :catchall_1

    .line 412
    .line 413
    .line 414
    move-object/from16 v6, p2

    .line 415
    .line 416
    move-object/from16 v1, p3

    .line 417
    .line 418
    move-object/from16 v2, p4

    .line 419
    .line 420
    invoke-static {v11, v12}, Ljava/lang/Double;->valueOf(D)Ljava/lang/Double;

    .line 421
    .line 422
    .line 423
    move-result-object v7

    .line 424
    invoke-interface {v4, v3, v7, v2}, Lkotlin/jvm/functions/Function3;->a(Ljava/lang/Object;Ljava/lang/Object;Ljava/lang/Object;)Ljava/lang/Object;

    .line 425
    .line 426
    .line 427
    invoke-virtual {v6}, Landroid/graphics/Bitmap;->recycle()V

    .line 428
    .line 429
    .line 430
    invoke-virtual/range {v17 .. v17}, Lcom/dsh/mobile/PhotoPrepModule$SourceExif;->getTakenAt()Ljava/lang/Double;

    .line 431
    .line 432
    .line 433
    move-result-object v3

    .line 434
    const/4 v9, 0x1

    .line 435
    const/4 v10, 0x0

    .line 436
    move v4, v5

    .line 437
    move-object v5, v8

    .line 438
    move-wide/from16 v6, v20

    .line 439
    .line 440
    move-object v8, v3

    .line 441
    move v3, v0

    .line 442
    move-object/from16 v0, p0

    .line 443
    .line 444
    invoke-direct/range {v0 .. v10}, Lcom/dsh/mobile/PhotoPrepModule;->describe(Ljava/io/File;Ljava/lang/String;IILi12;JLjava/lang/Double;ZZ)Lcom/facebook/react/bridge/WritableMap;

    .line 445
    .line 446
    .line 447
    move-result-object v0

    .line 448
    return-object v0

    .line 449
    :catchall_1
    move-exception v0

    .line 450
    move-object/from16 v6, p2

    .line 451
    .line 452
    move-object/from16 v2, p4

    .line 453
    .line 454
    invoke-static {v11, v12}, Ljava/lang/Double;->valueOf(D)Ljava/lang/Double;

    .line 455
    .line 456
    .line 457
    move-result-object v1

    .line 458
    invoke-interface {v4, v3, v1, v2}, Lkotlin/jvm/functions/Function3;->a(Ljava/lang/Object;Ljava/lang/Object;Ljava/lang/Object;)Ljava/lang/Object;

    .line 459
    .line 460
    .line 461
    invoke-virtual {v6}, Landroid/graphics/Bitmap;->recycle()V

    .line 462
    .line 463
    .line 464
    throw v0

    .line 465
    :cond_b
    new-instance v0, Lcom/dsh/mobile/PhotoPrepModule$PhotoPrepException;

    .line 466
    .line 467
    const/4 v1, 0x4

    .line 468
    const/4 v2, 0x0

    .line 469
    const-string v3, "photo_unsupported"

    .line 470
    .line 471
    const-string v4, "\u8ba4\u4e0d\u51fa\u8fd9\u4e2a\u56fe\u7247\u683c\u5f0f"

    .line 472
    .line 473
    const/4 v5, 0x0

    .line 474
    move-object/from16 p0, v0

    .line 475
    .line 476
    move/from16 p4, v1

    .line 477
    .line 478
    move-object/from16 p5, v2

    .line 479
    .line 480
    move-object/from16 p1, v3

    .line 481
    .line 482
    move-object/from16 p2, v4

    .line 483
    .line 484
    move-object/from16 p3, v5

    .line 485
    .line 486
    invoke-direct/range {p0 .. p5}, Lcom/dsh/mobile/PhotoPrepModule$PhotoPrepException;-><init>(Ljava/lang/String;Ljava/lang/String;Ljava/lang/Throwable;ILkotlin/jvm/internal/DefaultConstructorMarker;)V

    .line 487
    .line 488
    .line 489
    throw v0

    .line 490
    :cond_c
    new-instance v0, Lcom/dsh/mobile/PhotoPrepModule$PhotoPrepException;

    .line 491
    .line 492
    const/4 v1, 0x4

    .line 493
    const/4 v2, 0x0

    .line 494
    const-string v3, "photo_write_failed"

    .line 495
    .line 496
    const-string v4, "\u76ee\u6807\u8def\u5f84\u4e0e\u6e90\u6587\u4ef6\u662f\u540c\u4e00\u4e2a"

    .line 497
    .line 498
    const/4 v5, 0x0

    .line 499
    move-object/from16 p0, v0

    .line 500
    .line 501
    move/from16 p4, v1

    .line 502
    .line 503
    move-object/from16 p5, v2

    .line 504
    .line 505
    move-object/from16 p1, v3

    .line 506
    .line 507
    move-object/from16 p2, v4

    .line 508
    .line 509
    move-object/from16 p3, v5

    .line 510
    .line 511
    invoke-direct/range {p0 .. p5}, Lcom/dsh/mobile/PhotoPrepModule$PhotoPrepException;-><init>(Ljava/lang/String;Ljava/lang/String;Ljava/lang/Throwable;ILkotlin/jvm/internal/DefaultConstructorMarker;)V

    .line 512
    .line 513
    .line 514
    throw v0

    .line 515
    :cond_d
    new-instance v0, Lcom/dsh/mobile/PhotoPrepModule$PhotoPrepException;

    .line 516
    .line 517
    const/4 v1, 0x4

    .line 518
    const/4 v2, 0x0

    .line 519
    const-string v3, "photo_bad_source"

    .line 520
    .line 521
    const-string v4, "\u6e90\u6587\u4ef6\u8bfb\u4e0d\u51fa\u6765"

    .line 522
    .line 523
    const/4 v5, 0x0

    .line 524
    move-object/from16 p0, v0

    .line 525
    .line 526
    move/from16 p4, v1

    .line 527
    .line 528
    move-object/from16 p5, v2

    .line 529
    .line 530
    move-object/from16 p1, v3

    .line 531
    .line 532
    move-object/from16 p2, v4

    .line 533
    .line 534
    move-object/from16 p3, v5

    .line 535
    .line 536
    invoke-direct/range {p0 .. p5}, Lcom/dsh/mobile/PhotoPrepModule$PhotoPrepException;-><init>(Ljava/lang/String;Ljava/lang/String;Ljava/lang/Throwable;ILkotlin/jvm/internal/DefaultConstructorMarker;)V

    .line 537
    .line 538
    .line 539
    throw v0
.end method

.method private final sampleSizeFor(II)I
    .locals 2

    .line 1
    const/4 p0, 0x1

    .line 2
    if-gtz p2, :cond_0

    .line 3
    .line 4
    return p0

    .line 5
    :cond_0
    move v0, p0

    .line 6
    :goto_0
    div-int v1, p1, v0

    .line 7
    .line 8
    if-le v1, p2, :cond_1

    .line 9
    .line 10
    shl-int/lit8 v0, v0, 0x1

    .line 11
    .line 12
    goto :goto_0

    .line 13
    :cond_1
    if-le v0, p0, :cond_2

    .line 14
    .line 15
    div-int/lit8 p0, v0, 0x2

    .line 16
    .line 17
    div-int/2addr p1, p0

    .line 18
    shl-int/lit8 p2, p2, 0x2

    .line 19
    .line 20
    div-int/lit8 p2, p2, 0x3

    .line 21
    .line 22
    if-gt p1, p2, :cond_2

    .line 23
    .line 24
    return p0

    .line 25
    :cond_2
    return v0
.end method

.method private final sourceMime(Ljava/io/File;)Ljava/lang/String;
    .locals 20

    .line 1
    const/16 v0, 0x10

    .line 2
    .line 3
    new-array v1, v0, [B

    .line 4
    .line 5
    const/4 v2, -0x1

    .line 6
    :try_start_0
    new-instance v3, Ljava/io/FileInputStream;
    :try_end_0
    .catch Ljava/lang/Exception; {:try_start_0 .. :try_end_0} :catch_0

    .line 7
    .line 8
    move-object/from16 v4, p1

    .line 9
    .line 10
    :try_start_1
    invoke-direct {v3, v4}, Ljava/io/FileInputStream;-><init>(Ljava/io/File;)V
    :try_end_1
    .catch Ljava/lang/Exception; {:try_start_1 .. :try_end_1} :catch_1

    .line 11
    .line 12
    .line 13
    :try_start_2
    invoke-virtual {v3, v1}, Ljava/io/FileInputStream;->read([B)I

    .line 14
    .line 15
    .line 16
    move-result v0
    :try_end_2
    .catchall {:try_start_2 .. :try_end_2} :catchall_0

    .line 17
    :try_start_3
    invoke-interface {v3}, Ljava/io/Closeable;->close()V
    :try_end_3
    .catch Ljava/lang/Exception; {:try_start_3 .. :try_end_3} :catch_1

    .line 18
    .line 19
    .line 20
    goto :goto_0

    .line 21
    :catchall_0
    move-exception v0

    .line 22
    move-object v5, v0

    .line 23
    :try_start_4
    throw v5
    :try_end_4
    .catchall {:try_start_4 .. :try_end_4} :catchall_1

    .line 24
    :catchall_1
    move-exception v0

    .line 25
    :try_start_5
    invoke-static {v3, v5}, Lfy3;->a(Ljava/io/Closeable;Ljava/lang/Throwable;)V

    .line 26
    .line 27
    .line 28
    throw v0
    :try_end_5
    .catch Ljava/lang/Exception; {:try_start_5 .. :try_end_5} :catch_1

    .line 29
    :catch_0
    move-object/from16 v4, p1

    .line 30
    .line 31
    :catch_1
    move v0, v2

    .line 32
    :goto_0
    const-string v3, "image/heif"

    .line 33
    .line 34
    const-string v5, "image/heic"

    .line 35
    .line 36
    const-string v6, "heif"

    .line 37
    .line 38
    const-string v7, "image/webp"

    .line 39
    .line 40
    const-string v8, "image/gif"

    .line 41
    .line 42
    const-string v9, "image/png"

    .line 43
    .line 44
    const-string v10, "image/jpeg"

    .line 45
    .line 46
    const/4 v11, 0x4

    .line 47
    if-lt v0, v11, :cond_8

    .line 48
    .line 49
    const/4 v13, 0x3

    .line 50
    const/4 v14, 0x2

    .line 51
    const/4 v15, 0x1

    .line 52
    if-lt v0, v13, :cond_1

    .line 53
    .line 54
    const/16 p0, 0x0

    .line 55
    .line 56
    aget-byte v12, v1, p0

    .line 57
    .line 58
    if-ne v12, v2, :cond_0

    .line 59
    .line 60
    aget-byte v12, v1, v15

    .line 61
    .line 62
    move/from16 v16, v13

    .line 63
    .line 64
    const/16 v13, -0x28

    .line 65
    .line 66
    if-ne v12, v13, :cond_2

    .line 67
    .line 68
    aget-byte v12, v1, v14

    .line 69
    .line 70
    if-ne v12, v2, :cond_2

    .line 71
    .line 72
    return-object v10

    .line 73
    :cond_0
    move/from16 v16, v13

    .line 74
    .line 75
    goto :goto_1

    .line 76
    :cond_1
    move/from16 v16, v13

    .line 77
    .line 78
    const/16 p0, 0x0

    .line 79
    .line 80
    :cond_2
    :goto_1
    aget-byte v2, v1, p0

    .line 81
    .line 82
    const/16 v12, -0x77

    .line 83
    .line 84
    const/16 v13, 0x47

    .line 85
    .line 86
    move/from16 p0, v14

    .line 87
    .line 88
    const/16 v14, 0x50

    .line 89
    .line 90
    if-ne v2, v12, :cond_3

    .line 91
    .line 92
    aget-byte v12, v1, v15

    .line 93
    .line 94
    if-ne v12, v14, :cond_3

    .line 95
    .line 96
    aget-byte v12, v1, p0

    .line 97
    .line 98
    move/from16 v17, v15

    .line 99
    .line 100
    const/16 v15, 0x4e

    .line 101
    .line 102
    if-ne v12, v15, :cond_4

    .line 103
    .line 104
    aget-byte v12, v1, v16

    .line 105
    .line 106
    if-ne v12, v13, :cond_4

    .line 107
    .line 108
    return-object v9

    .line 109
    :cond_3
    move/from16 v17, v15

    .line 110
    .line 111
    :cond_4
    const/16 v12, 0x46

    .line 112
    .line 113
    const/16 v15, 0x49

    .line 114
    .line 115
    if-ne v2, v13, :cond_5

    .line 116
    .line 117
    aget-byte v13, v1, v17

    .line 118
    .line 119
    if-ne v13, v15, :cond_5

    .line 120
    .line 121
    aget-byte v13, v1, p0

    .line 122
    .line 123
    if-ne v13, v12, :cond_5

    .line 124
    .line 125
    return-object v8

    .line 126
    :cond_5
    move/from16 v18, v11

    .line 127
    .line 128
    const/16 v11, 0xc

    .line 129
    .line 130
    const/16 v19, 0x8

    .line 131
    .line 132
    if-lt v0, v11, :cond_6

    .line 133
    .line 134
    const/16 v13, 0x52

    .line 135
    .line 136
    if-ne v2, v13, :cond_6

    .line 137
    .line 138
    aget-byte v2, v1, v17

    .line 139
    .line 140
    if-ne v2, v15, :cond_6

    .line 141
    .line 142
    aget-byte v2, v1, p0

    .line 143
    .line 144
    if-ne v2, v12, :cond_6

    .line 145
    .line 146
    aget-byte v2, v1, v16

    .line 147
    .line 148
    if-ne v2, v12, :cond_6

    .line 149
    .line 150
    aget-byte v2, v1, v19

    .line 151
    .line 152
    const/16 v12, 0x57

    .line 153
    .line 154
    if-ne v2, v12, :cond_6

    .line 155
    .line 156
    const/16 v2, 0x9

    .line 157
    .line 158
    aget-byte v2, v1, v2

    .line 159
    .line 160
    const/16 v12, 0x45

    .line 161
    .line 162
    if-ne v2, v12, :cond_6

    .line 163
    .line 164
    const/16 v2, 0xa

    .line 165
    .line 166
    aget-byte v2, v1, v2

    .line 167
    .line 168
    const/16 v12, 0x42

    .line 169
    .line 170
    if-ne v2, v12, :cond_6

    .line 171
    .line 172
    const/16 v2, 0xb

    .line 173
    .line 174
    aget-byte v2, v1, v2

    .line 175
    .line 176
    if-ne v2, v14, :cond_6

    .line 177
    .line 178
    return-object v7

    .line 179
    :cond_6
    if-lt v0, v11, :cond_8

    .line 180
    .line 181
    aget-byte v0, v1, v18

    .line 182
    .line 183
    const/16 v2, 0x66

    .line 184
    .line 185
    if-ne v0, v2, :cond_8

    .line 186
    .line 187
    const/4 v0, 0x5

    .line 188
    aget-byte v0, v1, v0

    .line 189
    .line 190
    const/16 v2, 0x74

    .line 191
    .line 192
    if-ne v0, v2, :cond_8

    .line 193
    .line 194
    const/4 v0, 0x6

    .line 195
    aget-byte v0, v1, v0

    .line 196
    .line 197
    const/16 v2, 0x79

    .line 198
    .line 199
    if-ne v0, v2, :cond_8

    .line 200
    .line 201
    const/4 v0, 0x7

    .line 202
    aget-byte v0, v1, v0

    .line 203
    .line 204
    const/16 v2, 0x70

    .line 205
    .line 206
    if-ne v0, v2, :cond_8

    .line 207
    .line 208
    new-instance v0, Ljava/lang/String;

    .line 209
    .line 210
    sget-object v2, Lr00;->b:Ljava/nio/charset/Charset;

    .line 211
    .line 212
    move/from16 v12, v18

    .line 213
    .line 214
    move/from16 v11, v19

    .line 215
    .line 216
    invoke-direct {v0, v1, v11, v12, v2}, Ljava/lang/String;-><init>([BIILjava/nio/charset/Charset;)V

    .line 217
    .line 218
    .line 219
    sget-object v1, Lcom/dsh/mobile/PhotoPrepModule;->HEIF_BRANDS:Ljava/util/Set;

    .line 220
    .line 221
    invoke-interface {v1, v0}, Ljava/util/Set;->contains(Ljava/lang/Object;)Z

    .line 222
    .line 223
    .line 224
    move-result v1

    .line 225
    if-eqz v1, :cond_8

    .line 226
    .line 227
    invoke-virtual {v0, v6}, Ljava/lang/Object;->equals(Ljava/lang/Object;)Z

    .line 228
    .line 229
    .line 230
    move-result v1

    .line 231
    if-nez v1, :cond_7

    .line 232
    .line 233
    const-string v1, "mif1"

    .line 234
    .line 235
    invoke-virtual {v0, v1}, Ljava/lang/Object;->equals(Ljava/lang/Object;)Z

    .line 236
    .line 237
    .line 238
    move-result v0

    .line 239
    if-nez v0, :cond_7

    .line 240
    .line 241
    move-object v3, v5

    .line 242
    :cond_7
    return-object v3

    .line 243
    :cond_8
    invoke-static {v4}, Lgs0;->c(Ljava/io/File;)Ljava/lang/String;

    .line 244
    .line 245
    .line 246
    move-result-object v0

    .line 247
    sget-object v1, Ljava/util/Locale;->US:Ljava/util/Locale;

    .line 248
    .line 249
    invoke-virtual {v1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 250
    .line 251
    .line 252
    invoke-virtual {v0, v1}, Ljava/lang/String;->toLowerCase(Ljava/util/Locale;)Ljava/lang/String;

    .line 253
    .line 254
    .line 255
    move-result-object v0

    .line 256
    invoke-virtual {v0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 257
    .line 258
    .line 259
    invoke-virtual {v0}, Ljava/lang/String;->hashCode()I

    .line 260
    .line 261
    .line 262
    move-result v1

    .line 263
    sparse-switch v1, :sswitch_data_0

    .line 264
    .line 265
    .line 266
    goto :goto_2

    .line 267
    :sswitch_0
    const-string v1, "webp"

    .line 268
    .line 269
    invoke-virtual {v0, v1}, Ljava/lang/String;->equals(Ljava/lang/Object;)Z

    .line 270
    .line 271
    .line 272
    move-result v0

    .line 273
    if-eqz v0, :cond_a

    .line 274
    .line 275
    move-object v3, v7

    .line 276
    goto :goto_3

    .line 277
    :sswitch_1
    const-string v1, "jpeg"

    .line 278
    .line 279
    invoke-virtual {v0, v1}, Ljava/lang/String;->equals(Ljava/lang/Object;)Z

    .line 280
    .line 281
    .line 282
    move-result v0

    .line 283
    if-nez v0, :cond_9

    .line 284
    .line 285
    goto :goto_2

    .line 286
    :sswitch_2
    invoke-virtual {v0, v6}, Ljava/lang/String;->equals(Ljava/lang/Object;)Z

    .line 287
    .line 288
    .line 289
    move-result v0

    .line 290
    if-nez v0, :cond_c

    .line 291
    .line 292
    goto :goto_2

    .line 293
    :sswitch_3
    const-string v1, "heic"

    .line 294
    .line 295
    invoke-virtual {v0, v1}, Ljava/lang/String;->equals(Ljava/lang/Object;)Z

    .line 296
    .line 297
    .line 298
    move-result v0

    .line 299
    if-eqz v0, :cond_a

    .line 300
    .line 301
    move-object v3, v5

    .line 302
    goto :goto_3

    .line 303
    :sswitch_4
    const-string v1, "png"

    .line 304
    .line 305
    invoke-virtual {v0, v1}, Ljava/lang/String;->equals(Ljava/lang/Object;)Z

    .line 306
    .line 307
    .line 308
    move-result v0

    .line 309
    if-eqz v0, :cond_a

    .line 310
    .line 311
    move-object v3, v9

    .line 312
    goto :goto_3

    .line 313
    :sswitch_5
    const-string v1, "jpg"

    .line 314
    .line 315
    invoke-virtual {v0, v1}, Ljava/lang/String;->equals(Ljava/lang/Object;)Z

    .line 316
    .line 317
    .line 318
    move-result v0

    .line 319
    if-eqz v0, :cond_a

    .line 320
    .line 321
    :cond_9
    move-object v3, v10

    .line 322
    goto :goto_3

    .line 323
    :sswitch_6
    const-string v1, "gif"

    .line 324
    .line 325
    invoke-virtual {v0, v1}, Ljava/lang/String;->equals(Ljava/lang/Object;)Z

    .line 326
    .line 327
    .line 328
    move-result v0

    .line 329
    if-nez v0, :cond_b

    .line 330
    .line 331
    :cond_a
    :goto_2
    const/4 v3, 0x0

    .line 332
    goto :goto_3

    .line 333
    :cond_b
    move-object v3, v8

    .line 334
    :cond_c
    :goto_3
    return-object v3

    .line 335
    :sswitch_data_0
    .sparse-switch
        0x18fc4 -> :sswitch_6
        0x19be1 -> :sswitch_5
        0x1b229 -> :sswitch_4
        0x30ced7 -> :sswitch_3
        0x30ceda -> :sswitch_2
        0x31e068 -> :sswitch_1
        0x379f9c -> :sswitch_0
    .end sparse-switch
.end method

.method private final writeBitmap(Landroid/graphics/Bitmap;Ljava/io/File;Ljava/lang/String;D)V
    .locals 6

    .line 1
    const-string p0, "image/png"

    .line 2
    .line 3
    invoke-static {p3, p0}, Lag1;->b(Ljava/lang/Object;Ljava/lang/Object;)Z

    .line 4
    .line 5
    .line 6
    move-result p0

    .line 7
    if-eqz p0, :cond_0

    .line 8
    .line 9
    sget-object p0, Landroid/graphics/Bitmap$CompressFormat;->PNG:Landroid/graphics/Bitmap$CompressFormat;

    .line 10
    .line 11
    goto :goto_0

    .line 12
    :cond_0
    sget-object p0, Landroid/graphics/Bitmap$CompressFormat;->JPEG:Landroid/graphics/Bitmap$CompressFormat;

    .line 13
    .line 14
    :goto_0
    sget-object p3, Landroid/graphics/Bitmap$CompressFormat;->PNG:Landroid/graphics/Bitmap$CompressFormat;

    .line 15
    .line 16
    const/16 v0, 0x64

    .line 17
    .line 18
    if-eq p0, p3, :cond_1

    .line 19
    .line 20
    const-wide/high16 v1, 0x4059000000000000L    # 100.0

    .line 21
    .line 22
    mul-double/2addr p4, v1

    .line 23
    invoke-static {p4, p5}, Lhj3;->a(D)I

    .line 24
    .line 25
    .line 26
    move-result p3

    .line 27
    const/4 p4, 0x1

    .line 28
    invoke-static {p3, p4, v0}, Lhw3;->c(III)I

    .line 29
    .line 30
    .line 31
    move-result v0

    .line 32
    :cond_1
    :try_start_0
    new-instance p3, Ljava/io/FileOutputStream;

    .line 33
    .line 34
    invoke-direct {p3, p2}, Ljava/io/FileOutputStream;-><init>(Ljava/io/File;)V
    :try_end_0
    .catch Lcom/dsh/mobile/PhotoPrepModule$PhotoPrepException; {:try_start_0 .. :try_end_0} :catch_1
    .catch Ljava/lang/Exception; {:try_start_0 .. :try_end_0} :catch_0

    .line 35
    .line 36
    .line 37
    :try_start_1
    invoke-virtual {p1, p0, v0, p3}, Landroid/graphics/Bitmap;->compress(Landroid/graphics/Bitmap$CompressFormat;ILjava/io/OutputStream;)Z

    .line 38
    .line 39
    .line 40
    move-result p0
    :try_end_1
    .catchall {:try_start_1 .. :try_end_1} :catchall_0

    .line 41
    if-eqz p0, :cond_2

    .line 42
    .line 43
    :try_start_2
    invoke-interface {p3}, Ljava/io/Closeable;->close()V
    :try_end_2
    .catch Lcom/dsh/mobile/PhotoPrepModule$PhotoPrepException; {:try_start_2 .. :try_end_2} :catch_1
    .catch Ljava/lang/Exception; {:try_start_2 .. :try_end_2} :catch_0

    .line 44
    .line 45
    .line 46
    return-void

    .line 47
    :cond_2
    :try_start_3
    new-instance v0, Lcom/dsh/mobile/PhotoPrepModule$PhotoPrepException;

    .line 48
    .line 49
    const-string v1, "photo_write_failed"

    .line 50
    .line 51
    const-string v2, "\u56fe\u7247\u7f16\u7801\u5931\u8d25"

    .line 52
    .line 53
    const/4 v4, 0x4

    .line 54
    const/4 v5, 0x0

    .line 55
    const/4 v3, 0x0

    .line 56
    invoke-direct/range {v0 .. v5}, Lcom/dsh/mobile/PhotoPrepModule$PhotoPrepException;-><init>(Ljava/lang/String;Ljava/lang/String;Ljava/lang/Throwable;ILkotlin/jvm/internal/DefaultConstructorMarker;)V

    .line 57
    .line 58
    .line 59
    throw v0
    :try_end_3
    .catchall {:try_start_3 .. :try_end_3} :catchall_0

    .line 60
    :catchall_0
    move-exception v0

    .line 61
    move-object p0, v0

    .line 62
    :try_start_4
    throw p0
    :try_end_4
    .catchall {:try_start_4 .. :try_end_4} :catchall_1

    .line 63
    :catchall_1
    move-exception v0

    .line 64
    move-object p1, v0

    .line 65
    :try_start_5
    invoke-static {p3, p0}, Lfy3;->a(Ljava/io/Closeable;Ljava/lang/Throwable;)V

    .line 66
    .line 67
    .line 68
    throw p1
    :try_end_5
    .catch Lcom/dsh/mobile/PhotoPrepModule$PhotoPrepException; {:try_start_5 .. :try_end_5} :catch_1
    .catch Ljava/lang/Exception; {:try_start_5 .. :try_end_5} :catch_0

    .line 69
    :catch_0
    move-exception v0

    .line 70
    move-object p0, v0

    .line 71
    new-instance p1, Lcom/dsh/mobile/PhotoPrepModule$PhotoPrepException;

    .line 72
    .line 73
    const-string p2, "photo_write_failed"

    .line 74
    .line 75
    const-string p3, "\u5199\u4e0d\u8fdb\u76ee\u6807\u8def\u5f84"

    .line 76
    .line 77
    invoke-direct {p1, p2, p3, p0}, Lcom/dsh/mobile/PhotoPrepModule$PhotoPrepException;-><init>(Ljava/lang/String;Ljava/lang/String;Ljava/lang/Throwable;)V

    .line 78
    .line 79
    .line 80
    throw p1

    .line 81
    :catch_1
    move-exception v0

    .line 82
    move-object p0, v0

    .line 83
    throw p0
.end method


# virtual methods
.method public final decodeRegion(Ljava/lang/String;Lcom/facebook/react/bridge/ReadableMap;Lcom/facebook/react/bridge/Promise;)V
    .locals 22
    .annotation runtime Lcom/facebook/react/bridge/ReactMethod;
    .end annotation

    .line 1
    move-object/from16 v2, p0

    .line 2
    .line 3
    move-object/from16 v0, p2

    .line 4
    .line 5
    move-object/from16 v1, p3

    .line 6
    .line 7
    invoke-virtual/range {p1 .. p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 8
    .line 9
    .line 10
    invoke-virtual {v0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 11
    .line 12
    .line 13
    invoke-virtual {v1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 14
    .line 15
    .line 16
    invoke-direct/range {p0 .. p1}, Lcom/dsh/mobile/PhotoPrepModule;->localFileOf(Ljava/lang/String;)Ljava/io/File;

    .line 17
    .line 18
    .line 19
    move-result-object v3

    .line 20
    const-string v4, "photo_bad_source"

    .line 21
    .line 22
    if-nez v3, :cond_0

    .line 23
    .line 24
    const-string v0, "\u8fd9\u4e2a\u5730\u5740\u4e0d\u662f\u672c\u673a\u6587\u4ef6"

    .line 25
    .line 26
    invoke-interface {v1, v4, v0}, Lcom/facebook/react/bridge/Promise;->reject(Ljava/lang/String;Ljava/lang/String;)V

    .line 27
    .line 28
    .line 29
    return-void

    .line 30
    :cond_0
    const-string v5, "rect"

    .line 31
    .line 32
    invoke-interface {v0, v5}, Lcom/facebook/react/bridge/ReadableMap;->getMap(Ljava/lang/String;)Lcom/facebook/react/bridge/ReadableMap;

    .line 33
    .line 34
    .line 35
    move-result-object v5

    .line 36
    const-string v6, "destPath"

    .line 37
    .line 38
    invoke-interface {v0, v6}, Lcom/facebook/react/bridge/ReadableMap;->getString(Ljava/lang/String;)Ljava/lang/String;

    .line 39
    .line 40
    .line 41
    move-result-object v6

    .line 42
    if-nez v6, :cond_1

    .line 43
    .line 44
    const-string v6, ""

    .line 45
    .line 46
    :cond_1
    if-nez v5, :cond_2

    .line 47
    .line 48
    const-string v0, "\u6ca1\u6709\u7ed9\u51fa\u89e3\u7801\u533a\u57df"

    .line 49
    .line 50
    invoke-interface {v1, v4, v0}, Lcom/facebook/react/bridge/Promise;->reject(Ljava/lang/String;Ljava/lang/String;)V

    .line 51
    .line 52
    .line 53
    return-void

    .line 54
    :cond_2
    invoke-static {v6}, Lrq2;->x(Ljava/lang/CharSequence;)Z

    .line 55
    .line 56
    .line 57
    move-result v7

    .line 58
    if-eqz v7, :cond_3

    .line 59
    .line 60
    const-string v0, "photo_write_failed"

    .line 61
    .line 62
    const-string v2, "\u76ee\u6807\u8def\u5f84\u662f\u7a7a\u7684"

    .line 63
    .line 64
    invoke-interface {v1, v0, v2}, Lcom/facebook/react/bridge/Promise;->reject(Ljava/lang/String;Ljava/lang/String;)V

    .line 65
    .line 66
    .line 67
    return-void

    .line 68
    :cond_3
    const-string v7, "x"

    .line 69
    .line 70
    const-wide/16 v8, 0x0

    .line 71
    .line 72
    invoke-direct {v2, v5, v7, v8, v9}, Lcom/dsh/mobile/PhotoPrepModule;->numberOr(Lcom/facebook/react/bridge/ReadableMap;Ljava/lang/String;D)D

    .line 73
    .line 74
    .line 75
    move-result-wide v10

    .line 76
    const-string v7, "y"

    .line 77
    .line 78
    invoke-direct {v2, v5, v7, v8, v9}, Lcom/dsh/mobile/PhotoPrepModule;->numberOr(Lcom/facebook/react/bridge/ReadableMap;Ljava/lang/String;D)D

    .line 79
    .line 80
    .line 81
    move-result-wide v12

    .line 82
    const-string v7, "width"

    .line 83
    .line 84
    invoke-direct {v2, v5, v7, v8, v9}, Lcom/dsh/mobile/PhotoPrepModule;->numberOr(Lcom/facebook/react/bridge/ReadableMap;Ljava/lang/String;D)D

    .line 85
    .line 86
    .line 87
    move-result-wide v14

    .line 88
    const-string v7, "height"

    .line 89
    .line 90
    invoke-direct {v2, v5, v7, v8, v9}, Lcom/dsh/mobile/PhotoPrepModule;->numberOr(Lcom/facebook/react/bridge/ReadableMap;Ljava/lang/String;D)D

    .line 91
    .line 92
    .line 93
    move-result-wide v16

    .line 94
    const-string v5, "maxSide"

    .line 95
    .line 96
    move-wide/from16 v18, v8

    .line 97
    .line 98
    const-wide/high16 v8, 0x40b0000000000000L    # 4096.0

    .line 99
    .line 100
    invoke-direct {v2, v0, v5, v8, v9}, Lcom/dsh/mobile/PhotoPrepModule;->numberOr(Lcom/facebook/react/bridge/ReadableMap;Ljava/lang/String;D)D

    .line 101
    .line 102
    .line 103
    move-result-wide v7

    .line 104
    double-to-int v0, v7

    .line 105
    const/4 v5, 0x1

    .line 106
    if-ge v0, v5, :cond_4

    .line 107
    .line 108
    move v0, v5

    .line 109
    :cond_4
    cmpg-double v5, v14, v18

    .line 110
    .line 111
    if-lez v5, :cond_5

    .line 112
    .line 113
    cmpg-double v5, v16, v18

    .line 114
    .line 115
    if-lez v5, :cond_5

    .line 116
    .line 117
    cmpg-double v5, v10, v18

    .line 118
    .line 119
    if-ltz v5, :cond_5

    .line 120
    .line 121
    cmpg-double v5, v12, v18

    .line 122
    .line 123
    if-ltz v5, :cond_5

    .line 124
    .line 125
    iget-object v4, v2, Lcom/dsh/mobile/PhotoPrepModule;->worker:Ljava/util/concurrent/ExecutorService;

    .line 126
    .line 127
    move-wide v7, v12

    .line 128
    move v13, v0

    .line 129
    new-instance v0, Lj22;

    .line 130
    .line 131
    move-wide/from16 v20, v14

    .line 132
    .line 133
    move-object v14, v4

    .line 134
    move-object v4, v6

    .line 135
    move-wide v5, v10

    .line 136
    move-wide/from16 v9, v20

    .line 137
    .line 138
    move-wide/from16 v11, v16

    .line 139
    .line 140
    invoke-direct/range {v0 .. v13}, Lj22;-><init>(Lcom/facebook/react/bridge/Promise;Lcom/dsh/mobile/PhotoPrepModule;Ljava/io/File;Ljava/lang/String;DDDDI)V

    .line 141
    .line 142
    .line 143
    invoke-interface {v14, v0}, Ljava/util/concurrent/Executor;->execute(Ljava/lang/Runnable;)V

    .line 144
    .line 145
    .line 146
    return-void

    .line 147
    :cond_5
    const-string v0, "\u89e3\u7801\u533a\u57df\u4e0d\u5408\u6cd5"

    .line 148
    .line 149
    invoke-interface {v1, v4, v0}, Lcom/facebook/react/bridge/Promise;->reject(Ljava/lang/String;Ljava/lang/String;)V

    .line 150
    .line 151
    .line 152
    return-void
.end method

.method public getName()Ljava/lang/String;
    .locals 0

    .line 1
    const-string p0, "DSHPhotoPrep"

    .line 2
    .line 3
    return-object p0
.end method

.method public invalidate()V
    .locals 1

    .line 1
    iget-object v0, p0, Lcom/dsh/mobile/PhotoPrepModule;->worker:Ljava/util/concurrent/ExecutorService;

    .line 2
    .line 3
    invoke-interface {v0}, Ljava/util/concurrent/ExecutorService;->shutdown()V

    .line 4
    .line 5
    .line 6
    invoke-super {p0}, Lcom/facebook/react/bridge/BaseJavaModule;->invalidate()V

    .line 7
    .line 8
    .line 9
    return-void
.end method

.method public final prepare(Ljava/lang/String;Ljava/lang/String;Lcom/facebook/react/bridge/ReadableMap;Lcom/facebook/react/bridge/Promise;)V
    .locals 22
    .annotation runtime Lcom/facebook/react/bridge/ReactMethod;
    .end annotation

    .line 1
    move-object/from16 v10, p0

    .line 2
    .line 3
    move-object/from16 v0, p3

    .line 4
    .line 5
    move-object/from16 v9, p4

    .line 6
    .line 7
    invoke-virtual/range {p1 .. p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 8
    .line 9
    .line 10
    invoke-virtual/range {p2 .. p2}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 11
    .line 12
    .line 13
    invoke-virtual {v0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 14
    .line 15
    .line 16
    invoke-virtual {v9}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 17
    .line 18
    .line 19
    const-string v1, "maxSide"

    .line 20
    .line 21
    const-wide/16 v2, 0x0

    .line 22
    .line 23
    invoke-direct {v10, v0, v1, v2, v3}, Lcom/dsh/mobile/PhotoPrepModule;->numberOr(Lcom/facebook/react/bridge/ReadableMap;Ljava/lang/String;D)D

    .line 24
    .line 25
    .line 26
    move-result-wide v4

    .line 27
    double-to-int v13, v4

    .line 28
    const-string v1, "quality"

    .line 29
    .line 30
    const-wide/high16 v4, 0x3ff0000000000000L    # 1.0

    .line 31
    .line 32
    invoke-direct {v10, v0, v1, v4, v5}, Lcom/dsh/mobile/PhotoPrepModule;->numberOr(Lcom/facebook/react/bridge/ReadableMap;Ljava/lang/String;D)D

    .line 33
    .line 34
    .line 35
    move-result-wide v14

    .line 36
    const-string v1, "raw"

    .line 37
    .line 38
    invoke-interface {v0, v1}, Lcom/facebook/react/bridge/ReadableMap;->hasKey(Ljava/lang/String;)Z

    .line 39
    .line 40
    .line 41
    move-result v4

    .line 42
    if-eqz v4, :cond_0

    .line 43
    .line 44
    invoke-interface {v0, v1}, Lcom/facebook/react/bridge/ReadableMap;->getType(Ljava/lang/String;)Lcom/facebook/react/bridge/ReadableType;

    .line 45
    .line 46
    .line 47
    move-result-object v4

    .line 48
    sget-object v5, Lcom/facebook/react/bridge/ReadableType;->Boolean:Lcom/facebook/react/bridge/ReadableType;

    .line 49
    .line 50
    if-ne v4, v5, :cond_0

    .line 51
    .line 52
    invoke-interface {v0, v1}, Lcom/facebook/react/bridge/ReadableMap;->getBoolean(Ljava/lang/String;)Z

    .line 53
    .line 54
    .line 55
    move-result v1

    .line 56
    if-eqz v1, :cond_0

    .line 57
    .line 58
    const/4 v1, 0x1

    .line 59
    :goto_0
    move/from16 v16, v1

    .line 60
    .line 61
    goto :goto_1

    .line 62
    :cond_0
    const/4 v1, 0x0

    .line 63
    goto :goto_0

    .line 64
    :goto_1
    invoke-direct/range {p0 .. p1}, Lcom/dsh/mobile/PhotoPrepModule;->localFileOf(Ljava/lang/String;)Ljava/io/File;

    .line 65
    .line 66
    .line 67
    move-result-object v11

    .line 68
    if-nez v11, :cond_1

    .line 69
    .line 70
    const-string v0, "photo_bad_source"

    .line 71
    .line 72
    const-string v1, "\u8fd9\u4e2a\u5730\u5740\u4e0d\u662f\u672c\u673a\u6587\u4ef6"

    .line 73
    .line 74
    invoke-interface {v9, v0, v1}, Lcom/facebook/react/bridge/Promise;->reject(Ljava/lang/String;Ljava/lang/String;)V

    .line 75
    .line 76
    .line 77
    return-void

    .line 78
    :cond_1
    invoke-static/range {p2 .. p2}, Lrq2;->x(Ljava/lang/CharSequence;)Z

    .line 79
    .line 80
    .line 81
    move-result v1

    .line 82
    if-eqz v1, :cond_2

    .line 83
    .line 84
    const-string v0, "photo_write_failed"

    .line 85
    .line 86
    const-string v1, "\u76ee\u6807\u8def\u5f84\u662f\u7a7a\u7684"

    .line 87
    .line 88
    invoke-interface {v9, v0, v1}, Lcom/facebook/react/bridge/Promise;->reject(Ljava/lang/String;Ljava/lang/String;)V

    .line 89
    .line 90
    .line 91
    return-void

    .line 92
    :cond_2
    const-string v1, "traceId"

    .line 93
    .line 94
    invoke-direct {v10, v0, v1, v2, v3}, Lcom/dsh/mobile/PhotoPrepModule;->numberOr(Lcom/facebook/react/bridge/ReadableMap;Ljava/lang/String;D)D

    .line 95
    .line 96
    .line 97
    move-result-wide v4

    .line 98
    const-string v1, "traceIndex"

    .line 99
    .line 100
    invoke-direct {v10, v0, v1, v2, v3}, Lcom/dsh/mobile/PhotoPrepModule;->numberOr(Lcom/facebook/react/bridge/ReadableMap;Ljava/lang/String;D)D

    .line 101
    .line 102
    .line 103
    move-result-wide v6

    .line 104
    const-string v1, "traceRun"

    .line 105
    .line 106
    invoke-direct {v10, v0, v1, v2, v3}, Lcom/dsh/mobile/PhotoPrepModule;->numberOr(Lcom/facebook/react/bridge/ReadableMap;Ljava/lang/String;D)D

    .line 107
    .line 108
    .line 109
    move-result-wide v0

    .line 110
    sget-object v2, Lcom/dsh/mobile/ActionTraceRecorder;->INSTANCE:Lcom/dsh/mobile/ActionTraceRecorder;

    .line 111
    .line 112
    invoke-virtual {v2}, Lcom/dsh/mobile/ActionTraceRecorder;->now()D

    .line 113
    .line 114
    .line 115
    move-result-wide v2

    .line 116
    iget-object v8, v10, Lcom/dsh/mobile/PhotoPrepModule;->worker:Ljava/util/concurrent/ExecutorService;

    .line 117
    .line 118
    move-object v12, v8

    .line 119
    move-wide/from16 v18, v6

    .line 120
    .line 121
    move-wide v7, v0

    .line 122
    move-wide/from16 v20, v4

    .line 123
    .line 124
    move-wide v5, v2

    .line 125
    move-wide/from16 v1, v20

    .line 126
    .line 127
    move-wide/from16 v3, v18

    .line 128
    .line 129
    new-instance v0, Lg22;

    .line 130
    .line 131
    move-object/from16 v17, v12

    .line 132
    .line 133
    move-object/from16 v12, p2

    .line 134
    .line 135
    invoke-direct/range {v0 .. v16}, Lg22;-><init>(DDDDLcom/facebook/react/bridge/Promise;Lcom/dsh/mobile/PhotoPrepModule;Ljava/io/File;Ljava/lang/String;IDZ)V

    .line 136
    .line 137
    .line 138
    move-object/from16 v12, v17

    .line 139
    .line 140
    invoke-interface {v12, v0}, Ljava/util/concurrent/Executor;->execute(Ljava/lang/Runnable;)V

    .line 141
    .line 142
    .line 143
    return-void
.end method
