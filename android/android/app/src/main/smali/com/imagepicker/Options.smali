.class public Lcom/imagepicker/Options;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"


# instance fields
.field androidCameraPackage:Ljava/lang/String;

.field conversionQuality:I

.field convertToJpeg:Ljava/lang/Boolean;

.field durationLimit:I

.field includeBase64:Ljava/lang/Boolean;

.field includeExtra:Ljava/lang/Boolean;

.field maxHeight:I

.field maxWidth:I

.field mediaType:Ljava/lang/String;

.field quality:I

.field restrictMimeTypes:[Ljava/lang/String;

.field saveToPhotos:Ljava/lang/Boolean;

.field selectionLimit:I

.field useFrontCamera:Ljava/lang/Boolean;

.field videoQuality:I


# direct methods
.method public constructor <init>(Lcom/facebook/react/bridge/ReadableMap;)V
    .locals 6

    .line 1
    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    .line 2
    .line 3
    .line 4
    const/4 v0, 0x1

    .line 5
    iput v0, p0, Lcom/imagepicker/Options;->videoQuality:I

    .line 6
    .line 7
    const/16 v0, 0x5c

    .line 8
    .line 9
    iput v0, p0, Lcom/imagepicker/Options;->conversionQuality:I

    .line 10
    .line 11
    sget-object v0, Ljava/lang/Boolean;->TRUE:Ljava/lang/Boolean;

    .line 12
    .line 13
    iput-object v0, p0, Lcom/imagepicker/Options;->convertToJpeg:Ljava/lang/Boolean;

    .line 14
    .line 15
    sget-object v1, Ljava/lang/Boolean;->FALSE:Ljava/lang/Boolean;

    .line 16
    .line 17
    iput-object v1, p0, Lcom/imagepicker/Options;->useFrontCamera:Ljava/lang/Boolean;

    .line 18
    .line 19
    const-string v2, "mediaType"

    .line 20
    .line 21
    invoke-interface {p1, v2}, Lcom/facebook/react/bridge/ReadableMap;->getString(Ljava/lang/String;)Ljava/lang/String;

    .line 22
    .line 23
    .line 24
    move-result-object v2

    .line 25
    iput-object v2, p0, Lcom/imagepicker/Options;->mediaType:Ljava/lang/String;

    .line 26
    .line 27
    const-string v2, "restrictMimeTypes"

    .line 28
    .line 29
    invoke-interface {p1, v2}, Lcom/facebook/react/bridge/ReadableMap;->getArray(Ljava/lang/String;)Lcom/facebook/react/bridge/ReadableArray;

    .line 30
    .line 31
    .line 32
    move-result-object v2

    .line 33
    invoke-interface {v2}, Lcom/facebook/react/bridge/ReadableArray;->toArrayList()Ljava/util/ArrayList;

    .line 34
    .line 35
    .line 36
    move-result-object v2

    .line 37
    invoke-interface {v2}, Ljava/util/Collection;->stream()Ljava/util/stream/Stream;

    .line 38
    .line 39
    .line 40
    move-result-object v2

    .line 41
    new-instance v3, Lf02;

    .line 42
    .line 43
    invoke-direct {v3}, Ljava/lang/Object;-><init>()V

    .line 44
    .line 45
    .line 46
    invoke-interface {v2, v3}, Ljava/util/stream/Stream;->map(Ljava/util/function/Function;)Ljava/util/stream/Stream;

    .line 47
    .line 48
    .line 49
    move-result-object v2

    .line 50
    new-instance v3, Lg02;

    .line 51
    .line 52
    invoke-direct {v3}, Ljava/lang/Object;-><init>()V

    .line 53
    .line 54
    .line 55
    invoke-interface {v2, v3}, Ljava/util/stream/Stream;->toArray(Ljava/util/function/IntFunction;)[Ljava/lang/Object;

    .line 56
    .line 57
    .line 58
    move-result-object v2

    .line 59
    check-cast v2, [Ljava/lang/String;

    .line 60
    .line 61
    iput-object v2, p0, Lcom/imagepicker/Options;->restrictMimeTypes:[Ljava/lang/String;

    .line 62
    .line 63
    const-string v2, "selectionLimit"

    .line 64
    .line 65
    invoke-interface {p1, v2}, Lcom/facebook/react/bridge/ReadableMap;->getInt(Ljava/lang/String;)I

    .line 66
    .line 67
    .line 68
    move-result v2

    .line 69
    iput v2, p0, Lcom/imagepicker/Options;->selectionLimit:I

    .line 70
    .line 71
    const-string v2, "includeBase64"

    .line 72
    .line 73
    invoke-interface {p1, v2}, Lcom/facebook/react/bridge/ReadableMap;->getBoolean(Ljava/lang/String;)Z

    .line 74
    .line 75
    .line 76
    move-result v2

    .line 77
    invoke-static {v2}, Ljava/lang/Boolean;->valueOf(Z)Ljava/lang/Boolean;

    .line 78
    .line 79
    .line 80
    move-result-object v2

    .line 81
    iput-object v2, p0, Lcom/imagepicker/Options;->includeBase64:Ljava/lang/Boolean;

    .line 82
    .line 83
    const-string v2, "includeExtra"

    .line 84
    .line 85
    invoke-interface {p1, v2}, Lcom/facebook/react/bridge/ReadableMap;->getBoolean(Ljava/lang/String;)Z

    .line 86
    .line 87
    .line 88
    move-result v2

    .line 89
    invoke-static {v2}, Ljava/lang/Boolean;->valueOf(Z)Ljava/lang/Boolean;

    .line 90
    .line 91
    .line 92
    move-result-object v2

    .line 93
    iput-object v2, p0, Lcom/imagepicker/Options;->includeExtra:Ljava/lang/Boolean;

    .line 94
    .line 95
    const-string v2, "videoQuality"

    .line 96
    .line 97
    invoke-interface {p1, v2}, Lcom/facebook/react/bridge/ReadableMap;->getString(Ljava/lang/String;)Ljava/lang/String;

    .line 98
    .line 99
    .line 100
    move-result-object v2

    .line 101
    invoke-static {v2}, Landroid/text/TextUtils;->isEmpty(Ljava/lang/CharSequence;)Z

    .line 102
    .line 103
    .line 104
    move-result v3

    .line 105
    if-nez v3, :cond_0

    .line 106
    .line 107
    invoke-virtual {v2}, Ljava/lang/String;->toLowerCase()Ljava/lang/String;

    .line 108
    .line 109
    .line 110
    move-result-object v2

    .line 111
    const-string v3, "high"

    .line 112
    .line 113
    invoke-virtual {v2, v3}, Ljava/lang/String;->equals(Ljava/lang/Object;)Z

    .line 114
    .line 115
    .line 116
    move-result v2

    .line 117
    if-nez v2, :cond_0

    .line 118
    .line 119
    const/4 v2, 0x0

    .line 120
    iput v2, p0, Lcom/imagepicker/Options;->videoQuality:I

    .line 121
    .line 122
    :cond_0
    const-string v2, "conversionQuality"

    .line 123
    .line 124
    invoke-interface {p1, v2}, Lcom/facebook/react/bridge/ReadableMap;->hasKey(Ljava/lang/String;)Z

    .line 125
    .line 126
    .line 127
    move-result v3

    .line 128
    const-wide/high16 v4, 0x4059000000000000L    # 100.0

    .line 129
    .line 130
    if-eqz v3, :cond_1

    .line 131
    .line 132
    invoke-interface {p1, v2}, Lcom/facebook/react/bridge/ReadableMap;->getDouble(Ljava/lang/String;)D

    .line 133
    .line 134
    .line 135
    move-result-wide v2

    .line 136
    mul-double/2addr v2, v4

    .line 137
    double-to-int v2, v2

    .line 138
    iput v2, p0, Lcom/imagepicker/Options;->conversionQuality:I

    .line 139
    .line 140
    :cond_1
    const-string v2, "assetRepresentationMode"

    .line 141
    .line 142
    invoke-interface {p1, v2}, Lcom/facebook/react/bridge/ReadableMap;->getString(Ljava/lang/String;)Ljava/lang/String;

    .line 143
    .line 144
    .line 145
    move-result-object v2

    .line 146
    invoke-static {v2}, Landroid/text/TextUtils;->isEmpty(Ljava/lang/CharSequence;)Z

    .line 147
    .line 148
    .line 149
    move-result v3

    .line 150
    if-nez v3, :cond_2

    .line 151
    .line 152
    invoke-virtual {v2}, Ljava/lang/String;->toLowerCase()Ljava/lang/String;

    .line 153
    .line 154
    .line 155
    move-result-object v2

    .line 156
    const-string v3, "current"

    .line 157
    .line 158
    invoke-virtual {v2, v3}, Ljava/lang/String;->equals(Ljava/lang/Object;)Z

    .line 159
    .line 160
    .line 161
    move-result v2

    .line 162
    if-eqz v2, :cond_2

    .line 163
    .line 164
    iput-object v1, p0, Lcom/imagepicker/Options;->convertToJpeg:Ljava/lang/Boolean;

    .line 165
    .line 166
    :cond_2
    const-string v1, "cameraType"

    .line 167
    .line 168
    invoke-interface {p1, v1}, Lcom/facebook/react/bridge/ReadableMap;->getString(Ljava/lang/String;)Ljava/lang/String;

    .line 169
    .line 170
    .line 171
    move-result-object v1

    .line 172
    const-string v2, "front"

    .line 173
    .line 174
    invoke-virtual {v1, v2}, Ljava/lang/String;->equals(Ljava/lang/Object;)Z

    .line 175
    .line 176
    .line 177
    move-result v1

    .line 178
    if-eqz v1, :cond_3

    .line 179
    .line 180
    iput-object v0, p0, Lcom/imagepicker/Options;->useFrontCamera:Ljava/lang/Boolean;

    .line 181
    .line 182
    :cond_3
    const-string v0, "androidCameraPackage"

    .line 183
    .line 184
    invoke-interface {p1, v0}, Lcom/facebook/react/bridge/ReadableMap;->hasKey(Ljava/lang/String;)Z

    .line 185
    .line 186
    .line 187
    move-result v1

    .line 188
    if-eqz v1, :cond_4

    .line 189
    .line 190
    invoke-interface {p1, v0}, Lcom/facebook/react/bridge/ReadableMap;->getString(Ljava/lang/String;)Ljava/lang/String;

    .line 191
    .line 192
    .line 193
    move-result-object v0

    .line 194
    iput-object v0, p0, Lcom/imagepicker/Options;->androidCameraPackage:Ljava/lang/String;

    .line 195
    .line 196
    :cond_4
    const-string v0, "quality"

    .line 197
    .line 198
    invoke-interface {p1, v0}, Lcom/facebook/react/bridge/ReadableMap;->getDouble(Ljava/lang/String;)D

    .line 199
    .line 200
    .line 201
    move-result-wide v0

    .line 202
    mul-double/2addr v0, v4

    .line 203
    double-to-int v0, v0

    .line 204
    iput v0, p0, Lcom/imagepicker/Options;->quality:I

    .line 205
    .line 206
    const-string v0, "maxHeight"

    .line 207
    .line 208
    invoke-interface {p1, v0}, Lcom/facebook/react/bridge/ReadableMap;->getInt(Ljava/lang/String;)I

    .line 209
    .line 210
    .line 211
    move-result v0

    .line 212
    iput v0, p0, Lcom/imagepicker/Options;->maxHeight:I

    .line 213
    .line 214
    const-string v0, "maxWidth"

    .line 215
    .line 216
    invoke-interface {p1, v0}, Lcom/facebook/react/bridge/ReadableMap;->getInt(Ljava/lang/String;)I

    .line 217
    .line 218
    .line 219
    move-result v0

    .line 220
    iput v0, p0, Lcom/imagepicker/Options;->maxWidth:I

    .line 221
    .line 222
    const-string v0, "saveToPhotos"

    .line 223
    .line 224
    invoke-interface {p1, v0}, Lcom/facebook/react/bridge/ReadableMap;->getBoolean(Ljava/lang/String;)Z

    .line 225
    .line 226
    .line 227
    move-result v0

    .line 228
    invoke-static {v0}, Ljava/lang/Boolean;->valueOf(Z)Ljava/lang/Boolean;

    .line 229
    .line 230
    .line 231
    move-result-object v0

    .line 232
    iput-object v0, p0, Lcom/imagepicker/Options;->saveToPhotos:Ljava/lang/Boolean;

    .line 233
    .line 234
    const-string v0, "durationLimit"

    .line 235
    .line 236
    invoke-interface {p1, v0}, Lcom/facebook/react/bridge/ReadableMap;->getInt(Ljava/lang/String;)I

    .line 237
    .line 238
    .line 239
    move-result p1

    .line 240
    iput p1, p0, Lcom/imagepicker/Options;->durationLimit:I

    .line 241
    .line 242
    return-void
.end method

.method public static synthetic a(I)[Ljava/lang/String;
    .locals 0

    .line 1
    invoke-static {p0}, Lcom/imagepicker/Options;->lambda$new$0(I)[Ljava/lang/String;

    .line 2
    .line 3
    .line 4
    move-result-object p0

    .line 5
    return-object p0
.end method

.method private static synthetic lambda$new$0(I)[Ljava/lang/String;
    .locals 0

    .line 1
    new-array p0, p0, [Ljava/lang/String;

    .line 2
    .line 3
    return-object p0
.end method
