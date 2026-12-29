.class public final Lmd1;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"


# static fields
.field public static final w:Ljava/util/HashSet;


# instance fields
.field public a:Landroid/net/Uri;

.field public b:Lkd1;

.field public c:I

.field public d:Lce2;

.field public e:Leg2;

.field public f:Lgc1;

.field public g:Ljd1;

.field public h:Z

.field public i:Z

.field public j:Z

.field public k:Z

.field public l:Lr52;

.field public m:Lt32;

.field public n:Ljava/lang/Boolean;

.field public o:Lsd2;

.field public p:Lgm;

.field public q:Ljava/lang/Boolean;

.field public r:Lhh0;

.field public s:I

.field public t:Ljava/lang/String;

.field public u:Ljava/lang/String;

.field public v:Ljava/lang/Boolean;


# direct methods
.method static constructor <clinit>()V
    .locals 1

    .line 1
    new-instance v0, Ljava/util/HashSet;

    .line 2
    .line 3
    invoke-direct {v0}, Ljava/util/HashSet;-><init>()V

    .line 4
    .line 5
    .line 6
    sput-object v0, Lmd1;->w:Ljava/util/HashSet;

    .line 7
    .line 8
    return-void
.end method

.method public static b(Lld1;)Lmd1;
    .locals 3

    .line 1
    invoke-virtual {p0}, Lld1;->getSourceUri()Landroid/net/Uri;

    .line 2
    .line 3
    .line 4
    move-result-object v0

    .line 5
    invoke-static {v0}, Lmd1;->d(Landroid/net/Uri;)Lmd1;

    .line 6
    .line 7
    .line 8
    move-result-object v0

    .line 9
    invoke-virtual {p0}, Lld1;->getImageDecodeOptions()Lgc1;

    .line 10
    .line 11
    .line 12
    move-result-object v1

    .line 13
    iput-object v1, v0, Lmd1;->f:Lgc1;

    .line 14
    .line 15
    invoke-virtual {p0}, Lld1;->getBytesRange()Lgm;

    .line 16
    .line 17
    .line 18
    move-result-object v1

    .line 19
    iput-object v1, v0, Lmd1;->p:Lgm;

    .line 20
    .line 21
    invoke-virtual {p0}, Lld1;->getCacheChoice()Ljd1;

    .line 22
    .line 23
    .line 24
    move-result-object v1

    .line 25
    iput-object v1, v0, Lmd1;->g:Ljd1;

    .line 26
    .line 27
    invoke-virtual {p0}, Lld1;->getLocalThumbnailPreviewsEnabled()Z

    .line 28
    .line 29
    .line 30
    move-result v1

    .line 31
    iput-boolean v1, v0, Lmd1;->j:Z

    .line 32
    .line 33
    invoke-virtual {p0}, Lld1;->getLoadThumbnailOnlyForAndroidSdkAboveQ()Z

    .line 34
    .line 35
    .line 36
    move-result v1

    .line 37
    iput-boolean v1, v0, Lmd1;->k:Z

    .line 38
    .line 39
    invoke-virtual {p0}, Lld1;->getLowestPermittedRequestLevel()Lkd1;

    .line 40
    .line 41
    .line 42
    move-result-object v1

    .line 43
    iput-object v1, v0, Lmd1;->b:Lkd1;

    .line 44
    .line 45
    invoke-virtual {p0}, Lld1;->getCachesDisabled()I

    .line 46
    .line 47
    .line 48
    move-result v1

    .line 49
    iput v1, v0, Lmd1;->c:I

    .line 50
    .line 51
    iget-object v1, v0, Lmd1;->g:Ljd1;

    .line 52
    .line 53
    sget-object v2, Ljd1;->Y:Ljd1;

    .line 54
    .line 55
    if-eq v1, v2, :cond_0

    .line 56
    .line 57
    const/4 v1, 0x0

    .line 58
    iput-object v1, v0, Lmd1;->t:Ljava/lang/String;

    .line 59
    .line 60
    :cond_0
    invoke-virtual {p0}, Lld1;->getPostprocessor()Lt32;

    .line 61
    .line 62
    .line 63
    move-result-object v1

    .line 64
    iput-object v1, v0, Lmd1;->m:Lt32;

    .line 65
    .line 66
    invoke-virtual {p0}, Lld1;->getProgressiveRenderingEnabled()Z

    .line 67
    .line 68
    .line 69
    move-result v1

    .line 70
    iput-boolean v1, v0, Lmd1;->h:Z

    .line 71
    .line 72
    invoke-virtual {p0}, Lld1;->getPriority()Lr52;

    .line 73
    .line 74
    .line 75
    move-result-object v1

    .line 76
    iput-object v1, v0, Lmd1;->l:Lr52;

    .line 77
    .line 78
    invoke-virtual {p0}, Lld1;->getResizeOptions()Lce2;

    .line 79
    .line 80
    .line 81
    move-result-object v1

    .line 82
    iput-object v1, v0, Lmd1;->d:Lce2;

    .line 83
    .line 84
    invoke-virtual {p0}, Lld1;->getRequestListener()Lsd2;

    .line 85
    .line 86
    .line 87
    move-result-object v1

    .line 88
    iput-object v1, v0, Lmd1;->o:Lsd2;

    .line 89
    .line 90
    invoke-virtual {p0}, Lld1;->getRotationOptions()Leg2;

    .line 91
    .line 92
    .line 93
    move-result-object v1

    .line 94
    iput-object v1, v0, Lmd1;->e:Leg2;

    .line 95
    .line 96
    invoke-virtual {p0}, Lld1;->shouldDecodePrefetches()Ljava/lang/Boolean;

    .line 97
    .line 98
    .line 99
    move-result-object v1

    .line 100
    iput-object v1, v0, Lmd1;->n:Ljava/lang/Boolean;

    .line 101
    .line 102
    invoke-virtual {p0}, Lld1;->getDelayMs()I

    .line 103
    .line 104
    .line 105
    move-result v1

    .line 106
    iput v1, v0, Lmd1;->s:I

    .line 107
    .line 108
    invoke-virtual {p0}, Lld1;->getDiskCacheId()Ljava/lang/String;

    .line 109
    .line 110
    .line 111
    move-result-object v1

    .line 112
    iput-object v1, v0, Lmd1;->t:Ljava/lang/String;

    .line 113
    .line 114
    invoke-virtual {p0}, Lld1;->getCustomCacheKey()Ljava/lang/String;

    .line 115
    .line 116
    .line 117
    move-result-object v1

    .line 118
    iput-object v1, v0, Lmd1;->u:Ljava/lang/String;

    .line 119
    .line 120
    invoke-virtual {p0}, Lld1;->getDownsampleOverride()Lhh0;

    .line 121
    .line 122
    .line 123
    move-result-object v1

    .line 124
    iput-object v1, v0, Lmd1;->r:Lhh0;

    .line 125
    .line 126
    invoke-virtual {p0}, Lld1;->getResizingAllowedOverride()Ljava/lang/Boolean;

    .line 127
    .line 128
    .line 129
    move-result-object v1

    .line 130
    iput-object v1, v0, Lmd1;->q:Ljava/lang/Boolean;

    .line 131
    .line 132
    invoke-virtual {p0}, Lld1;->isFirstFrameThumbnailEnabled()Ljava/lang/Boolean;

    .line 133
    .line 134
    .line 135
    move-result-object v1

    .line 136
    iput-object v1, v0, Lmd1;->v:Ljava/lang/Boolean;

    .line 137
    .line 138
    invoke-virtual {p0}, Lld1;->getSkipEncodedPartialImagesInCachesNotInRequestRange()Z

    .line 139
    .line 140
    .line 141
    move-result p0

    .line 142
    iput-boolean p0, v0, Lmd1;->i:Z

    .line 143
    .line 144
    return-object v0
.end method

.method public static c(Landroid/net/Uri;)Z
    .locals 3

    .line 1
    sget-object v0, Lmd1;->w:Ljava/util/HashSet;

    .line 2
    .line 3
    if-eqz v0, :cond_1

    .line 4
    .line 5
    if-eqz p0, :cond_1

    .line 6
    .line 7
    invoke-virtual {v0}, Ljava/util/HashSet;->iterator()Ljava/util/Iterator;

    .line 8
    .line 9
    .line 10
    move-result-object v0

    .line 11
    :cond_0
    invoke-interface {v0}, Ljava/util/Iterator;->hasNext()Z

    .line 12
    .line 13
    .line 14
    move-result v1

    .line 15
    if-eqz v1, :cond_1

    .line 16
    .line 17
    invoke-interface {v0}, Ljava/util/Iterator;->next()Ljava/lang/Object;

    .line 18
    .line 19
    .line 20
    move-result-object v1

    .line 21
    check-cast v1, Ljava/lang/String;

    .line 22
    .line 23
    invoke-virtual {p0}, Landroid/net/Uri;->getScheme()Ljava/lang/String;

    .line 24
    .line 25
    .line 26
    move-result-object v2

    .line 27
    invoke-virtual {v1, v2}, Ljava/lang/String;->equals(Ljava/lang/Object;)Z

    .line 28
    .line 29
    .line 30
    move-result v1

    .line 31
    if-eqz v1, :cond_0

    .line 32
    .line 33
    const/4 p0, 0x1

    .line 34
    return p0

    .line 35
    :cond_1
    const/4 p0, 0x0

    .line 36
    return p0
.end method

.method public static d(Landroid/net/Uri;)Lmd1;
    .locals 4

    .line 1
    new-instance v0, Lmd1;

    .line 2
    .line 3
    invoke-direct {v0}, Ljava/lang/Object;-><init>()V

    .line 4
    .line 5
    .line 6
    const/4 v1, 0x0

    .line 7
    iput-object v1, v0, Lmd1;->a:Landroid/net/Uri;

    .line 8
    .line 9
    sget-object v2, Lkd1;->X:Lkd1;

    .line 10
    .line 11
    iput-object v2, v0, Lmd1;->b:Lkd1;

    .line 12
    .line 13
    const/4 v2, 0x0

    .line 14
    iput v2, v0, Lmd1;->c:I

    .line 15
    .line 16
    iput-object v1, v0, Lmd1;->d:Lce2;

    .line 17
    .line 18
    iput-object v1, v0, Lmd1;->e:Leg2;

    .line 19
    .line 20
    sget-object v3, Lgc1;->c:Lgc1;

    .line 21
    .line 22
    iput-object v3, v0, Lmd1;->f:Lgc1;

    .line 23
    .line 24
    sget-object v3, Ljd1;->X:Ljd1;

    .line 25
    .line 26
    iput-object v3, v0, Lmd1;->g:Ljd1;

    .line 27
    .line 28
    iput-boolean v2, v0, Lmd1;->h:Z

    .line 29
    .line 30
    iput-boolean v2, v0, Lmd1;->i:Z

    .line 31
    .line 32
    iput-boolean v2, v0, Lmd1;->j:Z

    .line 33
    .line 34
    iput-boolean v2, v0, Lmd1;->k:Z

    .line 35
    .line 36
    sget-object v2, Lr52;->Z:Lr52;

    .line 37
    .line 38
    iput-object v2, v0, Lmd1;->l:Lr52;

    .line 39
    .line 40
    iput-object v1, v0, Lmd1;->m:Lt32;

    .line 41
    .line 42
    iput-object v1, v0, Lmd1;->n:Ljava/lang/Boolean;

    .line 43
    .line 44
    iput-object v1, v0, Lmd1;->p:Lgm;

    .line 45
    .line 46
    iput-object v1, v0, Lmd1;->q:Ljava/lang/Boolean;

    .line 47
    .line 48
    iput-object v1, v0, Lmd1;->r:Lhh0;

    .line 49
    .line 50
    iput-object v1, v0, Lmd1;->t:Ljava/lang/String;

    .line 51
    .line 52
    iput-object v1, v0, Lmd1;->u:Ljava/lang/String;

    .line 53
    .line 54
    sget-object v1, Ljava/lang/Boolean;->FALSE:Ljava/lang/Boolean;

    .line 55
    .line 56
    iput-object v1, v0, Lmd1;->v:Ljava/lang/Boolean;

    .line 57
    .line 58
    invoke-virtual {p0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 59
    .line 60
    .line 61
    iput-object p0, v0, Lmd1;->a:Landroid/net/Uri;

    .line 62
    .line 63
    return-object v0
.end method


# virtual methods
.method public final a()Lld1;
    .locals 2

    .line 1
    iget-object v0, p0, Lmd1;->a:Landroid/net/Uri;

    .line 2
    .line 3
    if-eqz v0, :cond_4

    .line 4
    .line 5
    invoke-static {v0}, Li23;->b(Landroid/net/Uri;)Ljava/lang/String;

    .line 6
    .line 7
    .line 8
    move-result-object v0

    .line 9
    const-string v1, "res"

    .line 10
    .line 11
    invoke-virtual {v1, v0}, Ljava/lang/Object;->equals(Ljava/lang/Object;)Z

    .line 12
    .line 13
    .line 14
    move-result v0

    .line 15
    if-eqz v0, :cond_2

    .line 16
    .line 17
    iget-object v0, p0, Lmd1;->a:Landroid/net/Uri;

    .line 18
    .line 19
    invoke-virtual {v0}, Landroid/net/Uri;->isAbsolute()Z

    .line 20
    .line 21
    .line 22
    move-result v0

    .line 23
    if-eqz v0, :cond_1

    .line 24
    .line 25
    iget-object v0, p0, Lmd1;->a:Landroid/net/Uri;

    .line 26
    .line 27
    invoke-virtual {v0}, Landroid/net/Uri;->getPath()Ljava/lang/String;

    .line 28
    .line 29
    .line 30
    move-result-object v0

    .line 31
    invoke-virtual {v0}, Ljava/lang/String;->isEmpty()Z

    .line 32
    .line 33
    .line 34
    move-result v0

    .line 35
    if-nez v0, :cond_0

    .line 36
    .line 37
    :try_start_0
    iget-object v0, p0, Lmd1;->a:Landroid/net/Uri;

    .line 38
    .line 39
    invoke-virtual {v0}, Landroid/net/Uri;->getPath()Ljava/lang/String;

    .line 40
    .line 41
    .line 42
    move-result-object v0

    .line 43
    const/4 v1, 0x1

    .line 44
    invoke-virtual {v0, v1}, Ljava/lang/String;->substring(I)Ljava/lang/String;

    .line 45
    .line 46
    .line 47
    move-result-object v0

    .line 48
    invoke-static {v0}, Ljava/lang/Integer;->parseInt(Ljava/lang/String;)I
    :try_end_0
    .catch Ljava/lang/NumberFormatException; {:try_start_0 .. :try_end_0} :catch_0

    .line 49
    .line 50
    .line 51
    goto :goto_0

    .line 52
    :catch_0
    new-instance p0, Lqh;

    .line 53
    .line 54
    const-string v0, "Resource URI path must be a resource id."

    .line 55
    .line 56
    invoke-direct {p0, v0}, Lqh;-><init>(Ljava/lang/String;)V

    .line 57
    .line 58
    .line 59
    throw p0

    .line 60
    :cond_0
    new-instance p0, Lqh;

    .line 61
    .line 62
    const-string v0, "Resource URI must not be empty"

    .line 63
    .line 64
    invoke-direct {p0, v0}, Lqh;-><init>(Ljava/lang/String;)V

    .line 65
    .line 66
    .line 67
    throw p0

    .line 68
    :cond_1
    new-instance p0, Lqh;

    .line 69
    .line 70
    const-string v0, "Resource URI path must be absolute."

    .line 71
    .line 72
    invoke-direct {p0, v0}, Lqh;-><init>(Ljava/lang/String;)V

    .line 73
    .line 74
    .line 75
    throw p0

    .line 76
    :cond_2
    :goto_0
    iget-object v0, p0, Lmd1;->a:Landroid/net/Uri;

    .line 77
    .line 78
    invoke-static {v0}, Li23;->b(Landroid/net/Uri;)Ljava/lang/String;

    .line 79
    .line 80
    .line 81
    move-result-object v0

    .line 82
    const-string v1, "asset"

    .line 83
    .line 84
    invoke-virtual {v1, v0}, Ljava/lang/Object;->equals(Ljava/lang/Object;)Z

    .line 85
    .line 86
    .line 87
    move-result v0

    .line 88
    if-eqz v0, :cond_3

    .line 89
    .line 90
    iget-object v0, p0, Lmd1;->a:Landroid/net/Uri;

    .line 91
    .line 92
    invoke-virtual {v0}, Landroid/net/Uri;->isAbsolute()Z

    .line 93
    .line 94
    .line 95
    move-result v0

    .line 96
    if-nez v0, :cond_3

    .line 97
    .line 98
    new-instance p0, Lqh;

    .line 99
    .line 100
    const-string v0, "Asset URI path must be absolute."

    .line 101
    .line 102
    invoke-direct {p0, v0}, Lqh;-><init>(Ljava/lang/String;)V

    .line 103
    .line 104
    .line 105
    throw p0

    .line 106
    :cond_3
    new-instance v0, Lld1;

    .line 107
    .line 108
    invoke-direct {v0, p0}, Lld1;-><init>(Lmd1;)V

    .line 109
    .line 110
    .line 111
    return-object v0

    .line 112
    :cond_4
    new-instance p0, Lqh;

    .line 113
    .line 114
    const-string v0, "Source must be set!"

    .line 115
    .line 116
    invoke-direct {p0, v0}, Lqh;-><init>(Ljava/lang/String;)V

    .line 117
    .line 118
    .line 119
    throw p0
.end method
