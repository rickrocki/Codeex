.class public Lld1;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"


# static fields
.field public static final REQUEST_TO_URI_FN:Ldu0;
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "Ldu0;"
        }
    .end annotation
.end field

.field private static sCacheHashcode:Z

.field private static sUseCachedHashcodeInEquals:Z


# instance fields
.field private final mBytesRange:Lgm;

.field private final mCacheChoice:Ljd1;

.field protected mCachesDisabled:I

.field private final mCustomCacheKey:Ljava/lang/String;

.field private final mDecodePrefetches:Ljava/lang/Boolean;

.field private final mDelayMs:I

.field private final mDiskCacheId:Ljava/lang/String;

.field private final mDownsampleOverride:Lhh0;

.field private mHashcode:I

.field private final mImageDecodeOptions:Lgc1;

.field private final mIsDiskCacheEnabled:Z

.field private final mIsFirstFrameThumbnailEnabled:Ljava/lang/Boolean;

.field private final mIsMemoryCacheEnabled:Z

.field private final mLoadThumbnailOnly:Z

.field private final mLocalThumbnailPreviewsEnabled:Z

.field private final mLowestPermittedRequestLevel:Lkd1;

.field private final mPostprocessor:Lt32;

.field private final mProgressiveRenderingEnabled:Z

.field private final mRequestListener:Lsd2;

.field private final mRequestPriority:Lr52;

.field private final mResizeOptions:Lce2;

.field private final mResizingAllowedOverride:Ljava/lang/Boolean;

.field private final mRotationOptions:Leg2;

.field private final mSkipEncodedPartialImagesInCachesNotInRequestRange:Z

.field private mSourceFile:Ljava/io/File;

.field private final mSourceUri:Landroid/net/Uri;

.field private final mSourceUriType:I


# direct methods
.method static constructor <clinit>()V
    .locals 1

    .line 1
    new-instance v0, Lew1;

    .line 2
    .line 3
    invoke-direct {v0}, Ljava/lang/Object;-><init>()V

    .line 4
    .line 5
    .line 6
    sput-object v0, Lld1;->REQUEST_TO_URI_FN:Ldu0;

    .line 7
    .line 8
    return-void
.end method

.method public constructor <init>(Lmd1;)V
    .locals 5

    .line 1
    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    .line 2
    .line 3
    .line 4
    iget-object v0, p1, Lmd1;->g:Ljd1;

    .line 5
    .line 6
    iput-object v0, p0, Lld1;->mCacheChoice:Ljd1;

    .line 7
    .line 8
    iget-object v0, p1, Lmd1;->a:Landroid/net/Uri;

    .line 9
    .line 10
    iput-object v0, p0, Lld1;->mSourceUri:Landroid/net/Uri;

    .line 11
    .line 12
    const/4 v1, 0x0

    .line 13
    const/4 v2, -0x1

    .line 14
    if-eqz v0, :cond_8

    .line 15
    .line 16
    invoke-static {v0}, Li23;->d(Landroid/net/Uri;)Z

    .line 17
    .line 18
    .line 19
    move-result v3

    .line 20
    if-eqz v3, :cond_0

    .line 21
    .line 22
    move v2, v1

    .line 23
    goto/16 :goto_1

    .line 24
    .line 25
    :cond_0
    invoke-virtual {v0}, Landroid/net/Uri;->getPath()Ljava/lang/String;

    .line 26
    .line 27
    .line 28
    move-result-object v3

    .line 29
    if-eqz v3, :cond_3

    .line 30
    .line 31
    invoke-static {v0}, Li23;->b(Landroid/net/Uri;)Ljava/lang/String;

    .line 32
    .line 33
    .line 34
    move-result-object v3

    .line 35
    const-string v4, "file"

    .line 36
    .line 37
    invoke-virtual {v4, v3}, Ljava/lang/Object;->equals(Ljava/lang/Object;)Z

    .line 38
    .line 39
    .line 40
    move-result v3

    .line 41
    if-eqz v3, :cond_3

    .line 42
    .line 43
    invoke-virtual {v0}, Landroid/net/Uri;->getPath()Ljava/lang/String;

    .line 44
    .line 45
    .line 46
    move-result-object v0

    .line 47
    invoke-static {v0}, Liq1;->a(Ljava/lang/String;)Ljava/lang/String;

    .line 48
    .line 49
    .line 50
    move-result-object v0

    .line 51
    if-eqz v0, :cond_1

    .line 52
    .line 53
    const-string v2, "video/"

    .line 54
    .line 55
    invoke-static {v0, v2, v1}, Lzq2;->o(Ljava/lang/String;Ljava/lang/String;Z)Z

    .line 56
    .line 57
    .line 58
    move-result v0

    .line 59
    goto :goto_0

    .line 60
    :cond_1
    move v0, v1

    .line 61
    :goto_0
    if-eqz v0, :cond_2

    .line 62
    .line 63
    const/4 v2, 0x2

    .line 64
    goto :goto_1

    .line 65
    :cond_2
    const/4 v2, 0x3

    .line 66
    goto :goto_1

    .line 67
    :cond_3
    invoke-static {v0}, Li23;->b(Landroid/net/Uri;)Ljava/lang/String;

    .line 68
    .line 69
    .line 70
    move-result-object v3

    .line 71
    const-string v4, "content"

    .line 72
    .line 73
    invoke-virtual {v4, v3}, Ljava/lang/Object;->equals(Ljava/lang/Object;)Z

    .line 74
    .line 75
    .line 76
    move-result v3

    .line 77
    if-eqz v3, :cond_4

    .line 78
    .line 79
    const/4 v2, 0x4

    .line 80
    goto :goto_1

    .line 81
    :cond_4
    invoke-static {v0}, Li23;->b(Landroid/net/Uri;)Ljava/lang/String;

    .line 82
    .line 83
    .line 84
    move-result-object v3

    .line 85
    const-string v4, "asset"

    .line 86
    .line 87
    invoke-virtual {v4, v3}, Ljava/lang/Object;->equals(Ljava/lang/Object;)Z

    .line 88
    .line 89
    .line 90
    move-result v3

    .line 91
    if-eqz v3, :cond_5

    .line 92
    .line 93
    const/4 v2, 0x5

    .line 94
    goto :goto_1

    .line 95
    :cond_5
    invoke-static {v0}, Li23;->b(Landroid/net/Uri;)Ljava/lang/String;

    .line 96
    .line 97
    .line 98
    move-result-object v3

    .line 99
    const-string v4, "res"

    .line 100
    .line 101
    invoke-virtual {v4, v3}, Ljava/lang/Object;->equals(Ljava/lang/Object;)Z

    .line 102
    .line 103
    .line 104
    move-result v3

    .line 105
    if-eqz v3, :cond_6

    .line 106
    .line 107
    const/4 v2, 0x6

    .line 108
    goto :goto_1

    .line 109
    :cond_6
    const-string v3, "data"

    .line 110
    .line 111
    invoke-static {v0}, Li23;->b(Landroid/net/Uri;)Ljava/lang/String;

    .line 112
    .line 113
    .line 114
    move-result-object v4

    .line 115
    invoke-virtual {v3, v4}, Ljava/lang/Object;->equals(Ljava/lang/Object;)Z

    .line 116
    .line 117
    .line 118
    move-result v3

    .line 119
    if-eqz v3, :cond_7

    .line 120
    .line 121
    const/4 v2, 0x7

    .line 122
    goto :goto_1

    .line 123
    :cond_7
    invoke-static {v0}, Li23;->b(Landroid/net/Uri;)Ljava/lang/String;

    .line 124
    .line 125
    .line 126
    move-result-object v0

    .line 127
    const-string v3, "android.resource"

    .line 128
    .line 129
    invoke-virtual {v3, v0}, Ljava/lang/Object;->equals(Ljava/lang/Object;)Z

    .line 130
    .line 131
    .line 132
    move-result v0

    .line 133
    if-eqz v0, :cond_8

    .line 134
    .line 135
    const/16 v2, 0x8

    .line 136
    .line 137
    :cond_8
    :goto_1
    iput v2, p0, Lld1;->mSourceUriType:I

    .line 138
    .line 139
    iget-boolean v0, p1, Lmd1;->h:Z

    .line 140
    .line 141
    iput-boolean v0, p0, Lld1;->mProgressiveRenderingEnabled:Z

    .line 142
    .line 143
    iget-boolean v0, p1, Lmd1;->i:Z

    .line 144
    .line 145
    iput-boolean v0, p0, Lld1;->mSkipEncodedPartialImagesInCachesNotInRequestRange:Z

    .line 146
    .line 147
    iget-boolean v0, p1, Lmd1;->j:Z

    .line 148
    .line 149
    iput-boolean v0, p0, Lld1;->mLocalThumbnailPreviewsEnabled:Z

    .line 150
    .line 151
    iget-boolean v0, p1, Lmd1;->k:Z

    .line 152
    .line 153
    iput-boolean v0, p0, Lld1;->mLoadThumbnailOnly:Z

    .line 154
    .line 155
    iget-object v0, p1, Lmd1;->f:Lgc1;

    .line 156
    .line 157
    iput-object v0, p0, Lld1;->mImageDecodeOptions:Lgc1;

    .line 158
    .line 159
    iget-object v0, p1, Lmd1;->d:Lce2;

    .line 160
    .line 161
    iput-object v0, p0, Lld1;->mResizeOptions:Lce2;

    .line 162
    .line 163
    iget-object v0, p1, Lmd1;->e:Leg2;

    .line 164
    .line 165
    if-nez v0, :cond_9

    .line 166
    .line 167
    sget-object v0, Leg2;->b:Leg2;

    .line 168
    .line 169
    :cond_9
    iput-object v0, p0, Lld1;->mRotationOptions:Leg2;

    .line 170
    .line 171
    iget-object v0, p1, Lmd1;->p:Lgm;

    .line 172
    .line 173
    iput-object v0, p0, Lld1;->mBytesRange:Lgm;

    .line 174
    .line 175
    iget-object v0, p1, Lmd1;->l:Lr52;

    .line 176
    .line 177
    iput-object v0, p0, Lld1;->mRequestPriority:Lr52;

    .line 178
    .line 179
    iget-object v0, p1, Lmd1;->b:Lkd1;

    .line 180
    .line 181
    iput-object v0, p0, Lld1;->mLowestPermittedRequestLevel:Lkd1;

    .line 182
    .line 183
    iget v0, p1, Lmd1;->c:I

    .line 184
    .line 185
    and-int/lit8 v0, v0, 0x30

    .line 186
    .line 187
    const/4 v2, 0x1

    .line 188
    if-nez v0, :cond_b

    .line 189
    .line 190
    iget-object v0, p1, Lmd1;->a:Landroid/net/Uri;

    .line 191
    .line 192
    invoke-static {v0}, Li23;->d(Landroid/net/Uri;)Z

    .line 193
    .line 194
    .line 195
    move-result v0

    .line 196
    if-nez v0, :cond_a

    .line 197
    .line 198
    iget-object v0, p1, Lmd1;->a:Landroid/net/Uri;

    .line 199
    .line 200
    invoke-static {v0}, Lmd1;->c(Landroid/net/Uri;)Z

    .line 201
    .line 202
    .line 203
    move-result v0

    .line 204
    if-eqz v0, :cond_b

    .line 205
    .line 206
    :cond_a
    move v0, v2

    .line 207
    goto :goto_2

    .line 208
    :cond_b
    move v0, v1

    .line 209
    :goto_2
    iput-boolean v0, p0, Lld1;->mIsDiskCacheEnabled:Z

    .line 210
    .line 211
    iget v3, p1, Lmd1;->c:I

    .line 212
    .line 213
    if-nez v0, :cond_c

    .line 214
    .line 215
    or-int/lit8 v0, v3, 0x30

    .line 216
    .line 217
    goto :goto_3

    .line 218
    :cond_c
    move v0, v3

    .line 219
    :goto_3
    iput v0, p0, Lld1;->mCachesDisabled:I

    .line 220
    .line 221
    and-int/lit8 v3, v3, 0xf

    .line 222
    .line 223
    if-nez v3, :cond_d

    .line 224
    .line 225
    move v1, v2

    .line 226
    :cond_d
    iput-boolean v1, p0, Lld1;->mIsMemoryCacheEnabled:Z

    .line 227
    .line 228
    iget-object v0, p1, Lmd1;->n:Ljava/lang/Boolean;

    .line 229
    .line 230
    iput-object v0, p0, Lld1;->mDecodePrefetches:Ljava/lang/Boolean;

    .line 231
    .line 232
    iget-object v0, p1, Lmd1;->m:Lt32;

    .line 233
    .line 234
    iput-object v0, p0, Lld1;->mPostprocessor:Lt32;

    .line 235
    .line 236
    iget-object v0, p1, Lmd1;->o:Lsd2;

    .line 237
    .line 238
    iput-object v0, p0, Lld1;->mRequestListener:Lsd2;

    .line 239
    .line 240
    iget-object v0, p1, Lmd1;->q:Ljava/lang/Boolean;

    .line 241
    .line 242
    iput-object v0, p0, Lld1;->mResizingAllowedOverride:Ljava/lang/Boolean;

    .line 243
    .line 244
    iget-object v0, p1, Lmd1;->r:Lhh0;

    .line 245
    .line 246
    iput-object v0, p0, Lld1;->mDownsampleOverride:Lhh0;

    .line 247
    .line 248
    iget v0, p1, Lmd1;->s:I

    .line 249
    .line 250
    iput v0, p0, Lld1;->mDelayMs:I

    .line 251
    .line 252
    iget-object v0, p1, Lmd1;->t:Ljava/lang/String;

    .line 253
    .line 254
    iput-object v0, p0, Lld1;->mDiskCacheId:Ljava/lang/String;

    .line 255
    .line 256
    iget-object v0, p1, Lmd1;->u:Ljava/lang/String;

    .line 257
    .line 258
    iput-object v0, p0, Lld1;->mCustomCacheKey:Ljava/lang/String;

    .line 259
    .line 260
    iget-object p1, p1, Lmd1;->v:Ljava/lang/Boolean;

    .line 261
    .line 262
    iput-object p1, p0, Lld1;->mIsFirstFrameThumbnailEnabled:Ljava/lang/Boolean;

    .line 263
    .line 264
    return-void
.end method

.method public static fromFile(Ljava/io/File;)Lld1;
    .locals 1

    .line 1
    if-nez p0, :cond_0

    .line 2
    .line 3
    const/4 p0, 0x0

    .line 4
    return-object p0

    .line 5
    :cond_0
    sget-object v0, Li23;->a:Landroid/net/Uri;

    .line 6
    .line 7
    invoke-static {p0}, Landroid/net/Uri;->fromFile(Ljava/io/File;)Landroid/net/Uri;

    .line 8
    .line 9
    .line 10
    move-result-object p0

    .line 11
    invoke-virtual {p0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 12
    .line 13
    .line 14
    invoke-static {p0}, Lld1;->fromUri(Landroid/net/Uri;)Lld1;

    .line 15
    .line 16
    .line 17
    move-result-object p0

    .line 18
    return-object p0
.end method

.method public static fromUri(Landroid/net/Uri;)Lld1;
    .locals 0

    if-nez p0, :cond_0

    const/4 p0, 0x0

    return-object p0

    .line 20
    :cond_0
    invoke-static {p0}, Lmd1;->d(Landroid/net/Uri;)Lmd1;

    move-result-object p0

    invoke-virtual {p0}, Lmd1;->a()Lld1;

    move-result-object p0

    return-object p0
.end method

.method public static fromUri(Ljava/lang/String;)Lld1;
    .locals 1

    .line 1
    if-eqz p0, :cond_0

    .line 2
    .line 3
    invoke-virtual {p0}, Ljava/lang/String;->length()I

    .line 4
    .line 5
    .line 6
    move-result v0

    .line 7
    if-eqz v0, :cond_0

    .line 8
    .line 9
    invoke-static {p0}, Landroid/net/Uri;->parse(Ljava/lang/String;)Landroid/net/Uri;

    .line 10
    .line 11
    .line 12
    move-result-object p0

    .line 13
    invoke-static {p0}, Lld1;->fromUri(Landroid/net/Uri;)Lld1;

    .line 14
    .line 15
    .line 16
    move-result-object p0

    .line 17
    return-object p0

    .line 18
    :cond_0
    const/4 p0, 0x0

    .line 19
    return-object p0
.end method

.method public static setCacheHashcode(Z)V
    .locals 0

    .line 1
    sput-boolean p0, Lld1;->sCacheHashcode:Z

    .line 2
    .line 3
    return-void
.end method

.method public static setUseCachedHashcodeInEquals(Z)V
    .locals 0

    .line 1
    sput-boolean p0, Lld1;->sUseCachedHashcodeInEquals:Z

    .line 2
    .line 3
    return-void
.end method


# virtual methods
.method public equals(Ljava/lang/Object;)Z
    .locals 3

    .line 1
    instance-of v0, p1, Lld1;

    .line 2
    .line 3
    if-eqz v0, :cond_3

    .line 4
    .line 5
    check-cast p1, Lld1;

    .line 6
    .line 7
    sget-boolean v0, Lld1;->sUseCachedHashcodeInEquals:Z

    .line 8
    .line 9
    if-eqz v0, :cond_0

    .line 10
    .line 11
    iget v0, p0, Lld1;->mHashcode:I

    .line 12
    .line 13
    iget v1, p1, Lld1;->mHashcode:I

    .line 14
    .line 15
    if-eqz v0, :cond_0

    .line 16
    .line 17
    if-eqz v1, :cond_0

    .line 18
    .line 19
    if-ne v0, v1, :cond_3

    .line 20
    .line 21
    :cond_0
    iget-boolean v0, p0, Lld1;->mLocalThumbnailPreviewsEnabled:Z

    .line 22
    .line 23
    iget-boolean v1, p1, Lld1;->mLocalThumbnailPreviewsEnabled:Z

    .line 24
    .line 25
    if-ne v0, v1, :cond_3

    .line 26
    .line 27
    iget-boolean v0, p0, Lld1;->mIsDiskCacheEnabled:Z

    .line 28
    .line 29
    iget-boolean v1, p1, Lld1;->mIsDiskCacheEnabled:Z

    .line 30
    .line 31
    if-ne v0, v1, :cond_3

    .line 32
    .line 33
    iget-boolean v0, p0, Lld1;->mIsMemoryCacheEnabled:Z

    .line 34
    .line 35
    iget-boolean v1, p1, Lld1;->mIsMemoryCacheEnabled:Z

    .line 36
    .line 37
    if-ne v0, v1, :cond_3

    .line 38
    .line 39
    iget-object v0, p0, Lld1;->mSourceUri:Landroid/net/Uri;

    .line 40
    .line 41
    iget-object v1, p1, Lld1;->mSourceUri:Landroid/net/Uri;

    .line 42
    .line 43
    invoke-static {v0, v1}, Luu3;->a(Ljava/lang/Object;Ljava/lang/Object;)Z

    .line 44
    .line 45
    .line 46
    move-result v0

    .line 47
    if-eqz v0, :cond_3

    .line 48
    .line 49
    iget-object v0, p0, Lld1;->mCacheChoice:Ljd1;

    .line 50
    .line 51
    iget-object v1, p1, Lld1;->mCacheChoice:Ljd1;

    .line 52
    .line 53
    invoke-static {v0, v1}, Luu3;->a(Ljava/lang/Object;Ljava/lang/Object;)Z

    .line 54
    .line 55
    .line 56
    move-result v0

    .line 57
    if-eqz v0, :cond_3

    .line 58
    .line 59
    iget-object v0, p0, Lld1;->mDiskCacheId:Ljava/lang/String;

    .line 60
    .line 61
    iget-object v1, p1, Lld1;->mDiskCacheId:Ljava/lang/String;

    .line 62
    .line 63
    invoke-static {v0, v1}, Luu3;->a(Ljava/lang/Object;Ljava/lang/Object;)Z

    .line 64
    .line 65
    .line 66
    move-result v0

    .line 67
    if-eqz v0, :cond_3

    .line 68
    .line 69
    iget-object v0, p0, Lld1;->mCustomCacheKey:Ljava/lang/String;

    .line 70
    .line 71
    iget-object v1, p1, Lld1;->mCustomCacheKey:Ljava/lang/String;

    .line 72
    .line 73
    invoke-static {v0, v1}, Luu3;->a(Ljava/lang/Object;Ljava/lang/Object;)Z

    .line 74
    .line 75
    .line 76
    move-result v0

    .line 77
    if-eqz v0, :cond_3

    .line 78
    .line 79
    iget-object v0, p0, Lld1;->mSourceFile:Ljava/io/File;

    .line 80
    .line 81
    iget-object v1, p1, Lld1;->mSourceFile:Ljava/io/File;

    .line 82
    .line 83
    invoke-static {v0, v1}, Luu3;->a(Ljava/lang/Object;Ljava/lang/Object;)Z

    .line 84
    .line 85
    .line 86
    move-result v0

    .line 87
    if-eqz v0, :cond_3

    .line 88
    .line 89
    iget-object v0, p0, Lld1;->mBytesRange:Lgm;

    .line 90
    .line 91
    iget-object v1, p1, Lld1;->mBytesRange:Lgm;

    .line 92
    .line 93
    invoke-static {v0, v1}, Luu3;->a(Ljava/lang/Object;Ljava/lang/Object;)Z

    .line 94
    .line 95
    .line 96
    move-result v0

    .line 97
    if-eqz v0, :cond_3

    .line 98
    .line 99
    iget-object v0, p0, Lld1;->mImageDecodeOptions:Lgc1;

    .line 100
    .line 101
    iget-object v1, p1, Lld1;->mImageDecodeOptions:Lgc1;

    .line 102
    .line 103
    invoke-static {v0, v1}, Luu3;->a(Ljava/lang/Object;Ljava/lang/Object;)Z

    .line 104
    .line 105
    .line 106
    move-result v0

    .line 107
    if-eqz v0, :cond_3

    .line 108
    .line 109
    iget-object v0, p0, Lld1;->mResizeOptions:Lce2;

    .line 110
    .line 111
    iget-object v1, p1, Lld1;->mResizeOptions:Lce2;

    .line 112
    .line 113
    invoke-static {v0, v1}, Luu3;->a(Ljava/lang/Object;Ljava/lang/Object;)Z

    .line 114
    .line 115
    .line 116
    move-result v0

    .line 117
    if-eqz v0, :cond_3

    .line 118
    .line 119
    iget-object v0, p0, Lld1;->mRequestPriority:Lr52;

    .line 120
    .line 121
    iget-object v1, p1, Lld1;->mRequestPriority:Lr52;

    .line 122
    .line 123
    invoke-static {v0, v1}, Luu3;->a(Ljava/lang/Object;Ljava/lang/Object;)Z

    .line 124
    .line 125
    .line 126
    move-result v0

    .line 127
    if-eqz v0, :cond_3

    .line 128
    .line 129
    iget-object v0, p0, Lld1;->mLowestPermittedRequestLevel:Lkd1;

    .line 130
    .line 131
    iget-object v1, p1, Lld1;->mLowestPermittedRequestLevel:Lkd1;

    .line 132
    .line 133
    invoke-static {v0, v1}, Luu3;->a(Ljava/lang/Object;Ljava/lang/Object;)Z

    .line 134
    .line 135
    .line 136
    move-result v0

    .line 137
    if-eqz v0, :cond_3

    .line 138
    .line 139
    iget v0, p0, Lld1;->mCachesDisabled:I

    .line 140
    .line 141
    invoke-static {v0}, Ljava/lang/Integer;->valueOf(I)Ljava/lang/Integer;

    .line 142
    .line 143
    .line 144
    move-result-object v0

    .line 145
    iget v1, p1, Lld1;->mCachesDisabled:I

    .line 146
    .line 147
    invoke-static {v1}, Ljava/lang/Integer;->valueOf(I)Ljava/lang/Integer;

    .line 148
    .line 149
    .line 150
    move-result-object v1

    .line 151
    invoke-static {v0, v1}, Luu3;->a(Ljava/lang/Object;Ljava/lang/Object;)Z

    .line 152
    .line 153
    .line 154
    move-result v0

    .line 155
    if-eqz v0, :cond_3

    .line 156
    .line 157
    iget-object v0, p0, Lld1;->mDecodePrefetches:Ljava/lang/Boolean;

    .line 158
    .line 159
    iget-object v1, p1, Lld1;->mDecodePrefetches:Ljava/lang/Boolean;

    .line 160
    .line 161
    invoke-static {v0, v1}, Luu3;->a(Ljava/lang/Object;Ljava/lang/Object;)Z

    .line 162
    .line 163
    .line 164
    move-result v0

    .line 165
    if-eqz v0, :cond_3

    .line 166
    .line 167
    iget-object v0, p0, Lld1;->mResizingAllowedOverride:Ljava/lang/Boolean;

    .line 168
    .line 169
    iget-object v1, p1, Lld1;->mResizingAllowedOverride:Ljava/lang/Boolean;

    .line 170
    .line 171
    invoke-static {v0, v1}, Luu3;->a(Ljava/lang/Object;Ljava/lang/Object;)Z

    .line 172
    .line 173
    .line 174
    move-result v0

    .line 175
    if-eqz v0, :cond_3

    .line 176
    .line 177
    iget-object v0, p0, Lld1;->mDownsampleOverride:Lhh0;

    .line 178
    .line 179
    iget-object v1, p1, Lld1;->mDownsampleOverride:Lhh0;

    .line 180
    .line 181
    invoke-static {v0, v1}, Luu3;->a(Ljava/lang/Object;Ljava/lang/Object;)Z

    .line 182
    .line 183
    .line 184
    move-result v0

    .line 185
    if-eqz v0, :cond_3

    .line 186
    .line 187
    iget-object v0, p0, Lld1;->mRotationOptions:Leg2;

    .line 188
    .line 189
    iget-object v1, p1, Lld1;->mRotationOptions:Leg2;

    .line 190
    .line 191
    invoke-static {v0, v1}, Luu3;->a(Ljava/lang/Object;Ljava/lang/Object;)Z

    .line 192
    .line 193
    .line 194
    move-result v0

    .line 195
    if-eqz v0, :cond_3

    .line 196
    .line 197
    iget-boolean v0, p0, Lld1;->mLoadThumbnailOnly:Z

    .line 198
    .line 199
    iget-boolean v1, p1, Lld1;->mLoadThumbnailOnly:Z

    .line 200
    .line 201
    if-ne v0, v1, :cond_3

    .line 202
    .line 203
    iget-object v0, p0, Lld1;->mIsFirstFrameThumbnailEnabled:Ljava/lang/Boolean;

    .line 204
    .line 205
    iget-object v1, p1, Lld1;->mIsFirstFrameThumbnailEnabled:Ljava/lang/Boolean;

    .line 206
    .line 207
    if-ne v0, v1, :cond_3

    .line 208
    .line 209
    iget-object v0, p0, Lld1;->mPostprocessor:Lt32;

    .line 210
    .line 211
    const/4 v1, 0x0

    .line 212
    if-eqz v0, :cond_1

    .line 213
    .line 214
    invoke-interface {v0}, Lt32;->getPostprocessorCacheKey()Lqm;

    .line 215
    .line 216
    .line 217
    move-result-object v0

    .line 218
    goto :goto_0

    .line 219
    :cond_1
    move-object v0, v1

    .line 220
    :goto_0
    iget-object v2, p1, Lld1;->mPostprocessor:Lt32;

    .line 221
    .line 222
    if-eqz v2, :cond_2

    .line 223
    .line 224
    invoke-interface {v2}, Lt32;->getPostprocessorCacheKey()Lqm;

    .line 225
    .line 226
    .line 227
    move-result-object v1

    .line 228
    :cond_2
    invoke-static {v0, v1}, Luu3;->a(Ljava/lang/Object;Ljava/lang/Object;)Z

    .line 229
    .line 230
    .line 231
    move-result v0

    .line 232
    if-eqz v0, :cond_3

    .line 233
    .line 234
    iget p0, p0, Lld1;->mDelayMs:I

    .line 235
    .line 236
    iget p1, p1, Lld1;->mDelayMs:I

    .line 237
    .line 238
    if-ne p0, p1, :cond_3

    .line 239
    .line 240
    const/4 p0, 0x1

    .line 241
    return p0

    .line 242
    :cond_3
    const/4 p0, 0x0

    .line 243
    return p0
.end method

.method public getAutoRotateEnabled()Z
    .locals 0
    .annotation runtime Ljava/lang/Deprecated;
    .end annotation

    .line 1
    iget-object p0, p0, Lld1;->mRotationOptions:Leg2;

    .line 2
    .line 3
    invoke-virtual {p0}, Leg2;->a()Z

    .line 4
    .line 5
    .line 6
    move-result p0

    .line 7
    return p0
.end method

.method public getBytesRange()Lgm;
    .locals 0

    .line 1
    iget-object p0, p0, Lld1;->mBytesRange:Lgm;

    .line 2
    .line 3
    return-object p0
.end method

.method public getCacheChoice()Ljd1;
    .locals 0

    .line 1
    iget-object p0, p0, Lld1;->mCacheChoice:Ljd1;

    .line 2
    .line 3
    return-object p0
.end method

.method public getCachesDisabled()I
    .locals 0

    .line 1
    iget p0, p0, Lld1;->mCachesDisabled:I

    .line 2
    .line 3
    return p0
.end method

.method public getCustomCacheKey()Ljava/lang/String;
    .locals 0

    .line 1
    iget-object p0, p0, Lld1;->mCustomCacheKey:Ljava/lang/String;

    .line 2
    .line 3
    return-object p0
.end method

.method public getDelayMs()I
    .locals 0

    .line 1
    iget p0, p0, Lld1;->mDelayMs:I

    .line 2
    .line 3
    return p0
.end method

.method public getDiskCacheId()Ljava/lang/String;
    .locals 0

    .line 1
    iget-object p0, p0, Lld1;->mDiskCacheId:Ljava/lang/String;

    .line 2
    .line 3
    return-object p0
.end method

.method public getDownsampleOverride()Lhh0;
    .locals 0

    .line 1
    iget-object p0, p0, Lld1;->mDownsampleOverride:Lhh0;

    .line 2
    .line 3
    return-object p0
.end method

.method public getImageDecodeOptions()Lgc1;
    .locals 0

    .line 1
    iget-object p0, p0, Lld1;->mImageDecodeOptions:Lgc1;

    .line 2
    .line 3
    return-object p0
.end method

.method public getLoadThumbnailOnlyForAndroidSdkAboveQ()Z
    .locals 2

    .line 1
    sget v0, Landroid/os/Build$VERSION;->SDK_INT:I

    .line 2
    .line 3
    const/16 v1, 0x1d

    .line 4
    .line 5
    if-lt v0, v1, :cond_0

    .line 6
    .line 7
    iget-boolean p0, p0, Lld1;->mLoadThumbnailOnly:Z

    .line 8
    .line 9
    if-eqz p0, :cond_0

    .line 10
    .line 11
    const/4 p0, 0x1

    .line 12
    return p0

    .line 13
    :cond_0
    const/4 p0, 0x0

    .line 14
    return p0
.end method

.method public getLocalThumbnailPreviewsEnabled()Z
    .locals 0

    .line 1
    iget-boolean p0, p0, Lld1;->mLocalThumbnailPreviewsEnabled:Z

    .line 2
    .line 3
    return p0
.end method

.method public getLowestPermittedRequestLevel()Lkd1;
    .locals 0

    .line 1
    iget-object p0, p0, Lld1;->mLowestPermittedRequestLevel:Lkd1;

    .line 2
    .line 3
    return-object p0
.end method

.method public getPostprocessor()Lt32;
    .locals 0

    .line 1
    iget-object p0, p0, Lld1;->mPostprocessor:Lt32;

    .line 2
    .line 3
    return-object p0
.end method

.method public getPreferredHeight()I
    .locals 0

    .line 1
    iget-object p0, p0, Lld1;->mResizeOptions:Lce2;

    .line 2
    .line 3
    if-eqz p0, :cond_0

    .line 4
    .line 5
    iget p0, p0, Lce2;->b:I

    .line 6
    .line 7
    return p0

    .line 8
    :cond_0
    const/16 p0, 0x800

    .line 9
    .line 10
    return p0
.end method

.method public getPreferredWidth()I
    .locals 0

    .line 1
    iget-object p0, p0, Lld1;->mResizeOptions:Lce2;

    .line 2
    .line 3
    if-eqz p0, :cond_0

    .line 4
    .line 5
    iget p0, p0, Lce2;->a:I

    .line 6
    .line 7
    return p0

    .line 8
    :cond_0
    const/16 p0, 0x800

    .line 9
    .line 10
    return p0
.end method

.method public getPriority()Lr52;
    .locals 0

    .line 1
    iget-object p0, p0, Lld1;->mRequestPriority:Lr52;

    .line 2
    .line 3
    return-object p0
.end method

.method public getProgressiveRenderingEnabled()Z
    .locals 0

    .line 1
    iget-boolean p0, p0, Lld1;->mProgressiveRenderingEnabled:Z

    .line 2
    .line 3
    return p0
.end method

.method public getRequestListener()Lsd2;
    .locals 0

    .line 1
    iget-object p0, p0, Lld1;->mRequestListener:Lsd2;

    .line 2
    .line 3
    return-object p0
.end method

.method public getResizeOptions()Lce2;
    .locals 0

    .line 1
    iget-object p0, p0, Lld1;->mResizeOptions:Lce2;

    .line 2
    .line 3
    return-object p0
.end method

.method public getResizingAllowedOverride()Ljava/lang/Boolean;
    .locals 0

    .line 1
    iget-object p0, p0, Lld1;->mResizingAllowedOverride:Ljava/lang/Boolean;

    .line 2
    .line 3
    return-object p0
.end method

.method public getRotationOptions()Leg2;
    .locals 0

    .line 1
    iget-object p0, p0, Lld1;->mRotationOptions:Leg2;

    .line 2
    .line 3
    return-object p0
.end method

.method public getSkipEncodedPartialImagesInCachesNotInRequestRange()Z
    .locals 0

    .line 1
    iget-boolean p0, p0, Lld1;->mSkipEncodedPartialImagesInCachesNotInRequestRange:Z

    .line 2
    .line 3
    return p0
.end method

.method public declared-synchronized getSourceFile()Ljava/io/File;
    .locals 2

    .line 1
    monitor-enter p0

    .line 2
    :try_start_0
    iget-object v0, p0, Lld1;->mSourceFile:Ljava/io/File;

    .line 3
    .line 4
    if-nez v0, :cond_0

    .line 5
    .line 6
    iget-object v0, p0, Lld1;->mSourceUri:Landroid/net/Uri;

    .line 7
    .line 8
    invoke-virtual {v0}, Landroid/net/Uri;->getPath()Ljava/lang/String;

    .line 9
    .line 10
    .line 11
    move-result-object v0

    .line 12
    invoke-virtual {v0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 13
    .line 14
    .line 15
    new-instance v0, Ljava/io/File;

    .line 16
    .line 17
    iget-object v1, p0, Lld1;->mSourceUri:Landroid/net/Uri;

    .line 18
    .line 19
    invoke-virtual {v1}, Landroid/net/Uri;->getPath()Ljava/lang/String;

    .line 20
    .line 21
    .line 22
    move-result-object v1

    .line 23
    invoke-direct {v0, v1}, Ljava/io/File;-><init>(Ljava/lang/String;)V

    .line 24
    .line 25
    .line 26
    iput-object v0, p0, Lld1;->mSourceFile:Ljava/io/File;
    :try_end_0
    .catchall {:try_start_0 .. :try_end_0} :catchall_0

    .line 27
    .line 28
    :cond_0
    monitor-exit p0

    .line 29
    return-object v0

    .line 30
    :goto_0
    :try_start_1
    monitor-exit p0
    :try_end_1
    .catchall {:try_start_1 .. :try_end_1} :catchall_0

    .line 31
    throw v0

    .line 32
    :catchall_0
    move-exception v0

    .line 33
    goto :goto_0
.end method

.method public getSourceUri()Landroid/net/Uri;
    .locals 0

    .line 1
    iget-object p0, p0, Lld1;->mSourceUri:Landroid/net/Uri;

    .line 2
    .line 3
    return-object p0
.end method

.method public getSourceUriType()I
    .locals 0

    .line 1
    iget p0, p0, Lld1;->mSourceUriType:I

    .line 2
    .line 3
    return p0
.end method

.method public hashCode()I
    .locals 4

    .line 1
    sget-boolean v0, Lld1;->sCacheHashcode:Z

    .line 2
    .line 3
    const/4 v1, 0x0

    .line 4
    if-eqz v0, :cond_0

    .line 5
    .line 6
    iget v2, p0, Lld1;->mHashcode:I

    .line 7
    .line 8
    goto :goto_0

    .line 9
    :cond_0
    move v2, v1

    .line 10
    :goto_0
    if-nez v2, :cond_3

    .line 11
    .line 12
    iget-object v2, p0, Lld1;->mPostprocessor:Lt32;

    .line 13
    .line 14
    if-eqz v2, :cond_1

    .line 15
    .line 16
    invoke-interface {v2}, Lt32;->getPostprocessorCacheKey()Lqm;

    .line 17
    .line 18
    .line 19
    move-result-object v2

    .line 20
    goto :goto_1

    .line 21
    :cond_1
    const/4 v2, 0x0

    .line 22
    :goto_1
    iget-object v3, p0, Lld1;->mCacheChoice:Ljd1;

    .line 23
    .line 24
    invoke-static {v1, v3}, Lzj;->b(ILjava/lang/Object;)I

    .line 25
    .line 26
    .line 27
    move-result v1

    .line 28
    iget-object v3, p0, Lld1;->mSourceUri:Landroid/net/Uri;

    .line 29
    .line 30
    invoke-static {v1, v3}, Lzj;->b(ILjava/lang/Object;)I

    .line 31
    .line 32
    .line 33
    move-result v1

    .line 34
    iget-boolean v3, p0, Lld1;->mLocalThumbnailPreviewsEnabled:Z

    .line 35
    .line 36
    invoke-static {v3}, Ljava/lang/Boolean;->valueOf(Z)Ljava/lang/Boolean;

    .line 37
    .line 38
    .line 39
    move-result-object v3

    .line 40
    invoke-static {v1, v3}, Lzj;->b(ILjava/lang/Object;)I

    .line 41
    .line 42
    .line 43
    move-result v1

    .line 44
    iget-object v3, p0, Lld1;->mBytesRange:Lgm;

    .line 45
    .line 46
    invoke-static {v1, v3}, Lzj;->b(ILjava/lang/Object;)I

    .line 47
    .line 48
    .line 49
    move-result v1

    .line 50
    iget-object v3, p0, Lld1;->mRequestPriority:Lr52;

    .line 51
    .line 52
    invoke-static {v1, v3}, Lzj;->b(ILjava/lang/Object;)I

    .line 53
    .line 54
    .line 55
    move-result v1

    .line 56
    iget-object v3, p0, Lld1;->mLowestPermittedRequestLevel:Lkd1;

    .line 57
    .line 58
    invoke-static {v1, v3}, Lzj;->b(ILjava/lang/Object;)I

    .line 59
    .line 60
    .line 61
    move-result v1

    .line 62
    iget v3, p0, Lld1;->mCachesDisabled:I

    .line 63
    .line 64
    invoke-static {v3}, Ljava/lang/Integer;->valueOf(I)Ljava/lang/Integer;

    .line 65
    .line 66
    .line 67
    move-result-object v3

    .line 68
    invoke-static {v1, v3}, Lzj;->b(ILjava/lang/Object;)I

    .line 69
    .line 70
    .line 71
    move-result v1

    .line 72
    iget-boolean v3, p0, Lld1;->mIsDiskCacheEnabled:Z

    .line 73
    .line 74
    invoke-static {v3}, Ljava/lang/Boolean;->valueOf(Z)Ljava/lang/Boolean;

    .line 75
    .line 76
    .line 77
    move-result-object v3

    .line 78
    invoke-static {v1, v3}, Lzj;->b(ILjava/lang/Object;)I

    .line 79
    .line 80
    .line 81
    move-result v1

    .line 82
    iget-boolean v3, p0, Lld1;->mIsMemoryCacheEnabled:Z

    .line 83
    .line 84
    invoke-static {v3}, Ljava/lang/Boolean;->valueOf(Z)Ljava/lang/Boolean;

    .line 85
    .line 86
    .line 87
    move-result-object v3

    .line 88
    invoke-static {v1, v3}, Lzj;->b(ILjava/lang/Object;)I

    .line 89
    .line 90
    .line 91
    move-result v1

    .line 92
    iget-object v3, p0, Lld1;->mImageDecodeOptions:Lgc1;

    .line 93
    .line 94
    invoke-static {v1, v3}, Lzj;->b(ILjava/lang/Object;)I

    .line 95
    .line 96
    .line 97
    move-result v1

    .line 98
    iget-object v3, p0, Lld1;->mDecodePrefetches:Ljava/lang/Boolean;

    .line 99
    .line 100
    invoke-static {v1, v3}, Lzj;->b(ILjava/lang/Object;)I

    .line 101
    .line 102
    .line 103
    move-result v1

    .line 104
    iget-object v3, p0, Lld1;->mResizeOptions:Lce2;

    .line 105
    .line 106
    invoke-static {v1, v3}, Lzj;->b(ILjava/lang/Object;)I

    .line 107
    .line 108
    .line 109
    move-result v1

    .line 110
    iget-object v3, p0, Lld1;->mRotationOptions:Leg2;

    .line 111
    .line 112
    invoke-static {v1, v3}, Lzj;->b(ILjava/lang/Object;)I

    .line 113
    .line 114
    .line 115
    move-result v1

    .line 116
    invoke-static {v1, v2}, Lzj;->b(ILjava/lang/Object;)I

    .line 117
    .line 118
    .line 119
    move-result v1

    .line 120
    iget-object v2, p0, Lld1;->mResizingAllowedOverride:Ljava/lang/Boolean;

    .line 121
    .line 122
    invoke-static {v1, v2}, Lzj;->b(ILjava/lang/Object;)I

    .line 123
    .line 124
    .line 125
    move-result v1

    .line 126
    iget-object v2, p0, Lld1;->mDownsampleOverride:Lhh0;

    .line 127
    .line 128
    invoke-static {v1, v2}, Lzj;->b(ILjava/lang/Object;)I

    .line 129
    .line 130
    .line 131
    move-result v1

    .line 132
    iget-object v2, p0, Lld1;->mCustomCacheKey:Ljava/lang/String;

    .line 133
    .line 134
    invoke-static {v1, v2}, Lzj;->b(ILjava/lang/Object;)I

    .line 135
    .line 136
    .line 137
    move-result v1

    .line 138
    iget v2, p0, Lld1;->mDelayMs:I

    .line 139
    .line 140
    invoke-static {v2}, Ljava/lang/Integer;->valueOf(I)Ljava/lang/Integer;

    .line 141
    .line 142
    .line 143
    move-result-object v2

    .line 144
    invoke-static {v1, v2}, Lzj;->b(ILjava/lang/Object;)I

    .line 145
    .line 146
    .line 147
    move-result v1

    .line 148
    iget-boolean v2, p0, Lld1;->mLoadThumbnailOnly:Z

    .line 149
    .line 150
    invoke-static {v2}, Ljava/lang/Boolean;->valueOf(Z)Ljava/lang/Boolean;

    .line 151
    .line 152
    .line 153
    move-result-object v2

    .line 154
    invoke-static {v1, v2}, Lzj;->b(ILjava/lang/Object;)I

    .line 155
    .line 156
    .line 157
    move-result v1

    .line 158
    iget-object v2, p0, Lld1;->mIsFirstFrameThumbnailEnabled:Ljava/lang/Boolean;

    .line 159
    .line 160
    invoke-static {v1, v2}, Lzj;->b(ILjava/lang/Object;)I

    .line 161
    .line 162
    .line 163
    move-result v1

    .line 164
    if-eqz v0, :cond_2

    .line 165
    .line 166
    iput v1, p0, Lld1;->mHashcode:I

    .line 167
    .line 168
    :cond_2
    return v1

    .line 169
    :cond_3
    return v2
.end method

.method public isCacheEnabled(I)Z
    .locals 0

    .line 1
    invoke-virtual {p0}, Lld1;->getCachesDisabled()I

    .line 2
    .line 3
    .line 4
    move-result p0

    .line 5
    and-int/2addr p0, p1

    .line 6
    if-nez p0, :cond_0

    .line 7
    .line 8
    const/4 p0, 0x1

    .line 9
    return p0

    .line 10
    :cond_0
    const/4 p0, 0x0

    .line 11
    return p0
.end method

.method public isDiskCacheEnabled()Z
    .locals 0

    .line 1
    iget-boolean p0, p0, Lld1;->mIsDiskCacheEnabled:Z

    .line 2
    .line 3
    return p0
.end method

.method public isFirstFrameThumbnailEnabled()Ljava/lang/Boolean;
    .locals 0

    .line 1
    iget-object p0, p0, Lld1;->mIsFirstFrameThumbnailEnabled:Ljava/lang/Boolean;

    .line 2
    .line 3
    return-object p0
.end method

.method public isMemoryCacheEnabled()Z
    .locals 0

    .line 1
    iget-boolean p0, p0, Lld1;->mIsMemoryCacheEnabled:Z

    .line 2
    .line 3
    return p0
.end method

.method public newImageRequestFromImageRequestBuilder(Lmd1;)Lld1;
    .locals 0

    .line 1
    invoke-virtual {p1}, Lmd1;->a()Lld1;

    .line 2
    .line 3
    .line 4
    move-result-object p0

    .line 5
    return-object p0
.end method

.method public shouldDecodePrefetches()Ljava/lang/Boolean;
    .locals 0

    .line 1
    iget-object p0, p0, Lld1;->mDecodePrefetches:Ljava/lang/Boolean;

    .line 2
    .line 3
    return-object p0
.end method

.method public toString()Ljava/lang/String;
    .locals 3

    .line 1
    invoke-static {p0}, Luu3;->c(Ljava/lang/Object;)Lag3;

    .line 2
    .line 3
    .line 4
    move-result-object v0

    .line 5
    const-string v1, "uri"

    .line 6
    .line 7
    iget-object v2, p0, Lld1;->mSourceUri:Landroid/net/Uri;

    .line 8
    .line 9
    invoke-virtual {v0, v2, v1}, Lag3;->E(Ljava/lang/Object;Ljava/lang/String;)V

    .line 10
    .line 11
    .line 12
    const-string v1, "cacheChoice"

    .line 13
    .line 14
    iget-object v2, p0, Lld1;->mCacheChoice:Ljd1;

    .line 15
    .line 16
    invoke-virtual {v0, v2, v1}, Lag3;->E(Ljava/lang/Object;Ljava/lang/String;)V

    .line 17
    .line 18
    .line 19
    const-string v1, "decodeOptions"

    .line 20
    .line 21
    iget-object v2, p0, Lld1;->mImageDecodeOptions:Lgc1;

    .line 22
    .line 23
    invoke-virtual {v0, v2, v1}, Lag3;->E(Ljava/lang/Object;Ljava/lang/String;)V

    .line 24
    .line 25
    .line 26
    const-string v1, "postprocessor"

    .line 27
    .line 28
    iget-object v2, p0, Lld1;->mPostprocessor:Lt32;

    .line 29
    .line 30
    invoke-virtual {v0, v2, v1}, Lag3;->E(Ljava/lang/Object;Ljava/lang/String;)V

    .line 31
    .line 32
    .line 33
    const-string v1, "priority"

    .line 34
    .line 35
    iget-object v2, p0, Lld1;->mRequestPriority:Lr52;

    .line 36
    .line 37
    invoke-virtual {v0, v2, v1}, Lag3;->E(Ljava/lang/Object;Ljava/lang/String;)V

    .line 38
    .line 39
    .line 40
    const-string v1, "resizeOptions"

    .line 41
    .line 42
    iget-object v2, p0, Lld1;->mResizeOptions:Lce2;

    .line 43
    .line 44
    invoke-virtual {v0, v2, v1}, Lag3;->E(Ljava/lang/Object;Ljava/lang/String;)V

    .line 45
    .line 46
    .line 47
    const-string v1, "rotationOptions"

    .line 48
    .line 49
    iget-object v2, p0, Lld1;->mRotationOptions:Leg2;

    .line 50
    .line 51
    invoke-virtual {v0, v2, v1}, Lag3;->E(Ljava/lang/Object;Ljava/lang/String;)V

    .line 52
    .line 53
    .line 54
    const-string v1, "bytesRange"

    .line 55
    .line 56
    iget-object v2, p0, Lld1;->mBytesRange:Lgm;

    .line 57
    .line 58
    invoke-virtual {v0, v2, v1}, Lag3;->E(Ljava/lang/Object;Ljava/lang/String;)V

    .line 59
    .line 60
    .line 61
    const-string v1, "resizingAllowedOverride"

    .line 62
    .line 63
    iget-object v2, p0, Lld1;->mResizingAllowedOverride:Ljava/lang/Boolean;

    .line 64
    .line 65
    invoke-virtual {v0, v2, v1}, Lag3;->E(Ljava/lang/Object;Ljava/lang/String;)V

    .line 66
    .line 67
    .line 68
    const-string v1, "downsampleOverride"

    .line 69
    .line 70
    iget-object v2, p0, Lld1;->mDownsampleOverride:Lhh0;

    .line 71
    .line 72
    invoke-virtual {v0, v2, v1}, Lag3;->E(Ljava/lang/Object;Ljava/lang/String;)V

    .line 73
    .line 74
    .line 75
    const-string v1, "progressiveRenderingEnabled"

    .line 76
    .line 77
    iget-boolean v2, p0, Lld1;->mProgressiveRenderingEnabled:Z

    .line 78
    .line 79
    invoke-virtual {v0, v1, v2}, Lag3;->D(Ljava/lang/String;Z)V

    .line 80
    .line 81
    .line 82
    const-string v1, "localThumbnailPreviewsEnabled"

    .line 83
    .line 84
    iget-boolean v2, p0, Lld1;->mLocalThumbnailPreviewsEnabled:Z

    .line 85
    .line 86
    invoke-virtual {v0, v1, v2}, Lag3;->D(Ljava/lang/String;Z)V

    .line 87
    .line 88
    .line 89
    const-string v1, "loadThumbnailOnly"

    .line 90
    .line 91
    iget-boolean v2, p0, Lld1;->mLoadThumbnailOnly:Z

    .line 92
    .line 93
    invoke-virtual {v0, v1, v2}, Lag3;->D(Ljava/lang/String;Z)V

    .line 94
    .line 95
    .line 96
    const-string v1, "lowestPermittedRequestLevel"

    .line 97
    .line 98
    iget-object v2, p0, Lld1;->mLowestPermittedRequestLevel:Lkd1;

    .line 99
    .line 100
    invoke-virtual {v0, v2, v1}, Lag3;->E(Ljava/lang/Object;Ljava/lang/String;)V

    .line 101
    .line 102
    .line 103
    const-string v1, "cachesDisabled"

    .line 104
    .line 105
    iget v2, p0, Lld1;->mCachesDisabled:I

    .line 106
    .line 107
    invoke-virtual {v0, v2, v1}, Lag3;->C(ILjava/lang/String;)V

    .line 108
    .line 109
    .line 110
    const-string v1, "isDiskCacheEnabled"

    .line 111
    .line 112
    iget-boolean v2, p0, Lld1;->mIsDiskCacheEnabled:Z

    .line 113
    .line 114
    invoke-virtual {v0, v1, v2}, Lag3;->D(Ljava/lang/String;Z)V

    .line 115
    .line 116
    .line 117
    const-string v1, "isMemoryCacheEnabled"

    .line 118
    .line 119
    iget-boolean v2, p0, Lld1;->mIsMemoryCacheEnabled:Z

    .line 120
    .line 121
    invoke-virtual {v0, v1, v2}, Lag3;->D(Ljava/lang/String;Z)V

    .line 122
    .line 123
    .line 124
    const-string v1, "decodePrefetches"

    .line 125
    .line 126
    iget-object v2, p0, Lld1;->mDecodePrefetches:Ljava/lang/Boolean;

    .line 127
    .line 128
    invoke-virtual {v0, v2, v1}, Lag3;->E(Ljava/lang/Object;Ljava/lang/String;)V

    .line 129
    .line 130
    .line 131
    const-string v1, "customCacheKey"

    .line 132
    .line 133
    iget-object v2, p0, Lld1;->mCustomCacheKey:Ljava/lang/String;

    .line 134
    .line 135
    invoke-virtual {v0, v2, v1}, Lag3;->E(Ljava/lang/Object;Ljava/lang/String;)V

    .line 136
    .line 137
    .line 138
    const-string v1, "delayMs"

    .line 139
    .line 140
    iget v2, p0, Lld1;->mDelayMs:I

    .line 141
    .line 142
    invoke-virtual {v0, v2, v1}, Lag3;->C(ILjava/lang/String;)V

    .line 143
    .line 144
    .line 145
    const-string v1, "isFirstFrameThumbnailEnabled"

    .line 146
    .line 147
    iget-object p0, p0, Lld1;->mIsFirstFrameThumbnailEnabled:Ljava/lang/Boolean;

    .line 148
    .line 149
    invoke-virtual {v0, p0, v1}, Lag3;->E(Ljava/lang/Object;Ljava/lang/String;)V

    .line 150
    .line 151
    .line 152
    invoke-virtual {v0}, Lag3;->toString()Ljava/lang/String;

    .line 153
    .line 154
    .line 155
    move-result-object p0

    .line 156
    return-object p0
.end method
