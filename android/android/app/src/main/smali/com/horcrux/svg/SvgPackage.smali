.class public Lcom/horcrux/svg/SvgPackage;
.super Lcom/facebook/react/BaseReactPackage;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"

# interfaces
.implements Lcom/facebook/react/ViewManagerOnDemandReactPackage;


# instance fields
.field private mViewManagers:Ljava/util/Map;
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "Ljava/util/Map<",
            "Ljava/lang/String;",
            "Lcom/facebook/react/bridge/ModuleSpec;",
            ">;"
        }
    .end annotation
.end field


# direct methods
.method public constructor <init>()V
    .locals 0

    .line 1
    invoke-direct {p0}, Lcom/facebook/react/BaseReactPackage;-><init>()V

    .line 2
    .line 3
    .line 4
    return-void
.end method

.method private getViewManagersMap(Lcom/facebook/react/bridge/ReactApplicationContext;)Ljava/util/Map;
    .locals 2
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "(",
            "Lcom/facebook/react/bridge/ReactApplicationContext;",
            ")",
            "Ljava/util/Map<",
            "Ljava/lang/String;",
            "Lcom/facebook/react/bridge/ModuleSpec;",
            ">;"
        }
    .end annotation

    .line 1
    iget-object p1, p0, Lcom/horcrux/svg/SvgPackage;->mViewManagers:Ljava/util/Map;

    .line 2
    .line 3
    if-nez p1, :cond_0

    .line 4
    .line 5
    invoke-static {}, Lcom/facebook/react/common/MapBuilder;->newHashMap()Ljava/util/HashMap;

    .line 6
    .line 7
    .line 8
    move-result-object p1

    .line 9
    new-instance v0, Lcom/horcrux/svg/SvgPackage$1;

    .line 10
    .line 11
    invoke-direct {v0, p0}, Lcom/horcrux/svg/SvgPackage$1;-><init>(Lcom/horcrux/svg/SvgPackage;)V

    .line 12
    .line 13
    .line 14
    invoke-static {v0}, Lcom/facebook/react/bridge/ModuleSpec;->viewManagerSpec(Ljavax/inject/Provider;)Lcom/facebook/react/bridge/ModuleSpec;

    .line 15
    .line 16
    .line 17
    move-result-object v0

    .line 18
    const-string v1, "RNSVGGroup"

    .line 19
    .line 20
    invoke-interface {p1, v1, v0}, Ljava/util/Map;->put(Ljava/lang/Object;Ljava/lang/Object;)Ljava/lang/Object;

    .line 21
    .line 22
    .line 23
    new-instance v0, Lcom/horcrux/svg/SvgPackage$2;

    .line 24
    .line 25
    invoke-direct {v0, p0}, Lcom/horcrux/svg/SvgPackage$2;-><init>(Lcom/horcrux/svg/SvgPackage;)V

    .line 26
    .line 27
    .line 28
    invoke-static {v0}, Lcom/facebook/react/bridge/ModuleSpec;->viewManagerSpec(Ljavax/inject/Provider;)Lcom/facebook/react/bridge/ModuleSpec;

    .line 29
    .line 30
    .line 31
    move-result-object v0

    .line 32
    const-string v1, "RNSVGPath"

    .line 33
    .line 34
    invoke-interface {p1, v1, v0}, Ljava/util/Map;->put(Ljava/lang/Object;Ljava/lang/Object;)Ljava/lang/Object;

    .line 35
    .line 36
    .line 37
    new-instance v0, Lcom/horcrux/svg/SvgPackage$3;

    .line 38
    .line 39
    invoke-direct {v0, p0}, Lcom/horcrux/svg/SvgPackage$3;-><init>(Lcom/horcrux/svg/SvgPackage;)V

    .line 40
    .line 41
    .line 42
    invoke-static {v0}, Lcom/facebook/react/bridge/ModuleSpec;->viewManagerSpec(Ljavax/inject/Provider;)Lcom/facebook/react/bridge/ModuleSpec;

    .line 43
    .line 44
    .line 45
    move-result-object v0

    .line 46
    const-string v1, "RNSVGCircle"

    .line 47
    .line 48
    invoke-interface {p1, v1, v0}, Ljava/util/Map;->put(Ljava/lang/Object;Ljava/lang/Object;)Ljava/lang/Object;

    .line 49
    .line 50
    .line 51
    new-instance v0, Lcom/horcrux/svg/SvgPackage$4;

    .line 52
    .line 53
    invoke-direct {v0, p0}, Lcom/horcrux/svg/SvgPackage$4;-><init>(Lcom/horcrux/svg/SvgPackage;)V

    .line 54
    .line 55
    .line 56
    invoke-static {v0}, Lcom/facebook/react/bridge/ModuleSpec;->viewManagerSpec(Ljavax/inject/Provider;)Lcom/facebook/react/bridge/ModuleSpec;

    .line 57
    .line 58
    .line 59
    move-result-object v0

    .line 60
    const-string v1, "RNSVGEllipse"

    .line 61
    .line 62
    invoke-interface {p1, v1, v0}, Ljava/util/Map;->put(Ljava/lang/Object;Ljava/lang/Object;)Ljava/lang/Object;

    .line 63
    .line 64
    .line 65
    new-instance v0, Lcom/horcrux/svg/SvgPackage$5;

    .line 66
    .line 67
    invoke-direct {v0, p0}, Lcom/horcrux/svg/SvgPackage$5;-><init>(Lcom/horcrux/svg/SvgPackage;)V

    .line 68
    .line 69
    .line 70
    invoke-static {v0}, Lcom/facebook/react/bridge/ModuleSpec;->viewManagerSpec(Ljavax/inject/Provider;)Lcom/facebook/react/bridge/ModuleSpec;

    .line 71
    .line 72
    .line 73
    move-result-object v0

    .line 74
    const-string v1, "RNSVGLine"

    .line 75
    .line 76
    invoke-interface {p1, v1, v0}, Ljava/util/Map;->put(Ljava/lang/Object;Ljava/lang/Object;)Ljava/lang/Object;

    .line 77
    .line 78
    .line 79
    new-instance v0, Lcom/horcrux/svg/SvgPackage$6;

    .line 80
    .line 81
    invoke-direct {v0, p0}, Lcom/horcrux/svg/SvgPackage$6;-><init>(Lcom/horcrux/svg/SvgPackage;)V

    .line 82
    .line 83
    .line 84
    invoke-static {v0}, Lcom/facebook/react/bridge/ModuleSpec;->viewManagerSpec(Ljavax/inject/Provider;)Lcom/facebook/react/bridge/ModuleSpec;

    .line 85
    .line 86
    .line 87
    move-result-object v0

    .line 88
    const-string v1, "RNSVGRect"

    .line 89
    .line 90
    invoke-interface {p1, v1, v0}, Ljava/util/Map;->put(Ljava/lang/Object;Ljava/lang/Object;)Ljava/lang/Object;

    .line 91
    .line 92
    .line 93
    new-instance v0, Lcom/horcrux/svg/SvgPackage$7;

    .line 94
    .line 95
    invoke-direct {v0, p0}, Lcom/horcrux/svg/SvgPackage$7;-><init>(Lcom/horcrux/svg/SvgPackage;)V

    .line 96
    .line 97
    .line 98
    invoke-static {v0}, Lcom/facebook/react/bridge/ModuleSpec;->viewManagerSpec(Ljavax/inject/Provider;)Lcom/facebook/react/bridge/ModuleSpec;

    .line 99
    .line 100
    .line 101
    move-result-object v0

    .line 102
    const-string v1, "RNSVGText"

    .line 103
    .line 104
    invoke-interface {p1, v1, v0}, Ljava/util/Map;->put(Ljava/lang/Object;Ljava/lang/Object;)Ljava/lang/Object;

    .line 105
    .line 106
    .line 107
    new-instance v0, Lcom/horcrux/svg/SvgPackage$8;

    .line 108
    .line 109
    invoke-direct {v0, p0}, Lcom/horcrux/svg/SvgPackage$8;-><init>(Lcom/horcrux/svg/SvgPackage;)V

    .line 110
    .line 111
    .line 112
    invoke-static {v0}, Lcom/facebook/react/bridge/ModuleSpec;->viewManagerSpec(Ljavax/inject/Provider;)Lcom/facebook/react/bridge/ModuleSpec;

    .line 113
    .line 114
    .line 115
    move-result-object v0

    .line 116
    const-string v1, "RNSVGTSpan"

    .line 117
    .line 118
    invoke-interface {p1, v1, v0}, Ljava/util/Map;->put(Ljava/lang/Object;Ljava/lang/Object;)Ljava/lang/Object;

    .line 119
    .line 120
    .line 121
    new-instance v0, Lcom/horcrux/svg/SvgPackage$9;

    .line 122
    .line 123
    invoke-direct {v0, p0}, Lcom/horcrux/svg/SvgPackage$9;-><init>(Lcom/horcrux/svg/SvgPackage;)V

    .line 124
    .line 125
    .line 126
    invoke-static {v0}, Lcom/facebook/react/bridge/ModuleSpec;->viewManagerSpec(Ljavax/inject/Provider;)Lcom/facebook/react/bridge/ModuleSpec;

    .line 127
    .line 128
    .line 129
    move-result-object v0

    .line 130
    const-string v1, "RNSVGTextPath"

    .line 131
    .line 132
    invoke-interface {p1, v1, v0}, Ljava/util/Map;->put(Ljava/lang/Object;Ljava/lang/Object;)Ljava/lang/Object;

    .line 133
    .line 134
    .line 135
    new-instance v0, Lcom/horcrux/svg/SvgPackage$10;

    .line 136
    .line 137
    invoke-direct {v0, p0}, Lcom/horcrux/svg/SvgPackage$10;-><init>(Lcom/horcrux/svg/SvgPackage;)V

    .line 138
    .line 139
    .line 140
    invoke-static {v0}, Lcom/facebook/react/bridge/ModuleSpec;->viewManagerSpec(Ljavax/inject/Provider;)Lcom/facebook/react/bridge/ModuleSpec;

    .line 141
    .line 142
    .line 143
    move-result-object v0

    .line 144
    const-string v1, "RNSVGImage"

    .line 145
    .line 146
    invoke-interface {p1, v1, v0}, Ljava/util/Map;->put(Ljava/lang/Object;Ljava/lang/Object;)Ljava/lang/Object;

    .line 147
    .line 148
    .line 149
    new-instance v0, Lcom/horcrux/svg/SvgPackage$11;

    .line 150
    .line 151
    invoke-direct {v0, p0}, Lcom/horcrux/svg/SvgPackage$11;-><init>(Lcom/horcrux/svg/SvgPackage;)V

    .line 152
    .line 153
    .line 154
    invoke-static {v0}, Lcom/facebook/react/bridge/ModuleSpec;->viewManagerSpec(Ljavax/inject/Provider;)Lcom/facebook/react/bridge/ModuleSpec;

    .line 155
    .line 156
    .line 157
    move-result-object v0

    .line 158
    const-string v1, "RNSVGClipPath"

    .line 159
    .line 160
    invoke-interface {p1, v1, v0}, Ljava/util/Map;->put(Ljava/lang/Object;Ljava/lang/Object;)Ljava/lang/Object;

    .line 161
    .line 162
    .line 163
    new-instance v0, Lcom/horcrux/svg/SvgPackage$12;

    .line 164
    .line 165
    invoke-direct {v0, p0}, Lcom/horcrux/svg/SvgPackage$12;-><init>(Lcom/horcrux/svg/SvgPackage;)V

    .line 166
    .line 167
    .line 168
    invoke-static {v0}, Lcom/facebook/react/bridge/ModuleSpec;->viewManagerSpec(Ljavax/inject/Provider;)Lcom/facebook/react/bridge/ModuleSpec;

    .line 169
    .line 170
    .line 171
    move-result-object v0

    .line 172
    const-string v1, "RNSVGDefs"

    .line 173
    .line 174
    invoke-interface {p1, v1, v0}, Ljava/util/Map;->put(Ljava/lang/Object;Ljava/lang/Object;)Ljava/lang/Object;

    .line 175
    .line 176
    .line 177
    new-instance v0, Lcom/horcrux/svg/SvgPackage$13;

    .line 178
    .line 179
    invoke-direct {v0, p0}, Lcom/horcrux/svg/SvgPackage$13;-><init>(Lcom/horcrux/svg/SvgPackage;)V

    .line 180
    .line 181
    .line 182
    invoke-static {v0}, Lcom/facebook/react/bridge/ModuleSpec;->viewManagerSpec(Ljavax/inject/Provider;)Lcom/facebook/react/bridge/ModuleSpec;

    .line 183
    .line 184
    .line 185
    move-result-object v0

    .line 186
    const-string v1, "RNSVGUse"

    .line 187
    .line 188
    invoke-interface {p1, v1, v0}, Ljava/util/Map;->put(Ljava/lang/Object;Ljava/lang/Object;)Ljava/lang/Object;

    .line 189
    .line 190
    .line 191
    new-instance v0, Lcom/horcrux/svg/SvgPackage$14;

    .line 192
    .line 193
    invoke-direct {v0, p0}, Lcom/horcrux/svg/SvgPackage$14;-><init>(Lcom/horcrux/svg/SvgPackage;)V

    .line 194
    .line 195
    .line 196
    invoke-static {v0}, Lcom/facebook/react/bridge/ModuleSpec;->viewManagerSpec(Ljavax/inject/Provider;)Lcom/facebook/react/bridge/ModuleSpec;

    .line 197
    .line 198
    .line 199
    move-result-object v0

    .line 200
    const-string v1, "RNSVGSymbol"

    .line 201
    .line 202
    invoke-interface {p1, v1, v0}, Ljava/util/Map;->put(Ljava/lang/Object;Ljava/lang/Object;)Ljava/lang/Object;

    .line 203
    .line 204
    .line 205
    new-instance v0, Lcom/horcrux/svg/SvgPackage$15;

    .line 206
    .line 207
    invoke-direct {v0, p0}, Lcom/horcrux/svg/SvgPackage$15;-><init>(Lcom/horcrux/svg/SvgPackage;)V

    .line 208
    .line 209
    .line 210
    invoke-static {v0}, Lcom/facebook/react/bridge/ModuleSpec;->viewManagerSpec(Ljavax/inject/Provider;)Lcom/facebook/react/bridge/ModuleSpec;

    .line 211
    .line 212
    .line 213
    move-result-object v0

    .line 214
    const-string v1, "RNSVGLinearGradient"

    .line 215
    .line 216
    invoke-interface {p1, v1, v0}, Ljava/util/Map;->put(Ljava/lang/Object;Ljava/lang/Object;)Ljava/lang/Object;

    .line 217
    .line 218
    .line 219
    new-instance v0, Lcom/horcrux/svg/SvgPackage$16;

    .line 220
    .line 221
    invoke-direct {v0, p0}, Lcom/horcrux/svg/SvgPackage$16;-><init>(Lcom/horcrux/svg/SvgPackage;)V

    .line 222
    .line 223
    .line 224
    invoke-static {v0}, Lcom/facebook/react/bridge/ModuleSpec;->viewManagerSpec(Ljavax/inject/Provider;)Lcom/facebook/react/bridge/ModuleSpec;

    .line 225
    .line 226
    .line 227
    move-result-object v0

    .line 228
    const-string v1, "RNSVGRadialGradient"

    .line 229
    .line 230
    invoke-interface {p1, v1, v0}, Ljava/util/Map;->put(Ljava/lang/Object;Ljava/lang/Object;)Ljava/lang/Object;

    .line 231
    .line 232
    .line 233
    new-instance v0, Lcom/horcrux/svg/SvgPackage$17;

    .line 234
    .line 235
    invoke-direct {v0, p0}, Lcom/horcrux/svg/SvgPackage$17;-><init>(Lcom/horcrux/svg/SvgPackage;)V

    .line 236
    .line 237
    .line 238
    invoke-static {v0}, Lcom/facebook/react/bridge/ModuleSpec;->viewManagerSpec(Ljavax/inject/Provider;)Lcom/facebook/react/bridge/ModuleSpec;

    .line 239
    .line 240
    .line 241
    move-result-object v0

    .line 242
    const-string v1, "RNSVGPattern"

    .line 243
    .line 244
    invoke-interface {p1, v1, v0}, Ljava/util/Map;->put(Ljava/lang/Object;Ljava/lang/Object;)Ljava/lang/Object;

    .line 245
    .line 246
    .line 247
    new-instance v0, Lcom/horcrux/svg/SvgPackage$18;

    .line 248
    .line 249
    invoke-direct {v0, p0}, Lcom/horcrux/svg/SvgPackage$18;-><init>(Lcom/horcrux/svg/SvgPackage;)V

    .line 250
    .line 251
    .line 252
    invoke-static {v0}, Lcom/facebook/react/bridge/ModuleSpec;->viewManagerSpec(Ljavax/inject/Provider;)Lcom/facebook/react/bridge/ModuleSpec;

    .line 253
    .line 254
    .line 255
    move-result-object v0

    .line 256
    const-string v1, "RNSVGMask"

    .line 257
    .line 258
    invoke-interface {p1, v1, v0}, Ljava/util/Map;->put(Ljava/lang/Object;Ljava/lang/Object;)Ljava/lang/Object;

    .line 259
    .line 260
    .line 261
    new-instance v0, Lcom/horcrux/svg/SvgPackage$19;

    .line 262
    .line 263
    invoke-direct {v0, p0}, Lcom/horcrux/svg/SvgPackage$19;-><init>(Lcom/horcrux/svg/SvgPackage;)V

    .line 264
    .line 265
    .line 266
    invoke-static {v0}, Lcom/facebook/react/bridge/ModuleSpec;->viewManagerSpec(Ljavax/inject/Provider;)Lcom/facebook/react/bridge/ModuleSpec;

    .line 267
    .line 268
    .line 269
    move-result-object v0

    .line 270
    const-string v1, "RNSVGFilter"

    .line 271
    .line 272
    invoke-interface {p1, v1, v0}, Ljava/util/Map;->put(Ljava/lang/Object;Ljava/lang/Object;)Ljava/lang/Object;

    .line 273
    .line 274
    .line 275
    new-instance v0, Lcom/horcrux/svg/SvgPackage$20;

    .line 276
    .line 277
    invoke-direct {v0, p0}, Lcom/horcrux/svg/SvgPackage$20;-><init>(Lcom/horcrux/svg/SvgPackage;)V

    .line 278
    .line 279
    .line 280
    invoke-static {v0}, Lcom/facebook/react/bridge/ModuleSpec;->viewManagerSpec(Ljavax/inject/Provider;)Lcom/facebook/react/bridge/ModuleSpec;

    .line 281
    .line 282
    .line 283
    move-result-object v0

    .line 284
    const-string v1, "RNSVGFeBlend"

    .line 285
    .line 286
    invoke-interface {p1, v1, v0}, Ljava/util/Map;->put(Ljava/lang/Object;Ljava/lang/Object;)Ljava/lang/Object;

    .line 287
    .line 288
    .line 289
    new-instance v0, Lcom/horcrux/svg/SvgPackage$21;

    .line 290
    .line 291
    invoke-direct {v0, p0}, Lcom/horcrux/svg/SvgPackage$21;-><init>(Lcom/horcrux/svg/SvgPackage;)V

    .line 292
    .line 293
    .line 294
    invoke-static {v0}, Lcom/facebook/react/bridge/ModuleSpec;->viewManagerSpec(Ljavax/inject/Provider;)Lcom/facebook/react/bridge/ModuleSpec;

    .line 295
    .line 296
    .line 297
    move-result-object v0

    .line 298
    const-string v1, "RNSVGFeColorMatrix"

    .line 299
    .line 300
    invoke-interface {p1, v1, v0}, Ljava/util/Map;->put(Ljava/lang/Object;Ljava/lang/Object;)Ljava/lang/Object;

    .line 301
    .line 302
    .line 303
    new-instance v0, Lcom/horcrux/svg/SvgPackage$22;

    .line 304
    .line 305
    invoke-direct {v0, p0}, Lcom/horcrux/svg/SvgPackage$22;-><init>(Lcom/horcrux/svg/SvgPackage;)V

    .line 306
    .line 307
    .line 308
    invoke-static {v0}, Lcom/facebook/react/bridge/ModuleSpec;->viewManagerSpec(Ljavax/inject/Provider;)Lcom/facebook/react/bridge/ModuleSpec;

    .line 309
    .line 310
    .line 311
    move-result-object v0

    .line 312
    const-string v1, "RNSVGFeComposite"

    .line 313
    .line 314
    invoke-interface {p1, v1, v0}, Ljava/util/Map;->put(Ljava/lang/Object;Ljava/lang/Object;)Ljava/lang/Object;

    .line 315
    .line 316
    .line 317
    new-instance v0, Lcom/horcrux/svg/SvgPackage$23;

    .line 318
    .line 319
    invoke-direct {v0, p0}, Lcom/horcrux/svg/SvgPackage$23;-><init>(Lcom/horcrux/svg/SvgPackage;)V

    .line 320
    .line 321
    .line 322
    invoke-static {v0}, Lcom/facebook/react/bridge/ModuleSpec;->viewManagerSpec(Ljavax/inject/Provider;)Lcom/facebook/react/bridge/ModuleSpec;

    .line 323
    .line 324
    .line 325
    move-result-object v0

    .line 326
    const-string v1, "RNSVGFeFlood"

    .line 327
    .line 328
    invoke-interface {p1, v1, v0}, Ljava/util/Map;->put(Ljava/lang/Object;Ljava/lang/Object;)Ljava/lang/Object;

    .line 329
    .line 330
    .line 331
    new-instance v0, Lcom/horcrux/svg/SvgPackage$24;

    .line 332
    .line 333
    invoke-direct {v0, p0}, Lcom/horcrux/svg/SvgPackage$24;-><init>(Lcom/horcrux/svg/SvgPackage;)V

    .line 334
    .line 335
    .line 336
    invoke-static {v0}, Lcom/facebook/react/bridge/ModuleSpec;->viewManagerSpec(Ljavax/inject/Provider;)Lcom/facebook/react/bridge/ModuleSpec;

    .line 337
    .line 338
    .line 339
    move-result-object v0

    .line 340
    const-string v1, "RNSVGFeGaussianBlur"

    .line 341
    .line 342
    invoke-interface {p1, v1, v0}, Ljava/util/Map;->put(Ljava/lang/Object;Ljava/lang/Object;)Ljava/lang/Object;

    .line 343
    .line 344
    .line 345
    new-instance v0, Lcom/horcrux/svg/SvgPackage$25;

    .line 346
    .line 347
    invoke-direct {v0, p0}, Lcom/horcrux/svg/SvgPackage$25;-><init>(Lcom/horcrux/svg/SvgPackage;)V

    .line 348
    .line 349
    .line 350
    invoke-static {v0}, Lcom/facebook/react/bridge/ModuleSpec;->viewManagerSpec(Ljavax/inject/Provider;)Lcom/facebook/react/bridge/ModuleSpec;

    .line 351
    .line 352
    .line 353
    move-result-object v0

    .line 354
    const-string v1, "RNSVGFeMerge"

    .line 355
    .line 356
    invoke-interface {p1, v1, v0}, Ljava/util/Map;->put(Ljava/lang/Object;Ljava/lang/Object;)Ljava/lang/Object;

    .line 357
    .line 358
    .line 359
    new-instance v0, Lcom/horcrux/svg/SvgPackage$26;

    .line 360
    .line 361
    invoke-direct {v0, p0}, Lcom/horcrux/svg/SvgPackage$26;-><init>(Lcom/horcrux/svg/SvgPackage;)V

    .line 362
    .line 363
    .line 364
    invoke-static {v0}, Lcom/facebook/react/bridge/ModuleSpec;->viewManagerSpec(Ljavax/inject/Provider;)Lcom/facebook/react/bridge/ModuleSpec;

    .line 365
    .line 366
    .line 367
    move-result-object v0

    .line 368
    const-string v1, "RNSVGFeOffset"

    .line 369
    .line 370
    invoke-interface {p1, v1, v0}, Ljava/util/Map;->put(Ljava/lang/Object;Ljava/lang/Object;)Ljava/lang/Object;

    .line 371
    .line 372
    .line 373
    new-instance v0, Lcom/horcrux/svg/SvgPackage$27;

    .line 374
    .line 375
    invoke-direct {v0, p0}, Lcom/horcrux/svg/SvgPackage$27;-><init>(Lcom/horcrux/svg/SvgPackage;)V

    .line 376
    .line 377
    .line 378
    invoke-static {v0}, Lcom/facebook/react/bridge/ModuleSpec;->viewManagerSpec(Ljavax/inject/Provider;)Lcom/facebook/react/bridge/ModuleSpec;

    .line 379
    .line 380
    .line 381
    move-result-object v0

    .line 382
    const-string v1, "RNSVGForeignObject"

    .line 383
    .line 384
    invoke-interface {p1, v1, v0}, Ljava/util/Map;->put(Ljava/lang/Object;Ljava/lang/Object;)Ljava/lang/Object;

    .line 385
    .line 386
    .line 387
    new-instance v0, Lcom/horcrux/svg/SvgPackage$28;

    .line 388
    .line 389
    invoke-direct {v0, p0}, Lcom/horcrux/svg/SvgPackage$28;-><init>(Lcom/horcrux/svg/SvgPackage;)V

    .line 390
    .line 391
    .line 392
    invoke-static {v0}, Lcom/facebook/react/bridge/ModuleSpec;->viewManagerSpec(Ljavax/inject/Provider;)Lcom/facebook/react/bridge/ModuleSpec;

    .line 393
    .line 394
    .line 395
    move-result-object v0

    .line 396
    const-string v1, "RNSVGMarker"

    .line 397
    .line 398
    invoke-interface {p1, v1, v0}, Ljava/util/Map;->put(Ljava/lang/Object;Ljava/lang/Object;)Ljava/lang/Object;

    .line 399
    .line 400
    .line 401
    new-instance v0, Lcom/horcrux/svg/SvgPackage$29;

    .line 402
    .line 403
    invoke-direct {v0, p0}, Lcom/horcrux/svg/SvgPackage$29;-><init>(Lcom/horcrux/svg/SvgPackage;)V

    .line 404
    .line 405
    .line 406
    invoke-static {v0}, Lcom/facebook/react/bridge/ModuleSpec;->viewManagerSpec(Ljavax/inject/Provider;)Lcom/facebook/react/bridge/ModuleSpec;

    .line 407
    .line 408
    .line 409
    move-result-object v0

    .line 410
    const-string v1, "RNSVGSvgViewAndroid"

    .line 411
    .line 412
    invoke-interface {p1, v1, v0}, Ljava/util/Map;->put(Ljava/lang/Object;Ljava/lang/Object;)Ljava/lang/Object;

    .line 413
    .line 414
    .line 415
    iput-object p1, p0, Lcom/horcrux/svg/SvgPackage;->mViewManagers:Ljava/util/Map;

    .line 416
    .line 417
    :cond_0
    iget-object p0, p0, Lcom/horcrux/svg/SvgPackage;->mViewManagers:Ljava/util/Map;

    .line 418
    .line 419
    return-object p0
.end method


# virtual methods
.method public createJSModules()Ljava/util/List;
    .locals 0
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "()",
            "Ljava/util/List<",
            "Ljava/lang/Class<",
            "+",
            "Lcom/facebook/react/bridge/JavaScriptModule;",
            ">;>;"
        }
    .end annotation

    .line 1
    sget-object p0, Ljava/util/Collections;->EMPTY_LIST:Ljava/util/List;

    .line 2
    .line 3
    return-object p0
.end method

.method public createViewManager(Lcom/facebook/react/bridge/ReactApplicationContext;Ljava/lang/String;)Lcom/facebook/react/uimanager/ViewManager;
    .locals 0

    .line 1
    invoke-direct {p0, p1}, Lcom/horcrux/svg/SvgPackage;->getViewManagersMap(Lcom/facebook/react/bridge/ReactApplicationContext;)Ljava/util/Map;

    .line 2
    .line 3
    .line 4
    move-result-object p0

    .line 5
    invoke-interface {p0, p2}, Ljava/util/Map;->get(Ljava/lang/Object;)Ljava/lang/Object;

    .line 6
    .line 7
    .line 8
    move-result-object p0

    .line 9
    check-cast p0, Lcom/facebook/react/bridge/ModuleSpec;

    .line 10
    .line 11
    if-eqz p0, :cond_0

    .line 12
    .line 13
    invoke-virtual {p0}, Lcom/facebook/react/bridge/ModuleSpec;->getProvider()Ljavax/inject/Provider;

    .line 14
    .line 15
    .line 16
    move-result-object p0

    .line 17
    invoke-interface {p0}, Ljavax/inject/Provider;->get()Ljava/lang/Object;

    .line 18
    .line 19
    .line 20
    move-result-object p0

    .line 21
    check-cast p0, Lcom/facebook/react/uimanager/ViewManager;

    .line 22
    .line 23
    return-object p0

    .line 24
    :cond_0
    const/4 p0, 0x0

    .line 25
    return-object p0
.end method

.method public getModule(Ljava/lang/String;Lcom/facebook/react/bridge/ReactApplicationContext;)Lcom/facebook/react/bridge/NativeModule;
    .locals 1

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    invoke-virtual {p1}, Ljava/lang/String;->hashCode()I

    .line 5
    .line 6
    .line 7
    move-result p0

    .line 8
    const/4 v0, -0x1

    .line 9
    sparse-switch p0, :sswitch_data_0

    .line 10
    .line 11
    .line 12
    goto :goto_0

    .line 13
    :sswitch_0
    const-string p0, "RNSVGSvgViewModule"

    .line 14
    .line 15
    invoke-virtual {p1, p0}, Ljava/lang/String;->equals(Ljava/lang/Object;)Z

    .line 16
    .line 17
    .line 18
    move-result p0

    .line 19
    if-eqz p0, :cond_0

    .line 20
    .line 21
    const/4 v0, 0x2

    .line 22
    goto :goto_0

    .line 23
    :sswitch_1
    const-string p0, "RNSVGSoundModule"

    .line 24
    .line 25
    invoke-virtual {p1, p0}, Ljava/lang/String;->equals(Ljava/lang/Object;)Z

    .line 26
    .line 27
    .line 28
    move-result p0

    .line 29
    if-eqz p0, :cond_0

    .line 30
    .line 31
    const/4 v0, 0x1

    .line 32
    goto :goto_0

    .line 33
    :sswitch_2
    const-string p0, "RNSVGRenderableModule"

    .line 34
    .line 35
    invoke-virtual {p1, p0}, Ljava/lang/String;->equals(Ljava/lang/Object;)Z

    .line 36
    .line 37
    .line 38
    move-result p0

    .line 39
    if-eqz p0, :cond_0

    .line 40
    .line 41
    const/4 v0, 0x0

    .line 42
    :cond_0
    :goto_0
    packed-switch v0, :pswitch_data_0

    .line 43
    .line 44
    .line 45
    const/4 p0, 0x0

    .line 46
    return-object p0

    .line 47
    :pswitch_0
    new-instance p0, Lcom/horcrux/svg/SvgViewModule;

    .line 48
    .line 49
    invoke-direct {p0, p2}, Lcom/horcrux/svg/SvgViewModule;-><init>(Lcom/facebook/react/bridge/ReactApplicationContext;)V

    .line 50
    .line 51
    .line 52
    return-object p0

    .line 53
    :pswitch_1
    new-instance p0, Lcom/horcrux/svg/SvgSoundModule;

    .line 54
    .line 55
    invoke-direct {p0, p2}, Lcom/horcrux/svg/SvgSoundModule;-><init>(Lcom/facebook/react/bridge/ReactApplicationContext;)V

    .line 56
    .line 57
    .line 58
    return-object p0

    .line 59
    :pswitch_2
    new-instance p0, Lcom/horcrux/svg/RNSVGRenderableManager;

    .line 60
    .line 61
    invoke-direct {p0, p2}, Lcom/horcrux/svg/RNSVGRenderableManager;-><init>(Lcom/facebook/react/bridge/ReactApplicationContext;)V

    .line 62
    .line 63
    .line 64
    return-object p0

    .line 65
    :sswitch_data_0
    .sparse-switch
        -0x7c1792dc -> :sswitch_2
        -0x1595674d -> :sswitch_1
        0x46ab394d -> :sswitch_0
    .end sparse-switch

    .line 66
    .line 67
    .line 68
    .line 69
    .line 70
    .line 71
    .line 72
    .line 73
    .line 74
    .line 75
    .line 76
    .line 77
    .line 78
    .line 79
    :pswitch_data_0
    .packed-switch 0x0
        :pswitch_2
        :pswitch_1
        :pswitch_0
    .end packed-switch
.end method

.method public getReactModuleInfoProvider()Lcom/facebook/react/module/model/ReactModuleInfoProvider;
    .locals 1

    .line 1
    :try_start_0
    const-string v0, "com.horcrux.svg.SvgPackage$$ReactModuleInfoProvider"

    .line 2
    .line 3
    invoke-static {v0}, Ljava/lang/Class;->forName(Ljava/lang/String;)Ljava/lang/Class;

    .line 4
    .line 5
    .line 6
    move-result-object v0

    .line 7
    invoke-virtual {v0}, Ljava/lang/Class;->newInstance()Ljava/lang/Object;

    .line 8
    .line 9
    .line 10
    move-result-object v0

    .line 11
    check-cast v0, Lcom/facebook/react/module/model/ReactModuleInfoProvider;
    :try_end_0
    .catch Ljava/lang/ClassNotFoundException; {:try_start_0 .. :try_end_0} :catch_2
    .catch Ljava/lang/InstantiationException; {:try_start_0 .. :try_end_0} :catch_1
    .catch Ljava/lang/IllegalAccessException; {:try_start_0 .. :try_end_0} :catch_0

    .line 12
    .line 13
    return-object v0

    .line 14
    :catch_0
    move-exception p0

    .line 15
    goto :goto_0

    .line 16
    :catch_1
    move-exception p0

    .line 17
    :goto_0
    const-string v0, "No ReactModuleInfoProvider for MyPackage$$ReactModuleInfoProvider"

    .line 18
    .line 19
    invoke-static {v0, p0}, Lp42;->i(Ljava/lang/String;Ljava/lang/Throwable;)V

    .line 20
    .line 21
    .line 22
    const/4 p0, 0x0

    .line 23
    return-object p0

    .line 24
    :catch_2
    new-instance v0, Lcom/horcrux/svg/SvgPackage$30;

    .line 25
    .line 26
    invoke-direct {v0, p0}, Lcom/horcrux/svg/SvgPackage$30;-><init>(Lcom/horcrux/svg/SvgPackage;)V

    .line 27
    .line 28
    .line 29
    return-object v0
.end method

.method public bridge synthetic getViewManagerNames(Lcom/facebook/react/bridge/ReactApplicationContext;)Ljava/util/Collection;
    .locals 0

    .line 15
    invoke-virtual {p0, p1}, Lcom/horcrux/svg/SvgPackage;->getViewManagerNames(Lcom/facebook/react/bridge/ReactApplicationContext;)Ljava/util/List;

    move-result-object p0

    return-object p0
.end method

.method public getViewManagerNames(Lcom/facebook/react/bridge/ReactApplicationContext;)Ljava/util/List;
    .locals 1
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "(",
            "Lcom/facebook/react/bridge/ReactApplicationContext;",
            ")",
            "Ljava/util/List<",
            "Ljava/lang/String;",
            ">;"
        }
    .end annotation

    .line 1
    new-instance v0, Ljava/util/ArrayList;

    .line 2
    .line 3
    invoke-direct {p0, p1}, Lcom/horcrux/svg/SvgPackage;->getViewManagersMap(Lcom/facebook/react/bridge/ReactApplicationContext;)Ljava/util/Map;

    .line 4
    .line 5
    .line 6
    move-result-object p0

    .line 7
    invoke-interface {p0}, Ljava/util/Map;->keySet()Ljava/util/Set;

    .line 8
    .line 9
    .line 10
    move-result-object p0

    .line 11
    invoke-direct {v0, p0}, Ljava/util/ArrayList;-><init>(Ljava/util/Collection;)V

    .line 12
    .line 13
    .line 14
    return-object v0
.end method

.method public getViewManagers(Lcom/facebook/react/bridge/ReactApplicationContext;)Ljava/util/List;
    .locals 1
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "(",
            "Lcom/facebook/react/bridge/ReactApplicationContext;",
            ")",
            "Ljava/util/List<",
            "Lcom/facebook/react/bridge/ModuleSpec;",
            ">;"
        }
    .end annotation

    .line 1
    new-instance v0, Ljava/util/ArrayList;

    .line 2
    .line 3
    invoke-direct {p0, p1}, Lcom/horcrux/svg/SvgPackage;->getViewManagersMap(Lcom/facebook/react/bridge/ReactApplicationContext;)Ljava/util/Map;

    .line 4
    .line 5
    .line 6
    move-result-object p0

    .line 7
    invoke-interface {p0}, Ljava/util/Map;->values()Ljava/util/Collection;

    .line 8
    .line 9
    .line 10
    move-result-object p0

    .line 11
    invoke-direct {v0, p0}, Ljava/util/ArrayList;-><init>(Ljava/util/Collection;)V

    .line 12
    .line 13
    .line 14
    return-object v0
.end method
