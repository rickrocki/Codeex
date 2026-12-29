.class public final Lcom/swmansion/enriched/markdown/styles/StyleConfig;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"


# instance fields
.field private final assetManager:Landroid/content/res/AssetManager;

.field private final blockquoteStyle$delegate:Lkotlin/Lazy;

.field private final codeBlockStyle$delegate:Lkotlin/Lazy;

.field private final codeStyle$delegate:Lkotlin/Lazy;

.field private final emphasisStyle$delegate:Lkotlin/Lazy;

.field private final hasLinkPills$delegate:Lkotlin/Lazy;

.field private final headingStyles$delegate:Lkotlin/Lazy;

.field private final headingTypefaces$delegate:Lkotlin/Lazy;

.field private final highlightStyle$delegate:Lkotlin/Lazy;

.field private imageRequestHeaders:Ljava/util/Map;
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "Ljava/util/Map<",
            "Ljava/lang/String;",
            "Ljava/lang/String;",
            ">;"
        }
    .end annotation
.end field

.field private imageSourceOverrides:Ljava/util/Map;
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "Ljava/util/Map<",
            "Ljava/lang/String;",
            "Lcom/swmansion/enriched/markdown/styles/ImageSourceOverride;",
            ">;"
        }
    .end annotation
.end field

.field private final imageStyle$delegate:Lkotlin/Lazy;

.field private final inlineImageStyle$delegate:Lkotlin/Lazy;

.field private final inlineMathStyle$delegate:Lkotlin/Lazy;

.field private linkPillContent:Ljava/util/Map;
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "Ljava/util/Map<",
            "Ljava/lang/String;",
            "Lcom/swmansion/enriched/markdown/styles/LinkPillContent;",
            ">;"
        }
    .end annotation
.end field

.field private final linkStyle$delegate:Lkotlin/Lazy;

.field private final linkVariants$delegate:Lkotlin/Lazy;

.field private final listStyle$delegate:Lkotlin/Lazy;

.field private final mathStyle$delegate:Lkotlin/Lazy;

.field private final needsJustify$delegate:Lkotlin/Lazy;

.field private final paragraphStyleDefault$delegate:Lkotlin/Lazy;

.field private paragraphStyleOverride:Lcom/swmansion/enriched/markdown/styles/ParagraphStyle;

.field private final spoilerStyle$delegate:Lkotlin/Lazy;

.field private final strikethroughStyle$delegate:Lkotlin/Lazy;

.field private final strongStyle$delegate:Lkotlin/Lazy;

.field private final style:Lcom/facebook/react/bridge/ReadableMap;

.field private final styleParser:Lcom/swmansion/enriched/markdown/styles/StyleParser;

.field private final subscriptStyle$delegate:Lkotlin/Lazy;

.field private final superscriptStyle$delegate:Lkotlin/Lazy;

.field private final tableHeaderTypeface$delegate:Lkotlin/Lazy;

.field private final tableStyle$delegate:Lkotlin/Lazy;

.field private final tableTypeface$delegate:Lkotlin/Lazy;

.field private final taskListStyle$delegate:Lkotlin/Lazy;

.field private final thematicBreakStyle$delegate:Lkotlin/Lazy;

.field private final underlineStyle$delegate:Lkotlin/Lazy;

.field private final videoStyle$delegate:Lkotlin/Lazy;


# direct methods
.method public constructor <init>(Lcom/facebook/react/bridge/ReadableMap;Landroid/content/Context;ZF)V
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
    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    .line 8
    .line 9
    .line 10
    iput-object p1, p0, Lcom/swmansion/enriched/markdown/styles/StyleConfig;->style:Lcom/facebook/react/bridge/ReadableMap;

    .line 11
    .line 12
    new-instance p1, Lcom/swmansion/enriched/markdown/styles/StyleParser;

    .line 13
    .line 14
    invoke-direct {p1, p2, p3, p4}, Lcom/swmansion/enriched/markdown/styles/StyleParser;-><init>(Landroid/content/Context;ZF)V

    .line 15
    .line 16
    .line 17
    iput-object p1, p0, Lcom/swmansion/enriched/markdown/styles/StyleConfig;->styleParser:Lcom/swmansion/enriched/markdown/styles/StyleParser;

    .line 18
    .line 19
    invoke-virtual {p2}, Landroid/content/Context;->getAssets()Landroid/content/res/AssetManager;

    .line 20
    .line 21
    .line 22
    move-result-object p1

    .line 23
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 24
    .line 25
    .line 26
    iput-object p1, p0, Lcom/swmansion/enriched/markdown/styles/StyleConfig;->assetManager:Landroid/content/res/AssetManager;

    .line 27
    .line 28
    new-instance p1, Lbr2;

    .line 29
    .line 30
    const/4 p2, 0x0

    .line 31
    invoke-direct {p1, p0, p2}, Lbr2;-><init>(Lcom/swmansion/enriched/markdown/styles/StyleConfig;B)V

    .line 32
    .line 33
    .line 34
    new-instance p2, Lxt2;

    .line 35
    .line 36
    invoke-direct {p2, p1}, Lxt2;-><init>(Lsy0;)V

    .line 37
    .line 38
    .line 39
    iput-object p2, p0, Lcom/swmansion/enriched/markdown/styles/StyleConfig;->paragraphStyleDefault$delegate:Lkotlin/Lazy;

    .line 40
    .line 41
    new-instance p1, Lbr2;

    .line 42
    .line 43
    const/4 p2, 0x2

    .line 44
    invoke-direct {p1, p0, p2}, Lbr2;-><init>(Lcom/swmansion/enriched/markdown/styles/StyleConfig;B)V

    .line 45
    .line 46
    .line 47
    new-instance p2, Lxt2;

    .line 48
    .line 49
    invoke-direct {p2, p1}, Lxt2;-><init>(Lsy0;)V

    .line 50
    .line 51
    .line 52
    iput-object p2, p0, Lcom/swmansion/enriched/markdown/styles/StyleConfig;->headingStyles$delegate:Lkotlin/Lazy;

    .line 53
    .line 54
    new-instance p1, Lbr2;

    .line 55
    .line 56
    const/16 p2, 0xd

    .line 57
    .line 58
    invoke-direct {p1, p0, p2}, Lbr2;-><init>(Lcom/swmansion/enriched/markdown/styles/StyleConfig;B)V

    .line 59
    .line 60
    .line 61
    new-instance p2, Lxt2;

    .line 62
    .line 63
    invoke-direct {p2, p1}, Lxt2;-><init>(Lsy0;)V

    .line 64
    .line 65
    .line 66
    iput-object p2, p0, Lcom/swmansion/enriched/markdown/styles/StyleConfig;->headingTypefaces$delegate:Lkotlin/Lazy;

    .line 67
    .line 68
    new-instance p1, Lbr2;

    .line 69
    .line 70
    const/16 p2, 0xe

    .line 71
    .line 72
    invoke-direct {p1, p0, p2}, Lbr2;-><init>(Lcom/swmansion/enriched/markdown/styles/StyleConfig;B)V

    .line 73
    .line 74
    .line 75
    new-instance p2, Lxt2;

    .line 76
    .line 77
    invoke-direct {p2, p1}, Lxt2;-><init>(Lsy0;)V

    .line 78
    .line 79
    .line 80
    iput-object p2, p0, Lcom/swmansion/enriched/markdown/styles/StyleConfig;->linkStyle$delegate:Lkotlin/Lazy;

    .line 81
    .line 82
    new-instance p1, Lbr2;

    .line 83
    .line 84
    const/16 p2, 0xf

    .line 85
    .line 86
    invoke-direct {p1, p0, p2}, Lbr2;-><init>(Lcom/swmansion/enriched/markdown/styles/StyleConfig;B)V

    .line 87
    .line 88
    .line 89
    new-instance p2, Lxt2;

    .line 90
    .line 91
    invoke-direct {p2, p1}, Lxt2;-><init>(Lsy0;)V

    .line 92
    .line 93
    .line 94
    iput-object p2, p0, Lcom/swmansion/enriched/markdown/styles/StyleConfig;->linkVariants$delegate:Lkotlin/Lazy;

    .line 95
    .line 96
    new-instance p1, Lbr2;

    .line 97
    .line 98
    const/16 p2, 0x10

    .line 99
    .line 100
    invoke-direct {p1, p0, p2}, Lbr2;-><init>(Lcom/swmansion/enriched/markdown/styles/StyleConfig;B)V

    .line 101
    .line 102
    .line 103
    new-instance p2, Lxt2;

    .line 104
    .line 105
    invoke-direct {p2, p1}, Lxt2;-><init>(Lsy0;)V

    .line 106
    .line 107
    .line 108
    iput-object p2, p0, Lcom/swmansion/enriched/markdown/styles/StyleConfig;->hasLinkPills$delegate:Lkotlin/Lazy;

    .line 109
    .line 110
    new-instance p1, Lbr2;

    .line 111
    .line 112
    const/16 p2, 0x11

    .line 113
    .line 114
    invoke-direct {p1, p0, p2}, Lbr2;-><init>(Lcom/swmansion/enriched/markdown/styles/StyleConfig;B)V

    .line 115
    .line 116
    .line 117
    new-instance p2, Lxt2;

    .line 118
    .line 119
    invoke-direct {p2, p1}, Lxt2;-><init>(Lsy0;)V

    .line 120
    .line 121
    .line 122
    iput-object p2, p0, Lcom/swmansion/enriched/markdown/styles/StyleConfig;->strongStyle$delegate:Lkotlin/Lazy;

    .line 123
    .line 124
    new-instance p1, Lbr2;

    .line 125
    .line 126
    const/16 p2, 0x12

    .line 127
    .line 128
    invoke-direct {p1, p0, p2}, Lbr2;-><init>(Lcom/swmansion/enriched/markdown/styles/StyleConfig;B)V

    .line 129
    .line 130
    .line 131
    new-instance p2, Lxt2;

    .line 132
    .line 133
    invoke-direct {p2, p1}, Lxt2;-><init>(Lsy0;)V

    .line 134
    .line 135
    .line 136
    iput-object p2, p0, Lcom/swmansion/enriched/markdown/styles/StyleConfig;->emphasisStyle$delegate:Lkotlin/Lazy;

    .line 137
    .line 138
    new-instance p1, Lbr2;

    .line 139
    .line 140
    const/16 p2, 0x13

    .line 141
    .line 142
    invoke-direct {p1, p0, p2}, Lbr2;-><init>(Lcom/swmansion/enriched/markdown/styles/StyleConfig;B)V

    .line 143
    .line 144
    .line 145
    new-instance p2, Lxt2;

    .line 146
    .line 147
    invoke-direct {p2, p1}, Lxt2;-><init>(Lsy0;)V

    .line 148
    .line 149
    .line 150
    iput-object p2, p0, Lcom/swmansion/enriched/markdown/styles/StyleConfig;->strikethroughStyle$delegate:Lkotlin/Lazy;

    .line 151
    .line 152
    new-instance p1, Lbr2;

    .line 153
    .line 154
    const/16 p2, 0x14

    .line 155
    .line 156
    invoke-direct {p1, p0, p2}, Lbr2;-><init>(Lcom/swmansion/enriched/markdown/styles/StyleConfig;B)V

    .line 157
    .line 158
    .line 159
    new-instance p2, Lxt2;

    .line 160
    .line 161
    invoke-direct {p2, p1}, Lxt2;-><init>(Lsy0;)V

    .line 162
    .line 163
    .line 164
    iput-object p2, p0, Lcom/swmansion/enriched/markdown/styles/StyleConfig;->underlineStyle$delegate:Lkotlin/Lazy;

    .line 165
    .line 166
    new-instance p1, Lbr2;

    .line 167
    .line 168
    const/16 p2, 0xb

    .line 169
    .line 170
    invoke-direct {p1, p0, p2}, Lbr2;-><init>(Lcom/swmansion/enriched/markdown/styles/StyleConfig;B)V

    .line 171
    .line 172
    .line 173
    new-instance p2, Lxt2;

    .line 174
    .line 175
    invoke-direct {p2, p1}, Lxt2;-><init>(Lsy0;)V

    .line 176
    .line 177
    .line 178
    iput-object p2, p0, Lcom/swmansion/enriched/markdown/styles/StyleConfig;->codeStyle$delegate:Lkotlin/Lazy;

    .line 179
    .line 180
    new-instance p1, Lbr2;

    .line 181
    .line 182
    const/16 p2, 0x15

    .line 183
    .line 184
    invoke-direct {p1, p0, p2}, Lbr2;-><init>(Lcom/swmansion/enriched/markdown/styles/StyleConfig;B)V

    .line 185
    .line 186
    .line 187
    new-instance p2, Lxt2;

    .line 188
    .line 189
    invoke-direct {p2, p1}, Lxt2;-><init>(Lsy0;)V

    .line 190
    .line 191
    .line 192
    iput-object p2, p0, Lcom/swmansion/enriched/markdown/styles/StyleConfig;->imageStyle$delegate:Lkotlin/Lazy;

    .line 193
    .line 194
    sget-object p1, Lwk0;->W:Lwk0;

    .line 195
    .line 196
    iput-object p1, p0, Lcom/swmansion/enriched/markdown/styles/StyleConfig;->imageRequestHeaders:Ljava/util/Map;

    .line 197
    .line 198
    iput-object p1, p0, Lcom/swmansion/enriched/markdown/styles/StyleConfig;->imageSourceOverrides:Ljava/util/Map;

    .line 199
    .line 200
    iput-object p1, p0, Lcom/swmansion/enriched/markdown/styles/StyleConfig;->linkPillContent:Ljava/util/Map;

    .line 201
    .line 202
    new-instance p1, Lbr2;

    .line 203
    .line 204
    const/16 p2, 0x16

    .line 205
    .line 206
    invoke-direct {p1, p0, p2}, Lbr2;-><init>(Lcom/swmansion/enriched/markdown/styles/StyleConfig;B)V

    .line 207
    .line 208
    .line 209
    new-instance p2, Lxt2;

    .line 210
    .line 211
    invoke-direct {p2, p1}, Lxt2;-><init>(Lsy0;)V

    .line 212
    .line 213
    .line 214
    iput-object p2, p0, Lcom/swmansion/enriched/markdown/styles/StyleConfig;->videoStyle$delegate:Lkotlin/Lazy;

    .line 215
    .line 216
    new-instance p1, Lbr2;

    .line 217
    .line 218
    const/16 p2, 0x17

    .line 219
    .line 220
    invoke-direct {p1, p0, p2}, Lbr2;-><init>(Lcom/swmansion/enriched/markdown/styles/StyleConfig;B)V

    .line 221
    .line 222
    .line 223
    new-instance p2, Lxt2;

    .line 224
    .line 225
    invoke-direct {p2, p1}, Lxt2;-><init>(Lsy0;)V

    .line 226
    .line 227
    .line 228
    iput-object p2, p0, Lcom/swmansion/enriched/markdown/styles/StyleConfig;->inlineImageStyle$delegate:Lkotlin/Lazy;

    .line 229
    .line 230
    new-instance p1, Lbr2;

    .line 231
    .line 232
    const/16 p2, 0x18

    .line 233
    .line 234
    invoke-direct {p1, p0, p2}, Lbr2;-><init>(Lcom/swmansion/enriched/markdown/styles/StyleConfig;B)V

    .line 235
    .line 236
    .line 237
    new-instance p2, Lxt2;

    .line 238
    .line 239
    invoke-direct {p2, p1}, Lxt2;-><init>(Lsy0;)V

    .line 240
    .line 241
    .line 242
    iput-object p2, p0, Lcom/swmansion/enriched/markdown/styles/StyleConfig;->blockquoteStyle$delegate:Lkotlin/Lazy;

    .line 243
    .line 244
    new-instance p1, Lbr2;

    .line 245
    .line 246
    const/16 p2, 0x19

    .line 247
    .line 248
    invoke-direct {p1, p0, p2}, Lbr2;-><init>(Lcom/swmansion/enriched/markdown/styles/StyleConfig;B)V

    .line 249
    .line 250
    .line 251
    new-instance p2, Lxt2;

    .line 252
    .line 253
    invoke-direct {p2, p1}, Lxt2;-><init>(Lsy0;)V

    .line 254
    .line 255
    .line 256
    iput-object p2, p0, Lcom/swmansion/enriched/markdown/styles/StyleConfig;->listStyle$delegate:Lkotlin/Lazy;

    .line 257
    .line 258
    new-instance p1, Lbr2;

    .line 259
    .line 260
    const/16 p2, 0x1a

    .line 261
    .line 262
    invoke-direct {p1, p0, p2}, Lbr2;-><init>(Lcom/swmansion/enriched/markdown/styles/StyleConfig;B)V

    .line 263
    .line 264
    .line 265
    new-instance p2, Lxt2;

    .line 266
    .line 267
    invoke-direct {p2, p1}, Lxt2;-><init>(Lsy0;)V

    .line 268
    .line 269
    .line 270
    iput-object p2, p0, Lcom/swmansion/enriched/markdown/styles/StyleConfig;->codeBlockStyle$delegate:Lkotlin/Lazy;

    .line 271
    .line 272
    new-instance p1, Lbr2;

    .line 273
    .line 274
    const/16 p2, 0x1b

    .line 275
    .line 276
    invoke-direct {p1, p0, p2}, Lbr2;-><init>(Lcom/swmansion/enriched/markdown/styles/StyleConfig;B)V

    .line 277
    .line 278
    .line 279
    new-instance p2, Lxt2;

    .line 280
    .line 281
    invoke-direct {p2, p1}, Lxt2;-><init>(Lsy0;)V

    .line 282
    .line 283
    .line 284
    iput-object p2, p0, Lcom/swmansion/enriched/markdown/styles/StyleConfig;->thematicBreakStyle$delegate:Lkotlin/Lazy;

    .line 285
    .line 286
    new-instance p1, Lbr2;

    .line 287
    .line 288
    const/16 p2, 0x1c

    .line 289
    .line 290
    invoke-direct {p1, p0, p2}, Lbr2;-><init>(Lcom/swmansion/enriched/markdown/styles/StyleConfig;B)V

    .line 291
    .line 292
    .line 293
    new-instance p2, Lxt2;

    .line 294
    .line 295
    invoke-direct {p2, p1}, Lxt2;-><init>(Lsy0;)V

    .line 296
    .line 297
    .line 298
    iput-object p2, p0, Lcom/swmansion/enriched/markdown/styles/StyleConfig;->tableStyle$delegate:Lkotlin/Lazy;

    .line 299
    .line 300
    new-instance p1, Lbr2;

    .line 301
    .line 302
    const/4 p2, 0x1

    .line 303
    invoke-direct {p1, p0, p2}, Lbr2;-><init>(Lcom/swmansion/enriched/markdown/styles/StyleConfig;B)V

    .line 304
    .line 305
    .line 306
    new-instance p2, Lxt2;

    .line 307
    .line 308
    invoke-direct {p2, p1}, Lxt2;-><init>(Lsy0;)V

    .line 309
    .line 310
    .line 311
    iput-object p2, p0, Lcom/swmansion/enriched/markdown/styles/StyleConfig;->taskListStyle$delegate:Lkotlin/Lazy;

    .line 312
    .line 313
    new-instance p1, Lbr2;

    .line 314
    .line 315
    const/4 p2, 0x3

    .line 316
    invoke-direct {p1, p0, p2}, Lbr2;-><init>(Lcom/swmansion/enriched/markdown/styles/StyleConfig;B)V

    .line 317
    .line 318
    .line 319
    new-instance p2, Lxt2;

    .line 320
    .line 321
    invoke-direct {p2, p1}, Lxt2;-><init>(Lsy0;)V

    .line 322
    .line 323
    .line 324
    iput-object p2, p0, Lcom/swmansion/enriched/markdown/styles/StyleConfig;->mathStyle$delegate:Lkotlin/Lazy;

    .line 325
    .line 326
    new-instance p1, Lbr2;

    .line 327
    .line 328
    const/4 p2, 0x4

    .line 329
    invoke-direct {p1, p0, p2}, Lbr2;-><init>(Lcom/swmansion/enriched/markdown/styles/StyleConfig;B)V

    .line 330
    .line 331
    .line 332
    new-instance p2, Lxt2;

    .line 333
    .line 334
    invoke-direct {p2, p1}, Lxt2;-><init>(Lsy0;)V

    .line 335
    .line 336
    .line 337
    iput-object p2, p0, Lcom/swmansion/enriched/markdown/styles/StyleConfig;->inlineMathStyle$delegate:Lkotlin/Lazy;

    .line 338
    .line 339
    new-instance p1, Lbr2;

    .line 340
    .line 341
    const/4 p2, 0x5

    .line 342
    invoke-direct {p1, p0, p2}, Lbr2;-><init>(Lcom/swmansion/enriched/markdown/styles/StyleConfig;B)V

    .line 343
    .line 344
    .line 345
    new-instance p2, Lxt2;

    .line 346
    .line 347
    invoke-direct {p2, p1}, Lxt2;-><init>(Lsy0;)V

    .line 348
    .line 349
    .line 350
    iput-object p2, p0, Lcom/swmansion/enriched/markdown/styles/StyleConfig;->spoilerStyle$delegate:Lkotlin/Lazy;

    .line 351
    .line 352
    new-instance p1, Lbr2;

    .line 353
    .line 354
    const/4 p2, 0x6

    .line 355
    invoke-direct {p1, p0, p2}, Lbr2;-><init>(Lcom/swmansion/enriched/markdown/styles/StyleConfig;B)V

    .line 356
    .line 357
    .line 358
    new-instance p2, Lxt2;

    .line 359
    .line 360
    invoke-direct {p2, p1}, Lxt2;-><init>(Lsy0;)V

    .line 361
    .line 362
    .line 363
    iput-object p2, p0, Lcom/swmansion/enriched/markdown/styles/StyleConfig;->superscriptStyle$delegate:Lkotlin/Lazy;

    .line 364
    .line 365
    new-instance p1, Lbr2;

    .line 366
    .line 367
    const/4 p2, 0x7

    .line 368
    invoke-direct {p1, p0, p2}, Lbr2;-><init>(Lcom/swmansion/enriched/markdown/styles/StyleConfig;B)V

    .line 369
    .line 370
    .line 371
    new-instance p2, Lxt2;

    .line 372
    .line 373
    invoke-direct {p2, p1}, Lxt2;-><init>(Lsy0;)V

    .line 374
    .line 375
    .line 376
    iput-object p2, p0, Lcom/swmansion/enriched/markdown/styles/StyleConfig;->subscriptStyle$delegate:Lkotlin/Lazy;

    .line 377
    .line 378
    new-instance p1, Lbr2;

    .line 379
    .line 380
    const/16 p2, 0x8

    .line 381
    .line 382
    invoke-direct {p1, p0, p2}, Lbr2;-><init>(Lcom/swmansion/enriched/markdown/styles/StyleConfig;B)V

    .line 383
    .line 384
    .line 385
    new-instance p2, Lxt2;

    .line 386
    .line 387
    invoke-direct {p2, p1}, Lxt2;-><init>(Lsy0;)V

    .line 388
    .line 389
    .line 390
    iput-object p2, p0, Lcom/swmansion/enriched/markdown/styles/StyleConfig;->highlightStyle$delegate:Lkotlin/Lazy;

    .line 391
    .line 392
    new-instance p1, Lbr2;

    .line 393
    .line 394
    const/16 p2, 0x9

    .line 395
    .line 396
    invoke-direct {p1, p0, p2}, Lbr2;-><init>(Lcom/swmansion/enriched/markdown/styles/StyleConfig;B)V

    .line 397
    .line 398
    .line 399
    new-instance p2, Lxt2;

    .line 400
    .line 401
    invoke-direct {p2, p1}, Lxt2;-><init>(Lsy0;)V

    .line 402
    .line 403
    .line 404
    iput-object p2, p0, Lcom/swmansion/enriched/markdown/styles/StyleConfig;->tableTypeface$delegate:Lkotlin/Lazy;

    .line 405
    .line 406
    new-instance p1, Lbr2;

    .line 407
    .line 408
    const/16 p2, 0xa

    .line 409
    .line 410
    invoke-direct {p1, p0, p2}, Lbr2;-><init>(Lcom/swmansion/enriched/markdown/styles/StyleConfig;B)V

    .line 411
    .line 412
    .line 413
    new-instance p2, Lxt2;

    .line 414
    .line 415
    invoke-direct {p2, p1}, Lxt2;-><init>(Lsy0;)V

    .line 416
    .line 417
    .line 418
    iput-object p2, p0, Lcom/swmansion/enriched/markdown/styles/StyleConfig;->tableHeaderTypeface$delegate:Lkotlin/Lazy;

    .line 419
    .line 420
    new-instance p1, Lbr2;

    .line 421
    .line 422
    const/16 p2, 0xc

    .line 423
    .line 424
    invoke-direct {p1, p0, p2}, Lbr2;-><init>(Lcom/swmansion/enriched/markdown/styles/StyleConfig;B)V

    .line 425
    .line 426
    .line 427
    new-instance p2, Lxt2;

    .line 428
    .line 429
    invoke-direct {p2, p1}, Lxt2;-><init>(Lsy0;)V

    .line 430
    .line 431
    .line 432
    iput-object p2, p0, Lcom/swmansion/enriched/markdown/styles/StyleConfig;->needsJustify$delegate:Lkotlin/Lazy;

    .line 433
    .line 434
    return-void
.end method

.method public static synthetic A(Lcom/swmansion/enriched/markdown/styles/StyleConfig;)Lcom/swmansion/enriched/markdown/styles/ParagraphStyle;
    .locals 0

    .line 1
    invoke-static {p0}, Lcom/swmansion/enriched/markdown/styles/StyleConfig;->paragraphStyleDefault_delegate$lambda$0(Lcom/swmansion/enriched/markdown/styles/StyleConfig;)Lcom/swmansion/enriched/markdown/styles/ParagraphStyle;

    .line 2
    .line 3
    .line 4
    move-result-object p0

    .line 5
    return-object p0
.end method

.method public static synthetic B(Lcom/swmansion/enriched/markdown/styles/StyleConfig;)Z
    .locals 0

    .line 1
    invoke-static {p0}, Lcom/swmansion/enriched/markdown/styles/StyleConfig;->needsJustify_delegate$lambda$0(Lcom/swmansion/enriched/markdown/styles/StyleConfig;)Z

    .line 2
    .line 3
    .line 4
    move-result p0

    .line 5
    return p0
.end method

.method public static synthetic C(Lcom/swmansion/enriched/markdown/styles/StyleConfig;)Lcom/swmansion/enriched/markdown/styles/SuperscriptStyle;
    .locals 0

    .line 1
    invoke-static {p0}, Lcom/swmansion/enriched/markdown/styles/StyleConfig;->superscriptStyle_delegate$lambda$0(Lcom/swmansion/enriched/markdown/styles/StyleConfig;)Lcom/swmansion/enriched/markdown/styles/SuperscriptStyle;

    .line 2
    .line 3
    .line 4
    move-result-object p0

    .line 5
    return-object p0
.end method

.method public static synthetic a(Lcom/swmansion/enriched/markdown/styles/StyleConfig;)Lcom/swmansion/enriched/markdown/styles/LinkStyle;
    .locals 0

    .line 1
    invoke-static {p0}, Lcom/swmansion/enriched/markdown/styles/StyleConfig;->linkStyle_delegate$lambda$0(Lcom/swmansion/enriched/markdown/styles/StyleConfig;)Lcom/swmansion/enriched/markdown/styles/LinkStyle;

    .line 2
    .line 3
    .line 4
    move-result-object p0

    .line 5
    return-object p0
.end method

.method public static synthetic b(Lcom/swmansion/enriched/markdown/styles/StyleConfig;)Z
    .locals 0

    .line 1
    invoke-static {p0}, Lcom/swmansion/enriched/markdown/styles/StyleConfig;->hasLinkPills_delegate$lambda$0(Lcom/swmansion/enriched/markdown/styles/StyleConfig;)Z

    .line 2
    .line 3
    .line 4
    move-result p0

    .line 5
    return p0
.end method

.method private static final blockquoteStyle_delegate$lambda$0(Lcom/swmansion/enriched/markdown/styles/StyleConfig;)Lcom/swmansion/enriched/markdown/styles/BlockquoteStyle;
    .locals 2

    .line 1
    iget-object v0, p0, Lcom/swmansion/enriched/markdown/styles/StyleConfig;->style:Lcom/facebook/react/bridge/ReadableMap;

    .line 2
    .line 3
    const-string v1, "blockquote"

    .line 4
    .line 5
    invoke-interface {v0, v1}, Lcom/facebook/react/bridge/ReadableMap;->getMap(Ljava/lang/String;)Lcom/facebook/react/bridge/ReadableMap;

    .line 6
    .line 7
    .line 8
    move-result-object v0

    .line 9
    if-eqz v0, :cond_0

    .line 10
    .line 11
    sget-object v1, Lcom/swmansion/enriched/markdown/styles/BlockquoteStyle;->Companion:Lcom/swmansion/enriched/markdown/styles/BlockquoteStyle$Companion;

    .line 12
    .line 13
    iget-object p0, p0, Lcom/swmansion/enriched/markdown/styles/StyleConfig;->styleParser:Lcom/swmansion/enriched/markdown/styles/StyleParser;

    .line 14
    .line 15
    invoke-virtual {v1, v0, p0}, Lcom/swmansion/enriched/markdown/styles/BlockquoteStyle$Companion;->fromReadableMap(Lcom/facebook/react/bridge/ReadableMap;Lcom/swmansion/enriched/markdown/styles/StyleParser;)Lcom/swmansion/enriched/markdown/styles/BlockquoteStyle;

    .line 16
    .line 17
    .line 18
    move-result-object p0

    .line 19
    return-object p0

    .line 20
    :cond_0
    const-string p0, "Blockquote style not found. JS should always provide defaults."

    .line 21
    .line 22
    invoke-static {p0}, Lkk;->h(Ljava/lang/String;)V

    .line 23
    .line 24
    .line 25
    const/4 p0, 0x0

    .line 26
    return-object p0
.end method

.method public static synthetic c(Lcom/swmansion/enriched/markdown/styles/StyleConfig;)Lcom/swmansion/enriched/markdown/styles/MathStyle;
    .locals 0

    .line 1
    invoke-static {p0}, Lcom/swmansion/enriched/markdown/styles/StyleConfig;->mathStyle_delegate$lambda$0(Lcom/swmansion/enriched/markdown/styles/StyleConfig;)Lcom/swmansion/enriched/markdown/styles/MathStyle;

    .line 2
    .line 3
    .line 4
    move-result-object p0

    .line 5
    return-object p0
.end method

.method private static final codeBlockStyle_delegate$lambda$0(Lcom/swmansion/enriched/markdown/styles/StyleConfig;)Lcom/swmansion/enriched/markdown/styles/CodeBlockStyle;
    .locals 2

    .line 1
    iget-object v0, p0, Lcom/swmansion/enriched/markdown/styles/StyleConfig;->style:Lcom/facebook/react/bridge/ReadableMap;

    .line 2
    .line 3
    const-string v1, "codeBlock"

    .line 4
    .line 5
    invoke-interface {v0, v1}, Lcom/facebook/react/bridge/ReadableMap;->getMap(Ljava/lang/String;)Lcom/facebook/react/bridge/ReadableMap;

    .line 6
    .line 7
    .line 8
    move-result-object v0

    .line 9
    if-eqz v0, :cond_0

    .line 10
    .line 11
    sget-object v1, Lcom/swmansion/enriched/markdown/styles/CodeBlockStyle;->Companion:Lcom/swmansion/enriched/markdown/styles/CodeBlockStyle$Companion;

    .line 12
    .line 13
    iget-object p0, p0, Lcom/swmansion/enriched/markdown/styles/StyleConfig;->styleParser:Lcom/swmansion/enriched/markdown/styles/StyleParser;

    .line 14
    .line 15
    invoke-virtual {v1, v0, p0}, Lcom/swmansion/enriched/markdown/styles/CodeBlockStyle$Companion;->fromReadableMap(Lcom/facebook/react/bridge/ReadableMap;Lcom/swmansion/enriched/markdown/styles/StyleParser;)Lcom/swmansion/enriched/markdown/styles/CodeBlockStyle;

    .line 16
    .line 17
    .line 18
    move-result-object p0

    .line 19
    return-object p0

    .line 20
    :cond_0
    const-string p0, "CodeBlock style not found. JS should always provide defaults."

    .line 21
    .line 22
    invoke-static {p0}, Lkk;->h(Ljava/lang/String;)V

    .line 23
    .line 24
    .line 25
    const/4 p0, 0x0

    .line 26
    return-object p0
.end method

.method private static final codeStyle_delegate$lambda$0(Lcom/swmansion/enriched/markdown/styles/StyleConfig;)Lcom/swmansion/enriched/markdown/styles/CodeStyle;
    .locals 2

    .line 1
    iget-object v0, p0, Lcom/swmansion/enriched/markdown/styles/StyleConfig;->style:Lcom/facebook/react/bridge/ReadableMap;

    .line 2
    .line 3
    const-string v1, "code"

    .line 4
    .line 5
    invoke-interface {v0, v1}, Lcom/facebook/react/bridge/ReadableMap;->getMap(Ljava/lang/String;)Lcom/facebook/react/bridge/ReadableMap;

    .line 6
    .line 7
    .line 8
    move-result-object v0

    .line 9
    if-eqz v0, :cond_0

    .line 10
    .line 11
    sget-object v1, Lcom/swmansion/enriched/markdown/styles/CodeStyle;->Companion:Lcom/swmansion/enriched/markdown/styles/CodeStyle$Companion;

    .line 12
    .line 13
    iget-object p0, p0, Lcom/swmansion/enriched/markdown/styles/StyleConfig;->styleParser:Lcom/swmansion/enriched/markdown/styles/StyleParser;

    .line 14
    .line 15
    invoke-virtual {v1, v0, p0}, Lcom/swmansion/enriched/markdown/styles/CodeStyle$Companion;->fromReadableMap(Lcom/facebook/react/bridge/ReadableMap;Lcom/swmansion/enriched/markdown/styles/StyleParser;)Lcom/swmansion/enriched/markdown/styles/CodeStyle;

    .line 16
    .line 17
    .line 18
    move-result-object p0

    .line 19
    return-object p0

    .line 20
    :cond_0
    const-string p0, "Code style not found. JS should always provide defaults."

    .line 21
    .line 22
    invoke-static {p0}, Lkk;->h(Ljava/lang/String;)V

    .line 23
    .line 24
    .line 25
    const/4 p0, 0x0

    .line 26
    return-object p0
.end method

.method public static synthetic d(Lcom/swmansion/enriched/markdown/styles/StyleConfig;)Lcom/swmansion/enriched/markdown/styles/ListStyle;
    .locals 0

    .line 1
    invoke-static {p0}, Lcom/swmansion/enriched/markdown/styles/StyleConfig;->listStyle_delegate$lambda$0(Lcom/swmansion/enriched/markdown/styles/StyleConfig;)Lcom/swmansion/enriched/markdown/styles/ListStyle;

    .line 2
    .line 3
    .line 4
    move-result-object p0

    .line 5
    return-object p0
.end method

.method public static synthetic e(Lcom/swmansion/enriched/markdown/styles/StyleConfig;)Lcom/swmansion/enriched/markdown/styles/HighlightStyle;
    .locals 0

    .line 1
    invoke-static {p0}, Lcom/swmansion/enriched/markdown/styles/StyleConfig;->highlightStyle_delegate$lambda$0(Lcom/swmansion/enriched/markdown/styles/StyleConfig;)Lcom/swmansion/enriched/markdown/styles/HighlightStyle;

    .line 2
    .line 3
    .line 4
    move-result-object p0

    .line 5
    return-object p0
.end method

.method private static final emphasisStyle_delegate$lambda$0(Lcom/swmansion/enriched/markdown/styles/StyleConfig;)Lcom/swmansion/enriched/markdown/styles/EmphasisStyle;
    .locals 2

    .line 1
    iget-object v0, p0, Lcom/swmansion/enriched/markdown/styles/StyleConfig;->style:Lcom/facebook/react/bridge/ReadableMap;

    .line 2
    .line 3
    const-string v1, "em"

    .line 4
    .line 5
    invoke-interface {v0, v1}, Lcom/facebook/react/bridge/ReadableMap;->getMap(Ljava/lang/String;)Lcom/facebook/react/bridge/ReadableMap;

    .line 6
    .line 7
    .line 8
    move-result-object v0

    .line 9
    if-eqz v0, :cond_0

    .line 10
    .line 11
    sget-object v1, Lcom/swmansion/enriched/markdown/styles/EmphasisStyle;->Companion:Lcom/swmansion/enriched/markdown/styles/EmphasisStyle$Companion;

    .line 12
    .line 13
    iget-object p0, p0, Lcom/swmansion/enriched/markdown/styles/StyleConfig;->styleParser:Lcom/swmansion/enriched/markdown/styles/StyleParser;

    .line 14
    .line 15
    invoke-virtual {v1, v0, p0}, Lcom/swmansion/enriched/markdown/styles/EmphasisStyle$Companion;->fromReadableMap(Lcom/facebook/react/bridge/ReadableMap;Lcom/swmansion/enriched/markdown/styles/StyleParser;)Lcom/swmansion/enriched/markdown/styles/EmphasisStyle;

    .line 16
    .line 17
    .line 18
    move-result-object p0

    .line 19
    return-object p0

    .line 20
    :cond_0
    const-string p0, "Emphasis style not found. JS should always provide defaults."

    .line 21
    .line 22
    invoke-static {p0}, Lkk;->h(Ljava/lang/String;)V

    .line 23
    .line 24
    .line 25
    const/4 p0, 0x0

    .line 26
    return-object p0
.end method

.method public static synthetic f(Lcom/swmansion/enriched/markdown/styles/StyleConfig;)Ljava/util/List;
    .locals 0

    .line 1
    invoke-static {p0}, Lcom/swmansion/enriched/markdown/styles/StyleConfig;->linkVariants_delegate$lambda$0(Lcom/swmansion/enriched/markdown/styles/StyleConfig;)Ljava/util/List;

    .line 2
    .line 3
    .line 4
    move-result-object p0

    .line 5
    return-object p0
.end method

.method public static synthetic g(Lcom/swmansion/enriched/markdown/styles/StyleConfig;)Lcom/swmansion/enriched/markdown/styles/TaskListStyle;
    .locals 0

    .line 1
    invoke-static {p0}, Lcom/swmansion/enriched/markdown/styles/StyleConfig;->taskListStyle_delegate$lambda$0(Lcom/swmansion/enriched/markdown/styles/StyleConfig;)Lcom/swmansion/enriched/markdown/styles/TaskListStyle;

    .line 2
    .line 3
    .line 4
    move-result-object p0

    .line 5
    return-object p0
.end method

.method private final getAssets()Landroid/content/res/AssetManager;
    .locals 0

    .line 1
    iget-object p0, p0, Lcom/swmansion/enriched/markdown/styles/StyleConfig;->assetManager:Landroid/content/res/AssetManager;

    .line 2
    .line 3
    return-object p0
.end method

.method private final getParagraphStyleDefault()Lcom/swmansion/enriched/markdown/styles/ParagraphStyle;
    .locals 0

    .line 1
    iget-object p0, p0, Lcom/swmansion/enriched/markdown/styles/StyleConfig;->paragraphStyleDefault$delegate:Lkotlin/Lazy;

    .line 2
    .line 3
    invoke-interface {p0}, Lkotlin/Lazy;->getValue()Ljava/lang/Object;

    .line 4
    .line 5
    .line 6
    move-result-object p0

    .line 7
    check-cast p0, Lcom/swmansion/enriched/markdown/styles/ParagraphStyle;

    .line 8
    .line 9
    return-object p0
.end method

.method public static synthetic h(Lcom/swmansion/enriched/markdown/styles/StyleConfig;)[Lcom/swmansion/enriched/markdown/styles/HeadingStyle;
    .locals 0

    .line 1
    invoke-static {p0}, Lcom/swmansion/enriched/markdown/styles/StyleConfig;->headingStyles_delegate$lambda$0(Lcom/swmansion/enriched/markdown/styles/StyleConfig;)[Lcom/swmansion/enriched/markdown/styles/HeadingStyle;

    .line 2
    .line 3
    .line 4
    move-result-object p0

    .line 5
    return-object p0
.end method

.method private static final hasLinkPills_delegate$lambda$0(Lcom/swmansion/enriched/markdown/styles/StyleConfig;)Z
    .locals 2

    .line 1
    invoke-virtual {p0}, Lcom/swmansion/enriched/markdown/styles/StyleConfig;->getLinkVariants()Ljava/util/List;

    .line 2
    .line 3
    .line 4
    move-result-object p0

    .line 5
    const/4 v0, 0x0

    .line 6
    if-eqz p0, :cond_0

    .line 7
    .line 8
    invoke-interface {p0}, Ljava/util/Collection;->isEmpty()Z

    .line 9
    .line 10
    .line 11
    move-result v1

    .line 12
    if-eqz v1, :cond_0

    .line 13
    .line 14
    return v0

    .line 15
    :cond_0
    invoke-interface {p0}, Ljava/lang/Iterable;->iterator()Ljava/util/Iterator;

    .line 16
    .line 17
    .line 18
    move-result-object p0

    .line 19
    :cond_1
    invoke-interface {p0}, Ljava/util/Iterator;->hasNext()Z

    .line 20
    .line 21
    .line 22
    move-result v1

    .line 23
    if-eqz v1, :cond_2

    .line 24
    .line 25
    invoke-interface {p0}, Ljava/util/Iterator;->next()Ljava/lang/Object;

    .line 26
    .line 27
    .line 28
    move-result-object v1

    .line 29
    check-cast v1, Lcom/swmansion/enriched/markdown/styles/LinkVariantEntry;

    .line 30
    .line 31
    invoke-virtual {v1}, Lcom/swmansion/enriched/markdown/styles/LinkVariantEntry;->getPill()Lcom/swmansion/enriched/markdown/styles/LinkPillStyle;

    .line 32
    .line 33
    .line 34
    move-result-object v1

    .line 35
    if-eqz v1, :cond_1

    .line 36
    .line 37
    const/4 p0, 0x1

    .line 38
    return p0

    .line 39
    :cond_2
    return v0
.end method

.method private static final headingStyles_delegate$lambda$0(Lcom/swmansion/enriched/markdown/styles/StyleConfig;)[Lcom/swmansion/enriched/markdown/styles/HeadingStyle;
    .locals 6

    .line 1
    const/4 v0, 0x7

    .line 2
    new-array v1, v0, [Lcom/swmansion/enriched/markdown/styles/HeadingStyle;

    .line 3
    .line 4
    const/4 v2, 0x0

    .line 5
    :goto_0
    if-ge v2, v0, :cond_2

    .line 6
    .line 7
    const/4 v3, 0x0

    .line 8
    if-eqz v2, :cond_0

    .line 9
    .line 10
    const-string v4, "h"

    .line 11
    .line 12
    invoke-static {v2, v4}, Lo50;->l(ILjava/lang/String;)Ljava/lang/String;

    .line 13
    .line 14
    .line 15
    move-result-object v4

    .line 16
    iget-object v5, p0, Lcom/swmansion/enriched/markdown/styles/StyleConfig;->style:Lcom/facebook/react/bridge/ReadableMap;

    .line 17
    .line 18
    invoke-interface {v5, v4}, Lcom/facebook/react/bridge/ReadableMap;->getMap(Ljava/lang/String;)Lcom/facebook/react/bridge/ReadableMap;

    .line 19
    .line 20
    .line 21
    move-result-object v5

    .line 22
    if-eqz v5, :cond_1

    .line 23
    .line 24
    sget-object v3, Lcom/swmansion/enriched/markdown/styles/HeadingStyle;->Companion:Lcom/swmansion/enriched/markdown/styles/HeadingStyle$Companion;

    .line 25
    .line 26
    iget-object v4, p0, Lcom/swmansion/enriched/markdown/styles/StyleConfig;->styleParser:Lcom/swmansion/enriched/markdown/styles/StyleParser;

    .line 27
    .line 28
    invoke-virtual {v3, v5, v4}, Lcom/swmansion/enriched/markdown/styles/HeadingStyle$Companion;->fromReadableMap(Lcom/facebook/react/bridge/ReadableMap;Lcom/swmansion/enriched/markdown/styles/StyleParser;)Lcom/swmansion/enriched/markdown/styles/HeadingStyle;

    .line 29
    .line 30
    .line 31
    move-result-object v3

    .line 32
    :cond_0
    aput-object v3, v1, v2

    .line 33
    .line 34
    add-int/lit8 v2, v2, 0x1

    .line 35
    .line 36
    goto :goto_0

    .line 37
    :cond_1
    const-string p0, "Style for "

    .line 38
    .line 39
    const-string v0, " not found. JS should always provide defaults."

    .line 40
    .line 41
    invoke-static {p0, v4, v0}, Lc70;->l(Ljava/lang/String;Ljava/lang/String;Ljava/lang/String;)Ljava/lang/String;

    .line 42
    .line 43
    .line 44
    move-result-object p0

    .line 45
    invoke-static {p0}, Lkk;->e(Ljava/lang/Object;)V

    .line 46
    .line 47
    .line 48
    return-object v3

    .line 49
    :cond_2
    return-object v1
.end method

.method private static final headingTypefaces_delegate$lambda$0(Lcom/swmansion/enriched/markdown/styles/StyleConfig;)[Landroid/graphics/Typeface;
    .locals 8

    .line 1
    const/4 v0, 0x7

    .line 2
    new-array v1, v0, [Landroid/graphics/Typeface;

    .line 3
    .line 4
    const/4 v2, 0x0

    .line 5
    :goto_0
    if-ge v2, v0, :cond_4

    .line 6
    .line 7
    const/4 v3, 0x0

    .line 8
    if-eqz v2, :cond_3

    .line 9
    .line 10
    invoke-virtual {p0}, Lcom/swmansion/enriched/markdown/styles/StyleConfig;->getHeadingStyles()[Lcom/swmansion/enriched/markdown/styles/HeadingStyle;

    .line 11
    .line 12
    .line 13
    move-result-object v4

    .line 14
    aget-object v4, v4, v2

    .line 15
    .line 16
    if-eqz v4, :cond_0

    .line 17
    .line 18
    invoke-virtual {v4}, Lcom/swmansion/enriched/markdown/styles/HeadingStyle;->getFontFamily()Ljava/lang/String;

    .line 19
    .line 20
    .line 21
    move-result-object v5

    .line 22
    if-eqz v5, :cond_0

    .line 23
    .line 24
    invoke-interface {v5}, Ljava/lang/CharSequence;->length()I

    .line 25
    .line 26
    .line 27
    move-result v6

    .line 28
    if-gtz v6, :cond_1

    .line 29
    .line 30
    :cond_0
    move-object v5, v3

    .line 31
    :cond_1
    if-eqz v4, :cond_2

    .line 32
    .line 33
    invoke-virtual {v4}, Lcom/swmansion/enriched/markdown/styles/HeadingStyle;->getFontWeight()Ljava/lang/String;

    .line 34
    .line 35
    .line 36
    move-result-object v4

    .line 37
    goto :goto_1

    .line 38
    :cond_2
    move-object v4, v3

    .line 39
    :goto_1
    invoke-static {v4}, Lcom/facebook/react/views/text/ReactTypefaceUtils;->parseFontWeight(Ljava/lang/String;)I

    .line 40
    .line 41
    .line 42
    move-result v4

    .line 43
    if-eqz v5, :cond_3

    .line 44
    .line 45
    invoke-direct {p0}, Lcom/swmansion/enriched/markdown/styles/StyleConfig;->getAssets()Landroid/content/res/AssetManager;

    .line 46
    .line 47
    .line 48
    move-result-object v6

    .line 49
    const/4 v7, -0x1

    .line 50
    invoke-static {v3, v7, v7, v5, v6}, Lcom/facebook/react/views/text/ReactTypefaceUtils;->applyStyles(Landroid/graphics/Typeface;IILjava/lang/String;Landroid/content/res/AssetManager;)Landroid/graphics/Typeface;

    .line 51
    .line 52
    .line 53
    move-result-object v5

    .line 54
    invoke-direct {p0}, Lcom/swmansion/enriched/markdown/styles/StyleConfig;->getAssets()Landroid/content/res/AssetManager;

    .line 55
    .line 56
    .line 57
    move-result-object v6

    .line 58
    invoke-static {v5, v7, v4, v3, v6}, Lcom/facebook/react/views/text/ReactTypefaceUtils;->applyStyles(Landroid/graphics/Typeface;IILjava/lang/String;Landroid/content/res/AssetManager;)Landroid/graphics/Typeface;

    .line 59
    .line 60
    .line 61
    move-result-object v3

    .line 62
    :cond_3
    aput-object v3, v1, v2

    .line 63
    .line 64
    add-int/lit8 v2, v2, 0x1

    .line 65
    .line 66
    goto :goto_0

    .line 67
    :cond_4
    return-object v1
.end method

.method private static final highlightStyle_delegate$lambda$0(Lcom/swmansion/enriched/markdown/styles/StyleConfig;)Lcom/swmansion/enriched/markdown/styles/HighlightStyle;
    .locals 2

    .line 1
    iget-object v0, p0, Lcom/swmansion/enriched/markdown/styles/StyleConfig;->style:Lcom/facebook/react/bridge/ReadableMap;

    .line 2
    .line 3
    const-string v1, "highlight"

    .line 4
    .line 5
    invoke-interface {v0, v1}, Lcom/facebook/react/bridge/ReadableMap;->getMap(Ljava/lang/String;)Lcom/facebook/react/bridge/ReadableMap;

    .line 6
    .line 7
    .line 8
    move-result-object v0

    .line 9
    if-eqz v0, :cond_0

    .line 10
    .line 11
    sget-object v1, Lcom/swmansion/enriched/markdown/styles/HighlightStyle;->Companion:Lcom/swmansion/enriched/markdown/styles/HighlightStyle$Companion;

    .line 12
    .line 13
    iget-object p0, p0, Lcom/swmansion/enriched/markdown/styles/StyleConfig;->styleParser:Lcom/swmansion/enriched/markdown/styles/StyleParser;

    .line 14
    .line 15
    invoke-virtual {v1, v0, p0}, Lcom/swmansion/enriched/markdown/styles/HighlightStyle$Companion;->fromReadableMap(Lcom/facebook/react/bridge/ReadableMap;Lcom/swmansion/enriched/markdown/styles/StyleParser;)Lcom/swmansion/enriched/markdown/styles/HighlightStyle;

    .line 16
    .line 17
    .line 18
    move-result-object p0

    .line 19
    return-object p0

    .line 20
    :cond_0
    const-string p0, "Highlight style not found. JS should always provide defaults."

    .line 21
    .line 22
    invoke-static {p0}, Lkk;->h(Ljava/lang/String;)V

    .line 23
    .line 24
    .line 25
    const/4 p0, 0x0

    .line 26
    return-object p0
.end method

.method public static synthetic i(Lcom/swmansion/enriched/markdown/styles/StyleConfig;)Lcom/swmansion/enriched/markdown/styles/CodeBlockStyle;
    .locals 0

    .line 1
    invoke-static {p0}, Lcom/swmansion/enriched/markdown/styles/StyleConfig;->codeBlockStyle_delegate$lambda$0(Lcom/swmansion/enriched/markdown/styles/StyleConfig;)Lcom/swmansion/enriched/markdown/styles/CodeBlockStyle;

    .line 2
    .line 3
    .line 4
    move-result-object p0

    .line 5
    return-object p0
.end method

.method private static final imageStyle_delegate$lambda$0(Lcom/swmansion/enriched/markdown/styles/StyleConfig;)Lcom/swmansion/enriched/markdown/styles/ImageStyle;
    .locals 2

    .line 1
    iget-object v0, p0, Lcom/swmansion/enriched/markdown/styles/StyleConfig;->style:Lcom/facebook/react/bridge/ReadableMap;

    .line 2
    .line 3
    const-string v1, "image"

    .line 4
    .line 5
    invoke-interface {v0, v1}, Lcom/facebook/react/bridge/ReadableMap;->getMap(Ljava/lang/String;)Lcom/facebook/react/bridge/ReadableMap;

    .line 6
    .line 7
    .line 8
    move-result-object v0

    .line 9
    if-eqz v0, :cond_0

    .line 10
    .line 11
    sget-object v1, Lcom/swmansion/enriched/markdown/styles/ImageStyle;->Companion:Lcom/swmansion/enriched/markdown/styles/ImageStyle$Companion;

    .line 12
    .line 13
    iget-object p0, p0, Lcom/swmansion/enriched/markdown/styles/StyleConfig;->styleParser:Lcom/swmansion/enriched/markdown/styles/StyleParser;

    .line 14
    .line 15
    invoke-virtual {v1, v0, p0}, Lcom/swmansion/enriched/markdown/styles/ImageStyle$Companion;->fromReadableMap(Lcom/facebook/react/bridge/ReadableMap;Lcom/swmansion/enriched/markdown/styles/StyleParser;)Lcom/swmansion/enriched/markdown/styles/ImageStyle;

    .line 16
    .line 17
    .line 18
    move-result-object p0

    .line 19
    return-object p0

    .line 20
    :cond_0
    const-string p0, "Image style not found. JS should always provide defaults."

    .line 21
    .line 22
    invoke-static {p0}, Lkk;->h(Ljava/lang/String;)V

    .line 23
    .line 24
    .line 25
    const/4 p0, 0x0

    .line 26
    return-object p0
.end method

.method private static final inlineImageStyle_delegate$lambda$0(Lcom/swmansion/enriched/markdown/styles/StyleConfig;)Lcom/swmansion/enriched/markdown/styles/InlineImageStyle;
    .locals 2

    .line 1
    iget-object v0, p0, Lcom/swmansion/enriched/markdown/styles/StyleConfig;->style:Lcom/facebook/react/bridge/ReadableMap;

    .line 2
    .line 3
    const-string v1, "inlineImage"

    .line 4
    .line 5
    invoke-interface {v0, v1}, Lcom/facebook/react/bridge/ReadableMap;->getMap(Ljava/lang/String;)Lcom/facebook/react/bridge/ReadableMap;

    .line 6
    .line 7
    .line 8
    move-result-object v0

    .line 9
    if-eqz v0, :cond_0

    .line 10
    .line 11
    sget-object v1, Lcom/swmansion/enriched/markdown/styles/InlineImageStyle;->Companion:Lcom/swmansion/enriched/markdown/styles/InlineImageStyle$Companion;

    .line 12
    .line 13
    iget-object p0, p0, Lcom/swmansion/enriched/markdown/styles/StyleConfig;->styleParser:Lcom/swmansion/enriched/markdown/styles/StyleParser;

    .line 14
    .line 15
    invoke-virtual {v1, v0, p0}, Lcom/swmansion/enriched/markdown/styles/InlineImageStyle$Companion;->fromReadableMap(Lcom/facebook/react/bridge/ReadableMap;Lcom/swmansion/enriched/markdown/styles/StyleParser;)Lcom/swmansion/enriched/markdown/styles/InlineImageStyle;

    .line 16
    .line 17
    .line 18
    move-result-object p0

    .line 19
    return-object p0

    .line 20
    :cond_0
    const-string p0, "InlineImage style not found. JS should always provide defaults."

    .line 21
    .line 22
    invoke-static {p0}, Lkk;->h(Ljava/lang/String;)V

    .line 23
    .line 24
    .line 25
    const/4 p0, 0x0

    .line 26
    return-object p0
.end method

.method private static final inlineMathStyle_delegate$lambda$0(Lcom/swmansion/enriched/markdown/styles/StyleConfig;)Lcom/swmansion/enriched/markdown/styles/InlineMathStyle;
    .locals 2

    .line 1
    iget-object v0, p0, Lcom/swmansion/enriched/markdown/styles/StyleConfig;->style:Lcom/facebook/react/bridge/ReadableMap;

    .line 2
    .line 3
    const-string v1, "inlineMath"

    .line 4
    .line 5
    invoke-interface {v0, v1}, Lcom/facebook/react/bridge/ReadableMap;->getMap(Ljava/lang/String;)Lcom/facebook/react/bridge/ReadableMap;

    .line 6
    .line 7
    .line 8
    move-result-object v0

    .line 9
    if-eqz v0, :cond_0

    .line 10
    .line 11
    sget-object v1, Lcom/swmansion/enriched/markdown/styles/InlineMathStyle;->Companion:Lcom/swmansion/enriched/markdown/styles/InlineMathStyle$Companion;

    .line 12
    .line 13
    iget-object p0, p0, Lcom/swmansion/enriched/markdown/styles/StyleConfig;->styleParser:Lcom/swmansion/enriched/markdown/styles/StyleParser;

    .line 14
    .line 15
    invoke-virtual {v1, v0, p0}, Lcom/swmansion/enriched/markdown/styles/InlineMathStyle$Companion;->fromReadableMap(Lcom/facebook/react/bridge/ReadableMap;Lcom/swmansion/enriched/markdown/styles/StyleParser;)Lcom/swmansion/enriched/markdown/styles/InlineMathStyle;

    .line 16
    .line 17
    .line 18
    move-result-object p0

    .line 19
    return-object p0

    .line 20
    :cond_0
    const-string p0, "InlineMath style not found. JS should always provide defaults."

    .line 21
    .line 22
    invoke-static {p0}, Lkk;->h(Ljava/lang/String;)V

    .line 23
    .line 24
    .line 25
    const/4 p0, 0x0

    .line 26
    return-object p0
.end method

.method public static synthetic j(Lcom/swmansion/enriched/markdown/styles/StyleConfig;)Landroid/graphics/Typeface;
    .locals 0

    .line 1
    invoke-static {p0}, Lcom/swmansion/enriched/markdown/styles/StyleConfig;->tableTypeface_delegate$lambda$0(Lcom/swmansion/enriched/markdown/styles/StyleConfig;)Landroid/graphics/Typeface;

    .line 2
    .line 3
    .line 4
    move-result-object p0

    .line 5
    return-object p0
.end method

.method public static synthetic k(Lcom/swmansion/enriched/markdown/styles/StyleConfig;)Landroid/graphics/Typeface;
    .locals 0

    .line 1
    invoke-static {p0}, Lcom/swmansion/enriched/markdown/styles/StyleConfig;->tableHeaderTypeface_delegate$lambda$0(Lcom/swmansion/enriched/markdown/styles/StyleConfig;)Landroid/graphics/Typeface;

    .line 2
    .line 3
    .line 4
    move-result-object p0

    .line 5
    return-object p0
.end method

.method public static synthetic l(Lcom/swmansion/enriched/markdown/styles/StyleConfig;)Lcom/swmansion/enriched/markdown/styles/ThematicBreakStyle;
    .locals 0

    .line 1
    invoke-static {p0}, Lcom/swmansion/enriched/markdown/styles/StyleConfig;->thematicBreakStyle_delegate$lambda$0(Lcom/swmansion/enriched/markdown/styles/StyleConfig;)Lcom/swmansion/enriched/markdown/styles/ThematicBreakStyle;

    .line 2
    .line 3
    .line 4
    move-result-object p0

    .line 5
    return-object p0
.end method

.method private static final linkStyle_delegate$lambda$0(Lcom/swmansion/enriched/markdown/styles/StyleConfig;)Lcom/swmansion/enriched/markdown/styles/LinkStyle;
    .locals 2

    .line 1
    iget-object v0, p0, Lcom/swmansion/enriched/markdown/styles/StyleConfig;->style:Lcom/facebook/react/bridge/ReadableMap;

    .line 2
    .line 3
    const-string v1, "link"

    .line 4
    .line 5
    invoke-interface {v0, v1}, Lcom/facebook/react/bridge/ReadableMap;->getMap(Ljava/lang/String;)Lcom/facebook/react/bridge/ReadableMap;

    .line 6
    .line 7
    .line 8
    move-result-object v0

    .line 9
    if-eqz v0, :cond_0

    .line 10
    .line 11
    sget-object v1, Lcom/swmansion/enriched/markdown/styles/LinkStyle;->Companion:Lcom/swmansion/enriched/markdown/styles/LinkStyle$Companion;

    .line 12
    .line 13
    iget-object p0, p0, Lcom/swmansion/enriched/markdown/styles/StyleConfig;->styleParser:Lcom/swmansion/enriched/markdown/styles/StyleParser;

    .line 14
    .line 15
    invoke-virtual {v1, v0, p0}, Lcom/swmansion/enriched/markdown/styles/LinkStyle$Companion;->fromReadableMap(Lcom/facebook/react/bridge/ReadableMap;Lcom/swmansion/enriched/markdown/styles/StyleParser;)Lcom/swmansion/enriched/markdown/styles/LinkStyle;

    .line 16
    .line 17
    .line 18
    move-result-object p0

    .line 19
    return-object p0

    .line 20
    :cond_0
    const-string p0, "Link style not found. JS should always provide defaults."

    .line 21
    .line 22
    invoke-static {p0}, Lkk;->h(Ljava/lang/String;)V

    .line 23
    .line 24
    .line 25
    const/4 p0, 0x0

    .line 26
    return-object p0
.end method

.method private static final linkVariants_delegate$lambda$0(Lcom/swmansion/enriched/markdown/styles/StyleConfig;)Ljava/util/List;
    .locals 6

    .line 1
    iget-object v0, p0, Lcom/swmansion/enriched/markdown/styles/StyleConfig;->style:Lcom/facebook/react/bridge/ReadableMap;

    .line 2
    .line 3
    const-string v1, "linkVariants"

    .line 4
    .line 5
    invoke-interface {v0, v1}, Lcom/facebook/react/bridge/ReadableMap;->getArray(Ljava/lang/String;)Lcom/facebook/react/bridge/ReadableArray;

    .line 6
    .line 7
    .line 8
    move-result-object v0

    .line 9
    if-nez v0, :cond_0

    .line 10
    .line 11
    sget-object p0, Lvk0;->W:Lvk0;

    .line 12
    .line 13
    return-object p0

    .line 14
    :cond_0
    const/4 v1, 0x0

    .line 15
    invoke-interface {v0}, Lcom/facebook/react/bridge/ReadableArray;->size()I

    .line 16
    .line 17
    .line 18
    move-result v2

    .line 19
    invoke-static {v1, v2}, Lhw3;->i(II)Lof1;

    .line 20
    .line 21
    .line 22
    move-result-object v1

    .line 23
    new-instance v2, Ljava/util/ArrayList;

    .line 24
    .line 25
    invoke-direct {v2}, Ljava/util/ArrayList;-><init>()V

    .line 26
    .line 27
    .line 28
    invoke-interface {v1}, Ljava/lang/Iterable;->iterator()Ljava/util/Iterator;

    .line 29
    .line 30
    .line 31
    move-result-object v1

    .line 32
    :cond_1
    :goto_0
    invoke-interface {v1}, Ljava/util/Iterator;->hasNext()Z

    .line 33
    .line 34
    .line 35
    move-result v3

    .line 36
    if-eqz v3, :cond_3

    .line 37
    .line 38
    move-object v3, v1

    .line 39
    check-cast v3, Lnf1;

    .line 40
    .line 41
    invoke-virtual {v3}, Lnf1;->nextInt()I

    .line 42
    .line 43
    .line 44
    move-result v3

    .line 45
    invoke-interface {v0, v3}, Lcom/facebook/react/bridge/ReadableArray;->getMap(I)Lcom/facebook/react/bridge/ReadableMap;

    .line 46
    .line 47
    .line 48
    move-result-object v3

    .line 49
    if-eqz v3, :cond_2

    .line 50
    .line 51
    sget-object v4, Lcom/swmansion/enriched/markdown/styles/LinkVariantEntry;->Companion:Lcom/swmansion/enriched/markdown/styles/LinkVariantEntry$Companion;

    .line 52
    .line 53
    iget-object v5, p0, Lcom/swmansion/enriched/markdown/styles/StyleConfig;->styleParser:Lcom/swmansion/enriched/markdown/styles/StyleParser;

    .line 54
    .line 55
    invoke-virtual {v4, v3, v5}, Lcom/swmansion/enriched/markdown/styles/LinkVariantEntry$Companion;->fromReadableMap(Lcom/facebook/react/bridge/ReadableMap;Lcom/swmansion/enriched/markdown/styles/StyleParser;)Lcom/swmansion/enriched/markdown/styles/LinkVariantEntry;

    .line 56
    .line 57
    .line 58
    move-result-object v3

    .line 59
    goto :goto_1

    .line 60
    :cond_2
    const/4 v3, 0x0

    .line 61
    :goto_1
    if-eqz v3, :cond_1

    .line 62
    .line 63
    invoke-interface {v2, v3}, Ljava/util/Collection;->add(Ljava/lang/Object;)Z

    .line 64
    .line 65
    .line 66
    goto :goto_0

    .line 67
    :cond_3
    return-object v2
.end method

.method private static final listStyle_delegate$lambda$0(Lcom/swmansion/enriched/markdown/styles/StyleConfig;)Lcom/swmansion/enriched/markdown/styles/ListStyle;
    .locals 2

    .line 1
    iget-object v0, p0, Lcom/swmansion/enriched/markdown/styles/StyleConfig;->style:Lcom/facebook/react/bridge/ReadableMap;

    .line 2
    .line 3
    const-string v1, "list"

    .line 4
    .line 5
    invoke-interface {v0, v1}, Lcom/facebook/react/bridge/ReadableMap;->getMap(Ljava/lang/String;)Lcom/facebook/react/bridge/ReadableMap;

    .line 6
    .line 7
    .line 8
    move-result-object v0

    .line 9
    if-eqz v0, :cond_0

    .line 10
    .line 11
    sget-object v1, Lcom/swmansion/enriched/markdown/styles/ListStyle;->Companion:Lcom/swmansion/enriched/markdown/styles/ListStyle$Companion;

    .line 12
    .line 13
    iget-object p0, p0, Lcom/swmansion/enriched/markdown/styles/StyleConfig;->styleParser:Lcom/swmansion/enriched/markdown/styles/StyleParser;

    .line 14
    .line 15
    invoke-virtual {v1, v0, p0}, Lcom/swmansion/enriched/markdown/styles/ListStyle$Companion;->fromReadableMap(Lcom/facebook/react/bridge/ReadableMap;Lcom/swmansion/enriched/markdown/styles/StyleParser;)Lcom/swmansion/enriched/markdown/styles/ListStyle;

    .line 16
    .line 17
    .line 18
    move-result-object p0

    .line 19
    return-object p0

    .line 20
    :cond_0
    const-string p0, "List style not found. JS should always provide defaults."

    .line 21
    .line 22
    invoke-static {p0}, Lkk;->h(Ljava/lang/String;)V

    .line 23
    .line 24
    .line 25
    const/4 p0, 0x0

    .line 26
    return-object p0
.end method

.method public static synthetic m(Lcom/swmansion/enriched/markdown/styles/StyleConfig;)Lcom/swmansion/enriched/markdown/styles/SpoilerStyle;
    .locals 0

    .line 1
    invoke-static {p0}, Lcom/swmansion/enriched/markdown/styles/StyleConfig;->spoilerStyle_delegate$lambda$0(Lcom/swmansion/enriched/markdown/styles/StyleConfig;)Lcom/swmansion/enriched/markdown/styles/SpoilerStyle;

    .line 2
    .line 3
    .line 4
    move-result-object p0

    .line 5
    return-object p0
.end method

.method private static final mathStyle_delegate$lambda$0(Lcom/swmansion/enriched/markdown/styles/StyleConfig;)Lcom/swmansion/enriched/markdown/styles/MathStyle;
    .locals 2

    .line 1
    iget-object v0, p0, Lcom/swmansion/enriched/markdown/styles/StyleConfig;->style:Lcom/facebook/react/bridge/ReadableMap;

    .line 2
    .line 3
    const-string v1, "math"

    .line 4
    .line 5
    invoke-interface {v0, v1}, Lcom/facebook/react/bridge/ReadableMap;->getMap(Ljava/lang/String;)Lcom/facebook/react/bridge/ReadableMap;

    .line 6
    .line 7
    .line 8
    move-result-object v0

    .line 9
    if-eqz v0, :cond_0

    .line 10
    .line 11
    sget-object v1, Lcom/swmansion/enriched/markdown/styles/MathStyle;->Companion:Lcom/swmansion/enriched/markdown/styles/MathStyle$Companion;

    .line 12
    .line 13
    iget-object p0, p0, Lcom/swmansion/enriched/markdown/styles/StyleConfig;->styleParser:Lcom/swmansion/enriched/markdown/styles/StyleParser;

    .line 14
    .line 15
    invoke-virtual {v1, v0, p0}, Lcom/swmansion/enriched/markdown/styles/MathStyle$Companion;->fromReadableMap(Lcom/facebook/react/bridge/ReadableMap;Lcom/swmansion/enriched/markdown/styles/StyleParser;)Lcom/swmansion/enriched/markdown/styles/MathStyle;

    .line 16
    .line 17
    .line 18
    move-result-object p0

    .line 19
    return-object p0

    .line 20
    :cond_0
    const-string p0, "Math style not found. JS should always provide defaults."

    .line 21
    .line 22
    invoke-static {p0}, Lkk;->h(Ljava/lang/String;)V

    .line 23
    .line 24
    .line 25
    const/4 p0, 0x0

    .line 26
    return-object p0
.end method

.method public static synthetic n(Lcom/swmansion/enriched/markdown/styles/StyleConfig;)Lcom/swmansion/enriched/markdown/styles/CodeStyle;
    .locals 0

    .line 1
    invoke-static {p0}, Lcom/swmansion/enriched/markdown/styles/StyleConfig;->codeStyle_delegate$lambda$0(Lcom/swmansion/enriched/markdown/styles/StyleConfig;)Lcom/swmansion/enriched/markdown/styles/CodeStyle;

    .line 2
    .line 3
    .line 4
    move-result-object p0

    .line 5
    return-object p0
.end method

.method private static final needsJustify_delegate$lambda$0(Lcom/swmansion/enriched/markdown/styles/StyleConfig;)Z
    .locals 4

    .line 1
    invoke-virtual {p0}, Lcom/swmansion/enriched/markdown/styles/StyleConfig;->getParagraphStyle()Lcom/swmansion/enriched/markdown/styles/ParagraphStyle;

    .line 2
    .line 3
    .line 4
    move-result-object v0

    .line 5
    invoke-virtual {v0}, Lcom/swmansion/enriched/markdown/styles/ParagraphStyle;->getTextAlign()Lcom/swmansion/enriched/markdown/styles/TextAlignment;

    .line 6
    .line 7
    .line 8
    move-result-object v0

    .line 9
    invoke-virtual {v0}, Lcom/swmansion/enriched/markdown/styles/TextAlignment;->getNeedsJustify()Z

    .line 10
    .line 11
    .line 12
    move-result v0

    .line 13
    if-nez v0, :cond_2

    .line 14
    .line 15
    invoke-virtual {p0}, Lcom/swmansion/enriched/markdown/styles/StyleConfig;->getHeadingStyles()[Lcom/swmansion/enriched/markdown/styles/HeadingStyle;

    .line 16
    .line 17
    .line 18
    move-result-object p0

    .line 19
    invoke-static {p0}, Lbb;->t([Ljava/lang/Object;)Ljava/util/ArrayList;

    .line 20
    .line 21
    .line 22
    move-result-object p0

    .line 23
    invoke-virtual {p0}, Ljava/util/ArrayList;->isEmpty()Z

    .line 24
    .line 25
    .line 26
    move-result v0

    .line 27
    const/4 v1, 0x0

    .line 28
    if-nez v0, :cond_1

    .line 29
    .line 30
    invoke-virtual {p0}, Ljava/util/ArrayList;->size()I

    .line 31
    .line 32
    .line 33
    move-result v0

    .line 34
    move v2, v1

    .line 35
    :cond_0
    if-ge v2, v0, :cond_1

    .line 36
    .line 37
    invoke-virtual {p0, v2}, Ljava/util/ArrayList;->get(I)Ljava/lang/Object;

    .line 38
    .line 39
    .line 40
    move-result-object v3

    .line 41
    add-int/lit8 v2, v2, 0x1

    .line 42
    .line 43
    check-cast v3, Lcom/swmansion/enriched/markdown/styles/HeadingStyle;

    .line 44
    .line 45
    invoke-virtual {v3}, Lcom/swmansion/enriched/markdown/styles/HeadingStyle;->getTextAlign()Lcom/swmansion/enriched/markdown/styles/TextAlignment;

    .line 46
    .line 47
    .line 48
    move-result-object v3

    .line 49
    invoke-virtual {v3}, Lcom/swmansion/enriched/markdown/styles/TextAlignment;->getNeedsJustify()Z

    .line 50
    .line 51
    .line 52
    move-result v3

    .line 53
    if-eqz v3, :cond_0

    .line 54
    .line 55
    goto :goto_0

    .line 56
    :cond_1
    return v1

    .line 57
    :cond_2
    :goto_0
    const/4 p0, 0x1

    .line 58
    return p0
.end method

.method public static synthetic o(Lcom/swmansion/enriched/markdown/styles/StyleConfig;)Lcom/swmansion/enriched/markdown/styles/BlockquoteStyle;
    .locals 0

    .line 1
    invoke-static {p0}, Lcom/swmansion/enriched/markdown/styles/StyleConfig;->blockquoteStyle_delegate$lambda$0(Lcom/swmansion/enriched/markdown/styles/StyleConfig;)Lcom/swmansion/enriched/markdown/styles/BlockquoteStyle;

    .line 2
    .line 3
    .line 4
    move-result-object p0

    .line 5
    return-object p0
.end method

.method public static synthetic p(Lcom/swmansion/enriched/markdown/styles/StyleConfig;)Lcom/swmansion/enriched/markdown/styles/InlineMathStyle;
    .locals 0

    .line 1
    invoke-static {p0}, Lcom/swmansion/enriched/markdown/styles/StyleConfig;->inlineMathStyle_delegate$lambda$0(Lcom/swmansion/enriched/markdown/styles/StyleConfig;)Lcom/swmansion/enriched/markdown/styles/InlineMathStyle;

    .line 2
    .line 3
    .line 4
    move-result-object p0

    .line 5
    return-object p0
.end method

.method private static final paragraphStyleDefault_delegate$lambda$0(Lcom/swmansion/enriched/markdown/styles/StyleConfig;)Lcom/swmansion/enriched/markdown/styles/ParagraphStyle;
    .locals 2

    .line 1
    iget-object v0, p0, Lcom/swmansion/enriched/markdown/styles/StyleConfig;->style:Lcom/facebook/react/bridge/ReadableMap;

    .line 2
    .line 3
    const-string v1, "paragraph"

    .line 4
    .line 5
    invoke-interface {v0, v1}, Lcom/facebook/react/bridge/ReadableMap;->getMap(Ljava/lang/String;)Lcom/facebook/react/bridge/ReadableMap;

    .line 6
    .line 7
    .line 8
    move-result-object v0

    .line 9
    if-eqz v0, :cond_0

    .line 10
    .line 11
    sget-object v1, Lcom/swmansion/enriched/markdown/styles/ParagraphStyle;->Companion:Lcom/swmansion/enriched/markdown/styles/ParagraphStyle$Companion;

    .line 12
    .line 13
    iget-object p0, p0, Lcom/swmansion/enriched/markdown/styles/StyleConfig;->styleParser:Lcom/swmansion/enriched/markdown/styles/StyleParser;

    .line 14
    .line 15
    invoke-virtual {v1, v0, p0}, Lcom/swmansion/enriched/markdown/styles/ParagraphStyle$Companion;->fromReadableMap(Lcom/facebook/react/bridge/ReadableMap;Lcom/swmansion/enriched/markdown/styles/StyleParser;)Lcom/swmansion/enriched/markdown/styles/ParagraphStyle;

    .line 16
    .line 17
    .line 18
    move-result-object p0

    .line 19
    return-object p0

    .line 20
    :cond_0
    const-string p0, "Paragraph style not found. JS should always provide defaults."

    .line 21
    .line 22
    invoke-static {p0}, Lkk;->h(Ljava/lang/String;)V

    .line 23
    .line 24
    .line 25
    const/4 p0, 0x0

    .line 26
    return-object p0
.end method

.method public static synthetic q(Lcom/swmansion/enriched/markdown/styles/StyleConfig;)Lcom/swmansion/enriched/markdown/styles/VideoStyle;
    .locals 0

    .line 1
    invoke-static {p0}, Lcom/swmansion/enriched/markdown/styles/StyleConfig;->videoStyle_delegate$lambda$0(Lcom/swmansion/enriched/markdown/styles/StyleConfig;)Lcom/swmansion/enriched/markdown/styles/VideoStyle;

    .line 2
    .line 3
    .line 4
    move-result-object p0

    .line 5
    return-object p0
.end method

.method public static synthetic r(Lcom/swmansion/enriched/markdown/styles/StyleConfig;)Lcom/swmansion/enriched/markdown/styles/UnderlineStyle;
    .locals 0

    .line 1
    invoke-static {p0}, Lcom/swmansion/enriched/markdown/styles/StyleConfig;->underlineStyle_delegate$lambda$0(Lcom/swmansion/enriched/markdown/styles/StyleConfig;)Lcom/swmansion/enriched/markdown/styles/UnderlineStyle;

    .line 2
    .line 3
    .line 4
    move-result-object p0

    .line 5
    return-object p0
.end method

.method public static synthetic s(Lcom/swmansion/enriched/markdown/styles/StyleConfig;)Lcom/swmansion/enriched/markdown/styles/SubscriptStyle;
    .locals 0

    .line 1
    invoke-static {p0}, Lcom/swmansion/enriched/markdown/styles/StyleConfig;->subscriptStyle_delegate$lambda$0(Lcom/swmansion/enriched/markdown/styles/StyleConfig;)Lcom/swmansion/enriched/markdown/styles/SubscriptStyle;

    .line 2
    .line 3
    .line 4
    move-result-object p0

    .line 5
    return-object p0
.end method

.method private static final spoilerStyle_delegate$lambda$0(Lcom/swmansion/enriched/markdown/styles/StyleConfig;)Lcom/swmansion/enriched/markdown/styles/SpoilerStyle;
    .locals 2

    .line 1
    iget-object v0, p0, Lcom/swmansion/enriched/markdown/styles/StyleConfig;->style:Lcom/facebook/react/bridge/ReadableMap;

    .line 2
    .line 3
    const-string v1, "spoiler"

    .line 4
    .line 5
    invoke-interface {v0, v1}, Lcom/facebook/react/bridge/ReadableMap;->getMap(Ljava/lang/String;)Lcom/facebook/react/bridge/ReadableMap;

    .line 6
    .line 7
    .line 8
    move-result-object v0

    .line 9
    if-eqz v0, :cond_0

    .line 10
    .line 11
    sget-object v1, Lcom/swmansion/enriched/markdown/styles/SpoilerStyle;->Companion:Lcom/swmansion/enriched/markdown/styles/SpoilerStyle$Companion;

    .line 12
    .line 13
    iget-object p0, p0, Lcom/swmansion/enriched/markdown/styles/StyleConfig;->styleParser:Lcom/swmansion/enriched/markdown/styles/StyleParser;

    .line 14
    .line 15
    invoke-virtual {v1, v0, p0}, Lcom/swmansion/enriched/markdown/styles/SpoilerStyle$Companion;->fromReadableMap(Lcom/facebook/react/bridge/ReadableMap;Lcom/swmansion/enriched/markdown/styles/StyleParser;)Lcom/swmansion/enriched/markdown/styles/SpoilerStyle;

    .line 16
    .line 17
    .line 18
    move-result-object p0

    .line 19
    return-object p0

    .line 20
    :cond_0
    const-string p0, "Spoiler style not found. JS should always provide defaults."

    .line 21
    .line 22
    invoke-static {p0}, Lkk;->h(Ljava/lang/String;)V

    .line 23
    .line 24
    .line 25
    const/4 p0, 0x0

    .line 26
    return-object p0
.end method

.method private static final strikethroughStyle_delegate$lambda$0(Lcom/swmansion/enriched/markdown/styles/StyleConfig;)Lcom/swmansion/enriched/markdown/styles/StrikethroughStyle;
    .locals 2

    .line 1
    iget-object v0, p0, Lcom/swmansion/enriched/markdown/styles/StyleConfig;->style:Lcom/facebook/react/bridge/ReadableMap;

    .line 2
    .line 3
    const-string v1, "strikethrough"

    .line 4
    .line 5
    invoke-interface {v0, v1}, Lcom/facebook/react/bridge/ReadableMap;->getMap(Ljava/lang/String;)Lcom/facebook/react/bridge/ReadableMap;

    .line 6
    .line 7
    .line 8
    move-result-object v0

    .line 9
    if-eqz v0, :cond_0

    .line 10
    .line 11
    sget-object v1, Lcom/swmansion/enriched/markdown/styles/StrikethroughStyle;->Companion:Lcom/swmansion/enriched/markdown/styles/StrikethroughStyle$Companion;

    .line 12
    .line 13
    iget-object p0, p0, Lcom/swmansion/enriched/markdown/styles/StyleConfig;->styleParser:Lcom/swmansion/enriched/markdown/styles/StyleParser;

    .line 14
    .line 15
    invoke-virtual {v1, v0, p0}, Lcom/swmansion/enriched/markdown/styles/StrikethroughStyle$Companion;->fromReadableMap(Lcom/facebook/react/bridge/ReadableMap;Lcom/swmansion/enriched/markdown/styles/StyleParser;)Lcom/swmansion/enriched/markdown/styles/StrikethroughStyle;

    .line 16
    .line 17
    .line 18
    move-result-object p0

    .line 19
    return-object p0

    .line 20
    :cond_0
    const-string p0, "Strikethrough style not found. JS should always provide defaults."

    .line 21
    .line 22
    invoke-static {p0}, Lkk;->h(Ljava/lang/String;)V

    .line 23
    .line 24
    .line 25
    const/4 p0, 0x0

    .line 26
    return-object p0
.end method

.method private static final strongStyle_delegate$lambda$0(Lcom/swmansion/enriched/markdown/styles/StyleConfig;)Lcom/swmansion/enriched/markdown/styles/StrongStyle;
    .locals 2

    .line 1
    iget-object v0, p0, Lcom/swmansion/enriched/markdown/styles/StyleConfig;->style:Lcom/facebook/react/bridge/ReadableMap;

    .line 2
    .line 3
    const-string v1, "strong"

    .line 4
    .line 5
    invoke-interface {v0, v1}, Lcom/facebook/react/bridge/ReadableMap;->getMap(Ljava/lang/String;)Lcom/facebook/react/bridge/ReadableMap;

    .line 6
    .line 7
    .line 8
    move-result-object v0

    .line 9
    if-eqz v0, :cond_0

    .line 10
    .line 11
    sget-object v1, Lcom/swmansion/enriched/markdown/styles/StrongStyle;->Companion:Lcom/swmansion/enriched/markdown/styles/StrongStyle$Companion;

    .line 12
    .line 13
    iget-object p0, p0, Lcom/swmansion/enriched/markdown/styles/StyleConfig;->styleParser:Lcom/swmansion/enriched/markdown/styles/StyleParser;

    .line 14
    .line 15
    invoke-virtual {v1, v0, p0}, Lcom/swmansion/enriched/markdown/styles/StrongStyle$Companion;->fromReadableMap(Lcom/facebook/react/bridge/ReadableMap;Lcom/swmansion/enriched/markdown/styles/StyleParser;)Lcom/swmansion/enriched/markdown/styles/StrongStyle;

    .line 16
    .line 17
    .line 18
    move-result-object p0

    .line 19
    return-object p0

    .line 20
    :cond_0
    const-string p0, "Strong style not found. JS should always provide defaults."

    .line 21
    .line 22
    invoke-static {p0}, Lkk;->h(Ljava/lang/String;)V

    .line 23
    .line 24
    .line 25
    const/4 p0, 0x0

    .line 26
    return-object p0
.end method

.method private static final subscriptStyle_delegate$lambda$0(Lcom/swmansion/enriched/markdown/styles/StyleConfig;)Lcom/swmansion/enriched/markdown/styles/SubscriptStyle;
    .locals 1

    .line 1
    iget-object p0, p0, Lcom/swmansion/enriched/markdown/styles/StyleConfig;->style:Lcom/facebook/react/bridge/ReadableMap;

    .line 2
    .line 3
    const-string v0, "subscript"

    .line 4
    .line 5
    invoke-interface {p0, v0}, Lcom/facebook/react/bridge/ReadableMap;->getMap(Ljava/lang/String;)Lcom/facebook/react/bridge/ReadableMap;

    .line 6
    .line 7
    .line 8
    move-result-object p0

    .line 9
    if-eqz p0, :cond_0

    .line 10
    .line 11
    sget-object v0, Lcom/swmansion/enriched/markdown/styles/SubscriptStyle;->Companion:Lcom/swmansion/enriched/markdown/styles/SubscriptStyle$Companion;

    .line 12
    .line 13
    invoke-virtual {v0, p0}, Lcom/swmansion/enriched/markdown/styles/SubscriptStyle$Companion;->fromReadableMap(Lcom/facebook/react/bridge/ReadableMap;)Lcom/swmansion/enriched/markdown/styles/SubscriptStyle;

    .line 14
    .line 15
    .line 16
    move-result-object p0

    .line 17
    return-object p0

    .line 18
    :cond_0
    const-string p0, "Subscript style not found. JS should always provide defaults."

    .line 19
    .line 20
    invoke-static {p0}, Lkk;->h(Ljava/lang/String;)V

    .line 21
    .line 22
    .line 23
    const/4 p0, 0x0

    .line 24
    return-object p0
.end method

.method private static final superscriptStyle_delegate$lambda$0(Lcom/swmansion/enriched/markdown/styles/StyleConfig;)Lcom/swmansion/enriched/markdown/styles/SuperscriptStyle;
    .locals 1

    .line 1
    iget-object p0, p0, Lcom/swmansion/enriched/markdown/styles/StyleConfig;->style:Lcom/facebook/react/bridge/ReadableMap;

    .line 2
    .line 3
    const-string v0, "superscript"

    .line 4
    .line 5
    invoke-interface {p0, v0}, Lcom/facebook/react/bridge/ReadableMap;->getMap(Ljava/lang/String;)Lcom/facebook/react/bridge/ReadableMap;

    .line 6
    .line 7
    .line 8
    move-result-object p0

    .line 9
    if-eqz p0, :cond_0

    .line 10
    .line 11
    sget-object v0, Lcom/swmansion/enriched/markdown/styles/SuperscriptStyle;->Companion:Lcom/swmansion/enriched/markdown/styles/SuperscriptStyle$Companion;

    .line 12
    .line 13
    invoke-virtual {v0, p0}, Lcom/swmansion/enriched/markdown/styles/SuperscriptStyle$Companion;->fromReadableMap(Lcom/facebook/react/bridge/ReadableMap;)Lcom/swmansion/enriched/markdown/styles/SuperscriptStyle;

    .line 14
    .line 15
    .line 16
    move-result-object p0

    .line 17
    return-object p0

    .line 18
    :cond_0
    const-string p0, "Superscript style not found. JS should always provide defaults."

    .line 19
    .line 20
    invoke-static {p0}, Lkk;->h(Ljava/lang/String;)V

    .line 21
    .line 22
    .line 23
    const/4 p0, 0x0

    .line 24
    return-object p0
.end method

.method public static synthetic t(Lcom/swmansion/enriched/markdown/styles/StyleConfig;)Lcom/swmansion/enriched/markdown/styles/StrongStyle;
    .locals 0

    .line 1
    invoke-static {p0}, Lcom/swmansion/enriched/markdown/styles/StyleConfig;->strongStyle_delegate$lambda$0(Lcom/swmansion/enriched/markdown/styles/StyleConfig;)Lcom/swmansion/enriched/markdown/styles/StrongStyle;

    .line 2
    .line 3
    .line 4
    move-result-object p0

    .line 5
    return-object p0
.end method

.method private static final tableHeaderTypeface_delegate$lambda$0(Lcom/swmansion/enriched/markdown/styles/StyleConfig;)Landroid/graphics/Typeface;
    .locals 4

    .line 1
    invoke-virtual {p0}, Lcom/swmansion/enriched/markdown/styles/StyleConfig;->getTableStyle()Lcom/swmansion/enriched/markdown/styles/TableStyle;

    .line 2
    .line 3
    .line 4
    move-result-object v0

    .line 5
    invoke-virtual {v0}, Lcom/swmansion/enriched/markdown/styles/TableStyle;->getHeaderFontFamily()Ljava/lang/String;

    .line 6
    .line 7
    .line 8
    move-result-object v0

    .line 9
    invoke-interface {v0}, Ljava/lang/CharSequence;->length()I

    .line 10
    .line 11
    .line 12
    move-result v1

    .line 13
    const/4 v2, 0x0

    .line 14
    if-gtz v1, :cond_0

    .line 15
    .line 16
    move-object v0, v2

    .line 17
    :cond_0
    invoke-virtual {p0}, Lcom/swmansion/enriched/markdown/styles/StyleConfig;->getTableStyle()Lcom/swmansion/enriched/markdown/styles/TableStyle;

    .line 18
    .line 19
    .line 20
    move-result-object v1

    .line 21
    invoke-virtual {v1}, Lcom/swmansion/enriched/markdown/styles/TableStyle;->getFontFamily()Ljava/lang/String;

    .line 22
    .line 23
    .line 24
    move-result-object v1

    .line 25
    invoke-interface {v1}, Ljava/lang/CharSequence;->length()I

    .line 26
    .line 27
    .line 28
    move-result v3

    .line 29
    if-gtz v3, :cond_1

    .line 30
    .line 31
    move-object v1, v2

    .line 32
    :cond_1
    const/4 v3, -0x1

    .line 33
    if-eqz v0, :cond_2

    .line 34
    .line 35
    const-string v1, "normal"

    .line 36
    .line 37
    invoke-static {v1}, Lcom/facebook/react/views/text/ReactTypefaceUtils;->parseFontWeight(Ljava/lang/String;)I

    .line 38
    .line 39
    .line 40
    move-result v1

    .line 41
    invoke-direct {p0}, Lcom/swmansion/enriched/markdown/styles/StyleConfig;->getAssets()Landroid/content/res/AssetManager;

    .line 42
    .line 43
    .line 44
    move-result-object p0

    .line 45
    invoke-static {v2, v3, v1, v0, p0}, Lcom/facebook/react/views/text/ReactTypefaceUtils;->applyStyles(Landroid/graphics/Typeface;IILjava/lang/String;Landroid/content/res/AssetManager;)Landroid/graphics/Typeface;

    .line 46
    .line 47
    .line 48
    move-result-object p0

    .line 49
    return-object p0

    .line 50
    :cond_2
    if-eqz v1, :cond_3

    .line 51
    .line 52
    const-string v0, "bold"

    .line 53
    .line 54
    invoke-static {v0}, Lcom/facebook/react/views/text/ReactTypefaceUtils;->parseFontWeight(Ljava/lang/String;)I

    .line 55
    .line 56
    .line 57
    move-result v0

    .line 58
    invoke-direct {p0}, Lcom/swmansion/enriched/markdown/styles/StyleConfig;->getAssets()Landroid/content/res/AssetManager;

    .line 59
    .line 60
    .line 61
    move-result-object p0

    .line 62
    invoke-static {v2, v3, v0, v1, p0}, Lcom/facebook/react/views/text/ReactTypefaceUtils;->applyStyles(Landroid/graphics/Typeface;IILjava/lang/String;Landroid/content/res/AssetManager;)Landroid/graphics/Typeface;

    .line 63
    .line 64
    .line 65
    move-result-object p0

    .line 66
    return-object p0

    .line 67
    :cond_3
    sget-object p0, Landroid/graphics/Typeface;->DEFAULT_BOLD:Landroid/graphics/Typeface;

    .line 68
    .line 69
    return-object p0
.end method

.method private static final tableStyle_delegate$lambda$0(Lcom/swmansion/enriched/markdown/styles/StyleConfig;)Lcom/swmansion/enriched/markdown/styles/TableStyle;
    .locals 2

    .line 1
    iget-object v0, p0, Lcom/swmansion/enriched/markdown/styles/StyleConfig;->style:Lcom/facebook/react/bridge/ReadableMap;

    .line 2
    .line 3
    const-string v1, "table"

    .line 4
    .line 5
    invoke-interface {v0, v1}, Lcom/facebook/react/bridge/ReadableMap;->getMap(Ljava/lang/String;)Lcom/facebook/react/bridge/ReadableMap;

    .line 6
    .line 7
    .line 8
    move-result-object v0

    .line 9
    if-eqz v0, :cond_0

    .line 10
    .line 11
    sget-object v1, Lcom/swmansion/enriched/markdown/styles/TableStyle;->Companion:Lcom/swmansion/enriched/markdown/styles/TableStyle$Companion;

    .line 12
    .line 13
    iget-object p0, p0, Lcom/swmansion/enriched/markdown/styles/StyleConfig;->styleParser:Lcom/swmansion/enriched/markdown/styles/StyleParser;

    .line 14
    .line 15
    invoke-virtual {v1, v0, p0}, Lcom/swmansion/enriched/markdown/styles/TableStyle$Companion;->fromReadableMap(Lcom/facebook/react/bridge/ReadableMap;Lcom/swmansion/enriched/markdown/styles/StyleParser;)Lcom/swmansion/enriched/markdown/styles/TableStyle;

    .line 16
    .line 17
    .line 18
    move-result-object p0

    .line 19
    return-object p0

    .line 20
    :cond_0
    const-string p0, "Table style not found. JS should always provide defaults."

    .line 21
    .line 22
    invoke-static {p0}, Lkk;->h(Ljava/lang/String;)V

    .line 23
    .line 24
    .line 25
    const/4 p0, 0x0

    .line 26
    return-object p0
.end method

.method private static final tableTypeface_delegate$lambda$0(Lcom/swmansion/enriched/markdown/styles/StyleConfig;)Landroid/graphics/Typeface;
    .locals 4

    .line 1
    invoke-virtual {p0}, Lcom/swmansion/enriched/markdown/styles/StyleConfig;->getTableStyle()Lcom/swmansion/enriched/markdown/styles/TableStyle;

    .line 2
    .line 3
    .line 4
    move-result-object v0

    .line 5
    invoke-virtual {v0}, Lcom/swmansion/enriched/markdown/styles/TableStyle;->getFontFamily()Ljava/lang/String;

    .line 6
    .line 7
    .line 8
    move-result-object v0

    .line 9
    invoke-interface {v0}, Ljava/lang/CharSequence;->length()I

    .line 10
    .line 11
    .line 12
    move-result v1

    .line 13
    const/4 v2, 0x0

    .line 14
    if-gtz v1, :cond_0

    .line 15
    .line 16
    move-object v0, v2

    .line 17
    :cond_0
    invoke-virtual {p0}, Lcom/swmansion/enriched/markdown/styles/StyleConfig;->getTableStyle()Lcom/swmansion/enriched/markdown/styles/TableStyle;

    .line 18
    .line 19
    .line 20
    move-result-object v1

    .line 21
    invoke-virtual {v1}, Lcom/swmansion/enriched/markdown/styles/TableStyle;->getFontWeight()Ljava/lang/String;

    .line 22
    .line 23
    .line 24
    move-result-object v1

    .line 25
    invoke-static {v1}, Lcom/facebook/react/views/text/ReactTypefaceUtils;->parseFontWeight(Ljava/lang/String;)I

    .line 26
    .line 27
    .line 28
    move-result v1

    .line 29
    if-eqz v0, :cond_1

    .line 30
    .line 31
    const/4 v3, -0x1

    .line 32
    invoke-direct {p0}, Lcom/swmansion/enriched/markdown/styles/StyleConfig;->getAssets()Landroid/content/res/AssetManager;

    .line 33
    .line 34
    .line 35
    move-result-object p0

    .line 36
    invoke-static {v2, v3, v1, v0, p0}, Lcom/facebook/react/views/text/ReactTypefaceUtils;->applyStyles(Landroid/graphics/Typeface;IILjava/lang/String;Landroid/content/res/AssetManager;)Landroid/graphics/Typeface;

    .line 37
    .line 38
    .line 39
    move-result-object p0

    .line 40
    return-object p0

    .line 41
    :cond_1
    return-object v2
.end method

.method private static final taskListStyle_delegate$lambda$0(Lcom/swmansion/enriched/markdown/styles/StyleConfig;)Lcom/swmansion/enriched/markdown/styles/TaskListStyle;
    .locals 2

    .line 1
    iget-object v0, p0, Lcom/swmansion/enriched/markdown/styles/StyleConfig;->style:Lcom/facebook/react/bridge/ReadableMap;

    .line 2
    .line 3
    const-string v1, "taskList"

    .line 4
    .line 5
    invoke-interface {v0, v1}, Lcom/facebook/react/bridge/ReadableMap;->getMap(Ljava/lang/String;)Lcom/facebook/react/bridge/ReadableMap;

    .line 6
    .line 7
    .line 8
    move-result-object v0

    .line 9
    if-eqz v0, :cond_0

    .line 10
    .line 11
    sget-object v1, Lcom/swmansion/enriched/markdown/styles/TaskListStyle;->Companion:Lcom/swmansion/enriched/markdown/styles/TaskListStyle$Companion;

    .line 12
    .line 13
    iget-object p0, p0, Lcom/swmansion/enriched/markdown/styles/StyleConfig;->styleParser:Lcom/swmansion/enriched/markdown/styles/StyleParser;

    .line 14
    .line 15
    invoke-virtual {v1, v0, p0}, Lcom/swmansion/enriched/markdown/styles/TaskListStyle$Companion;->fromReadableMap(Lcom/facebook/react/bridge/ReadableMap;Lcom/swmansion/enriched/markdown/styles/StyleParser;)Lcom/swmansion/enriched/markdown/styles/TaskListStyle;

    .line 16
    .line 17
    .line 18
    move-result-object p0

    .line 19
    return-object p0

    .line 20
    :cond_0
    const-string p0, "TaskList style not found. JS should always provide defaults."

    .line 21
    .line 22
    invoke-static {p0}, Lkk;->h(Ljava/lang/String;)V

    .line 23
    .line 24
    .line 25
    const/4 p0, 0x0

    .line 26
    return-object p0
.end method

.method private static final thematicBreakStyle_delegate$lambda$0(Lcom/swmansion/enriched/markdown/styles/StyleConfig;)Lcom/swmansion/enriched/markdown/styles/ThematicBreakStyle;
    .locals 2

    .line 1
    iget-object v0, p0, Lcom/swmansion/enriched/markdown/styles/StyleConfig;->style:Lcom/facebook/react/bridge/ReadableMap;

    .line 2
    .line 3
    const-string v1, "thematicBreak"

    .line 4
    .line 5
    invoke-interface {v0, v1}, Lcom/facebook/react/bridge/ReadableMap;->getMap(Ljava/lang/String;)Lcom/facebook/react/bridge/ReadableMap;

    .line 6
    .line 7
    .line 8
    move-result-object v0

    .line 9
    if-eqz v0, :cond_0

    .line 10
    .line 11
    sget-object v1, Lcom/swmansion/enriched/markdown/styles/ThematicBreakStyle;->Companion:Lcom/swmansion/enriched/markdown/styles/ThematicBreakStyle$Companion;

    .line 12
    .line 13
    iget-object p0, p0, Lcom/swmansion/enriched/markdown/styles/StyleConfig;->styleParser:Lcom/swmansion/enriched/markdown/styles/StyleParser;

    .line 14
    .line 15
    invoke-virtual {v1, v0, p0}, Lcom/swmansion/enriched/markdown/styles/ThematicBreakStyle$Companion;->fromReadableMap(Lcom/facebook/react/bridge/ReadableMap;Lcom/swmansion/enriched/markdown/styles/StyleParser;)Lcom/swmansion/enriched/markdown/styles/ThematicBreakStyle;

    .line 16
    .line 17
    .line 18
    move-result-object p0

    .line 19
    return-object p0

    .line 20
    :cond_0
    const-string p0, "ThematicBreak style not found. JS should always provide defaults."

    .line 21
    .line 22
    invoke-static {p0}, Lkk;->h(Ljava/lang/String;)V

    .line 23
    .line 24
    .line 25
    const/4 p0, 0x0

    .line 26
    return-object p0
.end method

.method public static synthetic u(Lcom/swmansion/enriched/markdown/styles/StyleConfig;)[Landroid/graphics/Typeface;
    .locals 0

    .line 1
    invoke-static {p0}, Lcom/swmansion/enriched/markdown/styles/StyleConfig;->headingTypefaces_delegate$lambda$0(Lcom/swmansion/enriched/markdown/styles/StyleConfig;)[Landroid/graphics/Typeface;

    .line 2
    .line 3
    .line 4
    move-result-object p0

    .line 5
    return-object p0
.end method

.method private static final underlineStyle_delegate$lambda$0(Lcom/swmansion/enriched/markdown/styles/StyleConfig;)Lcom/swmansion/enriched/markdown/styles/UnderlineStyle;
    .locals 2

    .line 1
    iget-object v0, p0, Lcom/swmansion/enriched/markdown/styles/StyleConfig;->style:Lcom/facebook/react/bridge/ReadableMap;

    .line 2
    .line 3
    const-string v1, "underline"

    .line 4
    .line 5
    invoke-interface {v0, v1}, Lcom/facebook/react/bridge/ReadableMap;->getMap(Ljava/lang/String;)Lcom/facebook/react/bridge/ReadableMap;

    .line 6
    .line 7
    .line 8
    move-result-object v0

    .line 9
    if-eqz v0, :cond_0

    .line 10
    .line 11
    sget-object v1, Lcom/swmansion/enriched/markdown/styles/UnderlineStyle;->Companion:Lcom/swmansion/enriched/markdown/styles/UnderlineStyle$Companion;

    .line 12
    .line 13
    iget-object p0, p0, Lcom/swmansion/enriched/markdown/styles/StyleConfig;->styleParser:Lcom/swmansion/enriched/markdown/styles/StyleParser;

    .line 14
    .line 15
    invoke-virtual {v1, v0, p0}, Lcom/swmansion/enriched/markdown/styles/UnderlineStyle$Companion;->fromReadableMap(Lcom/facebook/react/bridge/ReadableMap;Lcom/swmansion/enriched/markdown/styles/StyleParser;)Lcom/swmansion/enriched/markdown/styles/UnderlineStyle;

    .line 16
    .line 17
    .line 18
    move-result-object p0

    .line 19
    return-object p0

    .line 20
    :cond_0
    const-string p0, "Underline style not found. JS should always provide defaults."

    .line 21
    .line 22
    invoke-static {p0}, Lkk;->h(Ljava/lang/String;)V

    .line 23
    .line 24
    .line 25
    const/4 p0, 0x0

    .line 26
    return-object p0
.end method

.method public static synthetic v(Lcom/swmansion/enriched/markdown/styles/StyleConfig;)Lcom/swmansion/enriched/markdown/styles/ImageStyle;
    .locals 0

    .line 1
    invoke-static {p0}, Lcom/swmansion/enriched/markdown/styles/StyleConfig;->imageStyle_delegate$lambda$0(Lcom/swmansion/enriched/markdown/styles/StyleConfig;)Lcom/swmansion/enriched/markdown/styles/ImageStyle;

    .line 2
    .line 3
    .line 4
    move-result-object p0

    .line 5
    return-object p0
.end method

.method private static final videoStyle_delegate$lambda$0(Lcom/swmansion/enriched/markdown/styles/StyleConfig;)Lcom/swmansion/enriched/markdown/styles/VideoStyle;
    .locals 2

    .line 1
    iget-object v0, p0, Lcom/swmansion/enriched/markdown/styles/StyleConfig;->style:Lcom/facebook/react/bridge/ReadableMap;

    .line 2
    .line 3
    const-string v1, "video"

    .line 4
    .line 5
    invoke-interface {v0, v1}, Lcom/facebook/react/bridge/ReadableMap;->getMap(Ljava/lang/String;)Lcom/facebook/react/bridge/ReadableMap;

    .line 6
    .line 7
    .line 8
    move-result-object v0

    .line 9
    if-eqz v0, :cond_0

    .line 10
    .line 11
    sget-object v1, Lcom/swmansion/enriched/markdown/styles/VideoStyle;->Companion:Lcom/swmansion/enriched/markdown/styles/VideoStyle$Companion;

    .line 12
    .line 13
    iget-object p0, p0, Lcom/swmansion/enriched/markdown/styles/StyleConfig;->styleParser:Lcom/swmansion/enriched/markdown/styles/StyleParser;

    .line 14
    .line 15
    invoke-virtual {v1, v0, p0}, Lcom/swmansion/enriched/markdown/styles/VideoStyle$Companion;->fromReadableMap(Lcom/facebook/react/bridge/ReadableMap;Lcom/swmansion/enriched/markdown/styles/StyleParser;)Lcom/swmansion/enriched/markdown/styles/VideoStyle;

    .line 16
    .line 17
    .line 18
    move-result-object p0

    .line 19
    return-object p0

    .line 20
    :cond_0
    const-string p0, "Video style not found. JS should always provide defaults."

    .line 21
    .line 22
    invoke-static {p0}, Lkk;->h(Ljava/lang/String;)V

    .line 23
    .line 24
    .line 25
    const/4 p0, 0x0

    .line 26
    return-object p0
.end method

.method public static synthetic w(Lcom/swmansion/enriched/markdown/styles/StyleConfig;)Lcom/swmansion/enriched/markdown/styles/StrikethroughStyle;
    .locals 0

    .line 1
    invoke-static {p0}, Lcom/swmansion/enriched/markdown/styles/StyleConfig;->strikethroughStyle_delegate$lambda$0(Lcom/swmansion/enriched/markdown/styles/StyleConfig;)Lcom/swmansion/enriched/markdown/styles/StrikethroughStyle;

    .line 2
    .line 3
    .line 4
    move-result-object p0

    .line 5
    return-object p0
.end method

.method public static synthetic x(Lcom/swmansion/enriched/markdown/styles/StyleConfig;)Lcom/swmansion/enriched/markdown/styles/InlineImageStyle;
    .locals 0

    .line 1
    invoke-static {p0}, Lcom/swmansion/enriched/markdown/styles/StyleConfig;->inlineImageStyle_delegate$lambda$0(Lcom/swmansion/enriched/markdown/styles/StyleConfig;)Lcom/swmansion/enriched/markdown/styles/InlineImageStyle;

    .line 2
    .line 3
    .line 4
    move-result-object p0

    .line 5
    return-object p0
.end method

.method public static synthetic y(Lcom/swmansion/enriched/markdown/styles/StyleConfig;)Lcom/swmansion/enriched/markdown/styles/TableStyle;
    .locals 0

    .line 1
    invoke-static {p0}, Lcom/swmansion/enriched/markdown/styles/StyleConfig;->tableStyle_delegate$lambda$0(Lcom/swmansion/enriched/markdown/styles/StyleConfig;)Lcom/swmansion/enriched/markdown/styles/TableStyle;

    .line 2
    .line 3
    .line 4
    move-result-object p0

    .line 5
    return-object p0
.end method

.method public static synthetic z(Lcom/swmansion/enriched/markdown/styles/StyleConfig;)Lcom/swmansion/enriched/markdown/styles/EmphasisStyle;
    .locals 0

    .line 1
    invoke-static {p0}, Lcom/swmansion/enriched/markdown/styles/StyleConfig;->emphasisStyle_delegate$lambda$0(Lcom/swmansion/enriched/markdown/styles/StyleConfig;)Lcom/swmansion/enriched/markdown/styles/EmphasisStyle;

    .line 2
    .line 3
    .line 4
    move-result-object p0

    .line 5
    return-object p0
.end method


# virtual methods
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
    instance-of v1, p1, Lcom/swmansion/enriched/markdown/styles/StyleConfig;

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
    invoke-virtual {p0}, Lcom/swmansion/enriched/markdown/styles/StyleConfig;->getParagraphStyle()Lcom/swmansion/enriched/markdown/styles/ParagraphStyle;

    .line 12
    .line 13
    .line 14
    move-result-object v1

    .line 15
    check-cast p1, Lcom/swmansion/enriched/markdown/styles/StyleConfig;

    .line 16
    .line 17
    invoke-virtual {p1}, Lcom/swmansion/enriched/markdown/styles/StyleConfig;->getParagraphStyle()Lcom/swmansion/enriched/markdown/styles/ParagraphStyle;

    .line 18
    .line 19
    .line 20
    move-result-object v3

    .line 21
    invoke-static {v1, v3}, Lag1;->b(Ljava/lang/Object;Ljava/lang/Object;)Z

    .line 22
    .line 23
    .line 24
    move-result v1

    .line 25
    if-eqz v1, :cond_2

    .line 26
    .line 27
    invoke-virtual {p0}, Lcom/swmansion/enriched/markdown/styles/StyleConfig;->getHeadingStyles()[Lcom/swmansion/enriched/markdown/styles/HeadingStyle;

    .line 28
    .line 29
    .line 30
    move-result-object v1

    .line 31
    invoke-virtual {p1}, Lcom/swmansion/enriched/markdown/styles/StyleConfig;->getHeadingStyles()[Lcom/swmansion/enriched/markdown/styles/HeadingStyle;

    .line 32
    .line 33
    .line 34
    move-result-object v3

    .line 35
    invoke-static {v1, v3}, Ljava/util/Arrays;->equals([Ljava/lang/Object;[Ljava/lang/Object;)Z

    .line 36
    .line 37
    .line 38
    move-result v1

    .line 39
    if-eqz v1, :cond_2

    .line 40
    .line 41
    invoke-virtual {p0}, Lcom/swmansion/enriched/markdown/styles/StyleConfig;->getLinkStyle()Lcom/swmansion/enriched/markdown/styles/LinkStyle;

    .line 42
    .line 43
    .line 44
    move-result-object v1

    .line 45
    invoke-virtual {p1}, Lcom/swmansion/enriched/markdown/styles/StyleConfig;->getLinkStyle()Lcom/swmansion/enriched/markdown/styles/LinkStyle;

    .line 46
    .line 47
    .line 48
    move-result-object v3

    .line 49
    invoke-static {v1, v3}, Lag1;->b(Ljava/lang/Object;Ljava/lang/Object;)Z

    .line 50
    .line 51
    .line 52
    move-result v1

    .line 53
    if-eqz v1, :cond_2

    .line 54
    .line 55
    invoke-virtual {p0}, Lcom/swmansion/enriched/markdown/styles/StyleConfig;->getLinkVariants()Ljava/util/List;

    .line 56
    .line 57
    .line 58
    move-result-object v1

    .line 59
    invoke-virtual {p1}, Lcom/swmansion/enriched/markdown/styles/StyleConfig;->getLinkVariants()Ljava/util/List;

    .line 60
    .line 61
    .line 62
    move-result-object v3

    .line 63
    invoke-static {v1, v3}, Lag1;->b(Ljava/lang/Object;Ljava/lang/Object;)Z

    .line 64
    .line 65
    .line 66
    move-result v1

    .line 67
    if-eqz v1, :cond_2

    .line 68
    .line 69
    invoke-virtual {p0}, Lcom/swmansion/enriched/markdown/styles/StyleConfig;->getStrongStyle()Lcom/swmansion/enriched/markdown/styles/StrongStyle;

    .line 70
    .line 71
    .line 72
    move-result-object v1

    .line 73
    invoke-virtual {p1}, Lcom/swmansion/enriched/markdown/styles/StyleConfig;->getStrongStyle()Lcom/swmansion/enriched/markdown/styles/StrongStyle;

    .line 74
    .line 75
    .line 76
    move-result-object v3

    .line 77
    invoke-static {v1, v3}, Lag1;->b(Ljava/lang/Object;Ljava/lang/Object;)Z

    .line 78
    .line 79
    .line 80
    move-result v1

    .line 81
    if-eqz v1, :cond_2

    .line 82
    .line 83
    invoke-virtual {p0}, Lcom/swmansion/enriched/markdown/styles/StyleConfig;->getEmphasisStyle()Lcom/swmansion/enriched/markdown/styles/EmphasisStyle;

    .line 84
    .line 85
    .line 86
    move-result-object v1

    .line 87
    invoke-virtual {p1}, Lcom/swmansion/enriched/markdown/styles/StyleConfig;->getEmphasisStyle()Lcom/swmansion/enriched/markdown/styles/EmphasisStyle;

    .line 88
    .line 89
    .line 90
    move-result-object v3

    .line 91
    invoke-static {v1, v3}, Lag1;->b(Ljava/lang/Object;Ljava/lang/Object;)Z

    .line 92
    .line 93
    .line 94
    move-result v1

    .line 95
    if-eqz v1, :cond_2

    .line 96
    .line 97
    invoke-virtual {p0}, Lcom/swmansion/enriched/markdown/styles/StyleConfig;->getStrikethroughStyle()Lcom/swmansion/enriched/markdown/styles/StrikethroughStyle;

    .line 98
    .line 99
    .line 100
    move-result-object v1

    .line 101
    invoke-virtual {p1}, Lcom/swmansion/enriched/markdown/styles/StyleConfig;->getStrikethroughStyle()Lcom/swmansion/enriched/markdown/styles/StrikethroughStyle;

    .line 102
    .line 103
    .line 104
    move-result-object v3

    .line 105
    invoke-static {v1, v3}, Lag1;->b(Ljava/lang/Object;Ljava/lang/Object;)Z

    .line 106
    .line 107
    .line 108
    move-result v1

    .line 109
    if-eqz v1, :cond_2

    .line 110
    .line 111
    invoke-virtual {p0}, Lcom/swmansion/enriched/markdown/styles/StyleConfig;->getUnderlineStyle()Lcom/swmansion/enriched/markdown/styles/UnderlineStyle;

    .line 112
    .line 113
    .line 114
    move-result-object v1

    .line 115
    invoke-virtual {p1}, Lcom/swmansion/enriched/markdown/styles/StyleConfig;->getUnderlineStyle()Lcom/swmansion/enriched/markdown/styles/UnderlineStyle;

    .line 116
    .line 117
    .line 118
    move-result-object v3

    .line 119
    invoke-static {v1, v3}, Lag1;->b(Ljava/lang/Object;Ljava/lang/Object;)Z

    .line 120
    .line 121
    .line 122
    move-result v1

    .line 123
    if-eqz v1, :cond_2

    .line 124
    .line 125
    invoke-virtual {p0}, Lcom/swmansion/enriched/markdown/styles/StyleConfig;->getCodeStyle()Lcom/swmansion/enriched/markdown/styles/CodeStyle;

    .line 126
    .line 127
    .line 128
    move-result-object v1

    .line 129
    invoke-virtual {p1}, Lcom/swmansion/enriched/markdown/styles/StyleConfig;->getCodeStyle()Lcom/swmansion/enriched/markdown/styles/CodeStyle;

    .line 130
    .line 131
    .line 132
    move-result-object v3

    .line 133
    invoke-static {v1, v3}, Lag1;->b(Ljava/lang/Object;Ljava/lang/Object;)Z

    .line 134
    .line 135
    .line 136
    move-result v1

    .line 137
    if-eqz v1, :cond_2

    .line 138
    .line 139
    invoke-virtual {p0}, Lcom/swmansion/enriched/markdown/styles/StyleConfig;->getImageStyle()Lcom/swmansion/enriched/markdown/styles/ImageStyle;

    .line 140
    .line 141
    .line 142
    move-result-object v1

    .line 143
    invoke-virtual {p1}, Lcom/swmansion/enriched/markdown/styles/StyleConfig;->getImageStyle()Lcom/swmansion/enriched/markdown/styles/ImageStyle;

    .line 144
    .line 145
    .line 146
    move-result-object v3

    .line 147
    invoke-static {v1, v3}, Lag1;->b(Ljava/lang/Object;Ljava/lang/Object;)Z

    .line 148
    .line 149
    .line 150
    move-result v1

    .line 151
    if-eqz v1, :cond_2

    .line 152
    .line 153
    invoke-virtual {p0}, Lcom/swmansion/enriched/markdown/styles/StyleConfig;->getVideoStyle()Lcom/swmansion/enriched/markdown/styles/VideoStyle;

    .line 154
    .line 155
    .line 156
    move-result-object v1

    .line 157
    invoke-virtual {p1}, Lcom/swmansion/enriched/markdown/styles/StyleConfig;->getVideoStyle()Lcom/swmansion/enriched/markdown/styles/VideoStyle;

    .line 158
    .line 159
    .line 160
    move-result-object v3

    .line 161
    invoke-static {v1, v3}, Lag1;->b(Ljava/lang/Object;Ljava/lang/Object;)Z

    .line 162
    .line 163
    .line 164
    move-result v1

    .line 165
    if-eqz v1, :cond_2

    .line 166
    .line 167
    invoke-virtual {p0}, Lcom/swmansion/enriched/markdown/styles/StyleConfig;->getInlineImageStyle()Lcom/swmansion/enriched/markdown/styles/InlineImageStyle;

    .line 168
    .line 169
    .line 170
    move-result-object v1

    .line 171
    invoke-virtual {p1}, Lcom/swmansion/enriched/markdown/styles/StyleConfig;->getInlineImageStyle()Lcom/swmansion/enriched/markdown/styles/InlineImageStyle;

    .line 172
    .line 173
    .line 174
    move-result-object v3

    .line 175
    invoke-static {v1, v3}, Lag1;->b(Ljava/lang/Object;Ljava/lang/Object;)Z

    .line 176
    .line 177
    .line 178
    move-result v1

    .line 179
    if-eqz v1, :cond_2

    .line 180
    .line 181
    invoke-virtual {p0}, Lcom/swmansion/enriched/markdown/styles/StyleConfig;->getBlockquoteStyle()Lcom/swmansion/enriched/markdown/styles/BlockquoteStyle;

    .line 182
    .line 183
    .line 184
    move-result-object v1

    .line 185
    invoke-virtual {p1}, Lcom/swmansion/enriched/markdown/styles/StyleConfig;->getBlockquoteStyle()Lcom/swmansion/enriched/markdown/styles/BlockquoteStyle;

    .line 186
    .line 187
    .line 188
    move-result-object v3

    .line 189
    invoke-static {v1, v3}, Lag1;->b(Ljava/lang/Object;Ljava/lang/Object;)Z

    .line 190
    .line 191
    .line 192
    move-result v1

    .line 193
    if-eqz v1, :cond_2

    .line 194
    .line 195
    invoke-virtual {p0}, Lcom/swmansion/enriched/markdown/styles/StyleConfig;->getListStyle()Lcom/swmansion/enriched/markdown/styles/ListStyle;

    .line 196
    .line 197
    .line 198
    move-result-object v1

    .line 199
    invoke-virtual {p1}, Lcom/swmansion/enriched/markdown/styles/StyleConfig;->getListStyle()Lcom/swmansion/enriched/markdown/styles/ListStyle;

    .line 200
    .line 201
    .line 202
    move-result-object v3

    .line 203
    invoke-static {v1, v3}, Lag1;->b(Ljava/lang/Object;Ljava/lang/Object;)Z

    .line 204
    .line 205
    .line 206
    move-result v1

    .line 207
    if-eqz v1, :cond_2

    .line 208
    .line 209
    invoke-virtual {p0}, Lcom/swmansion/enriched/markdown/styles/StyleConfig;->getCodeBlockStyle()Lcom/swmansion/enriched/markdown/styles/CodeBlockStyle;

    .line 210
    .line 211
    .line 212
    move-result-object v1

    .line 213
    invoke-virtual {p1}, Lcom/swmansion/enriched/markdown/styles/StyleConfig;->getCodeBlockStyle()Lcom/swmansion/enriched/markdown/styles/CodeBlockStyle;

    .line 214
    .line 215
    .line 216
    move-result-object v3

    .line 217
    invoke-static {v1, v3}, Lag1;->b(Ljava/lang/Object;Ljava/lang/Object;)Z

    .line 218
    .line 219
    .line 220
    move-result v1

    .line 221
    if-eqz v1, :cond_2

    .line 222
    .line 223
    invoke-virtual {p0}, Lcom/swmansion/enriched/markdown/styles/StyleConfig;->getThematicBreakStyle()Lcom/swmansion/enriched/markdown/styles/ThematicBreakStyle;

    .line 224
    .line 225
    .line 226
    move-result-object v1

    .line 227
    invoke-virtual {p1}, Lcom/swmansion/enriched/markdown/styles/StyleConfig;->getThematicBreakStyle()Lcom/swmansion/enriched/markdown/styles/ThematicBreakStyle;

    .line 228
    .line 229
    .line 230
    move-result-object v3

    .line 231
    invoke-static {v1, v3}, Lag1;->b(Ljava/lang/Object;Ljava/lang/Object;)Z

    .line 232
    .line 233
    .line 234
    move-result v1

    .line 235
    if-eqz v1, :cond_2

    .line 236
    .line 237
    invoke-virtual {p0}, Lcom/swmansion/enriched/markdown/styles/StyleConfig;->getTableStyle()Lcom/swmansion/enriched/markdown/styles/TableStyle;

    .line 238
    .line 239
    .line 240
    move-result-object v1

    .line 241
    invoke-virtual {p1}, Lcom/swmansion/enriched/markdown/styles/StyleConfig;->getTableStyle()Lcom/swmansion/enriched/markdown/styles/TableStyle;

    .line 242
    .line 243
    .line 244
    move-result-object v3

    .line 245
    invoke-static {v1, v3}, Lag1;->b(Ljava/lang/Object;Ljava/lang/Object;)Z

    .line 246
    .line 247
    .line 248
    move-result v1

    .line 249
    if-eqz v1, :cond_2

    .line 250
    .line 251
    invoke-virtual {p0}, Lcom/swmansion/enriched/markdown/styles/StyleConfig;->getTaskListStyle()Lcom/swmansion/enriched/markdown/styles/TaskListStyle;

    .line 252
    .line 253
    .line 254
    move-result-object v1

    .line 255
    invoke-virtual {p1}, Lcom/swmansion/enriched/markdown/styles/StyleConfig;->getTaskListStyle()Lcom/swmansion/enriched/markdown/styles/TaskListStyle;

    .line 256
    .line 257
    .line 258
    move-result-object v3

    .line 259
    invoke-static {v1, v3}, Lag1;->b(Ljava/lang/Object;Ljava/lang/Object;)Z

    .line 260
    .line 261
    .line 262
    move-result v1

    .line 263
    if-eqz v1, :cond_2

    .line 264
    .line 265
    invoke-virtual {p0}, Lcom/swmansion/enriched/markdown/styles/StyleConfig;->getMathStyle()Lcom/swmansion/enriched/markdown/styles/MathStyle;

    .line 266
    .line 267
    .line 268
    move-result-object v1

    .line 269
    invoke-virtual {p1}, Lcom/swmansion/enriched/markdown/styles/StyleConfig;->getMathStyle()Lcom/swmansion/enriched/markdown/styles/MathStyle;

    .line 270
    .line 271
    .line 272
    move-result-object v3

    .line 273
    invoke-static {v1, v3}, Lag1;->b(Ljava/lang/Object;Ljava/lang/Object;)Z

    .line 274
    .line 275
    .line 276
    move-result v1

    .line 277
    if-eqz v1, :cond_2

    .line 278
    .line 279
    invoke-virtual {p0}, Lcom/swmansion/enriched/markdown/styles/StyleConfig;->getInlineMathStyle()Lcom/swmansion/enriched/markdown/styles/InlineMathStyle;

    .line 280
    .line 281
    .line 282
    move-result-object v1

    .line 283
    invoke-virtual {p1}, Lcom/swmansion/enriched/markdown/styles/StyleConfig;->getInlineMathStyle()Lcom/swmansion/enriched/markdown/styles/InlineMathStyle;

    .line 284
    .line 285
    .line 286
    move-result-object v3

    .line 287
    invoke-static {v1, v3}, Lag1;->b(Ljava/lang/Object;Ljava/lang/Object;)Z

    .line 288
    .line 289
    .line 290
    move-result v1

    .line 291
    if-eqz v1, :cond_2

    .line 292
    .line 293
    invoke-virtual {p0}, Lcom/swmansion/enriched/markdown/styles/StyleConfig;->getSpoilerStyle()Lcom/swmansion/enriched/markdown/styles/SpoilerStyle;

    .line 294
    .line 295
    .line 296
    move-result-object v1

    .line 297
    invoke-virtual {p1}, Lcom/swmansion/enriched/markdown/styles/StyleConfig;->getSpoilerStyle()Lcom/swmansion/enriched/markdown/styles/SpoilerStyle;

    .line 298
    .line 299
    .line 300
    move-result-object v3

    .line 301
    invoke-static {v1, v3}, Lag1;->b(Ljava/lang/Object;Ljava/lang/Object;)Z

    .line 302
    .line 303
    .line 304
    move-result v1

    .line 305
    if-eqz v1, :cond_2

    .line 306
    .line 307
    invoke-virtual {p0}, Lcom/swmansion/enriched/markdown/styles/StyleConfig;->getSuperscriptStyle()Lcom/swmansion/enriched/markdown/styles/SuperscriptStyle;

    .line 308
    .line 309
    .line 310
    move-result-object v1

    .line 311
    invoke-virtual {p1}, Lcom/swmansion/enriched/markdown/styles/StyleConfig;->getSuperscriptStyle()Lcom/swmansion/enriched/markdown/styles/SuperscriptStyle;

    .line 312
    .line 313
    .line 314
    move-result-object v3

    .line 315
    invoke-static {v1, v3}, Lag1;->b(Ljava/lang/Object;Ljava/lang/Object;)Z

    .line 316
    .line 317
    .line 318
    move-result v1

    .line 319
    if-eqz v1, :cond_2

    .line 320
    .line 321
    invoke-virtual {p0}, Lcom/swmansion/enriched/markdown/styles/StyleConfig;->getSubscriptStyle()Lcom/swmansion/enriched/markdown/styles/SubscriptStyle;

    .line 322
    .line 323
    .line 324
    move-result-object v1

    .line 325
    invoke-virtual {p1}, Lcom/swmansion/enriched/markdown/styles/StyleConfig;->getSubscriptStyle()Lcom/swmansion/enriched/markdown/styles/SubscriptStyle;

    .line 326
    .line 327
    .line 328
    move-result-object v3

    .line 329
    invoke-static {v1, v3}, Lag1;->b(Ljava/lang/Object;Ljava/lang/Object;)Z

    .line 330
    .line 331
    .line 332
    move-result v1

    .line 333
    if-eqz v1, :cond_2

    .line 334
    .line 335
    invoke-virtual {p0}, Lcom/swmansion/enriched/markdown/styles/StyleConfig;->getHighlightStyle()Lcom/swmansion/enriched/markdown/styles/HighlightStyle;

    .line 336
    .line 337
    .line 338
    move-result-object v1

    .line 339
    invoke-virtual {p1}, Lcom/swmansion/enriched/markdown/styles/StyleConfig;->getHighlightStyle()Lcom/swmansion/enriched/markdown/styles/HighlightStyle;

    .line 340
    .line 341
    .line 342
    move-result-object v3

    .line 343
    invoke-static {v1, v3}, Lag1;->b(Ljava/lang/Object;Ljava/lang/Object;)Z

    .line 344
    .line 345
    .line 346
    move-result v1

    .line 347
    if-eqz v1, :cond_2

    .line 348
    .line 349
    iget-object v1, p0, Lcom/swmansion/enriched/markdown/styles/StyleConfig;->imageRequestHeaders:Ljava/util/Map;

    .line 350
    .line 351
    iget-object v3, p1, Lcom/swmansion/enriched/markdown/styles/StyleConfig;->imageRequestHeaders:Ljava/util/Map;

    .line 352
    .line 353
    invoke-static {v1, v3}, Lag1;->b(Ljava/lang/Object;Ljava/lang/Object;)Z

    .line 354
    .line 355
    .line 356
    move-result v1

    .line 357
    if-eqz v1, :cond_2

    .line 358
    .line 359
    iget-object v1, p0, Lcom/swmansion/enriched/markdown/styles/StyleConfig;->imageSourceOverrides:Ljava/util/Map;

    .line 360
    .line 361
    iget-object v3, p1, Lcom/swmansion/enriched/markdown/styles/StyleConfig;->imageSourceOverrides:Ljava/util/Map;

    .line 362
    .line 363
    invoke-static {v1, v3}, Lag1;->b(Ljava/lang/Object;Ljava/lang/Object;)Z

    .line 364
    .line 365
    .line 366
    move-result v1

    .line 367
    if-eqz v1, :cond_2

    .line 368
    .line 369
    iget-object p0, p0, Lcom/swmansion/enriched/markdown/styles/StyleConfig;->linkPillContent:Ljava/util/Map;

    .line 370
    .line 371
    iget-object p1, p1, Lcom/swmansion/enriched/markdown/styles/StyleConfig;->linkPillContent:Ljava/util/Map;

    .line 372
    .line 373
    invoke-static {p0, p1}, Lag1;->b(Ljava/lang/Object;Ljava/lang/Object;)Z

    .line 374
    .line 375
    .line 376
    move-result p0

    .line 377
    if-eqz p0, :cond_2

    .line 378
    .line 379
    return v0

    .line 380
    :cond_2
    return v2
.end method

.method public final getAssetManager$com_dsh_mobile_react_native_enriched_markdown_release()Landroid/content/res/AssetManager;
    .locals 0

    .line 1
    iget-object p0, p0, Lcom/swmansion/enriched/markdown/styles/StyleConfig;->assetManager:Landroid/content/res/AssetManager;

    .line 2
    .line 3
    return-object p0
.end method

.method public final getBlockquoteStyle()Lcom/swmansion/enriched/markdown/styles/BlockquoteStyle;
    .locals 0

    .line 1
    iget-object p0, p0, Lcom/swmansion/enriched/markdown/styles/StyleConfig;->blockquoteStyle$delegate:Lkotlin/Lazy;

    .line 2
    .line 3
    invoke-interface {p0}, Lkotlin/Lazy;->getValue()Ljava/lang/Object;

    .line 4
    .line 5
    .line 6
    move-result-object p0

    .line 7
    check-cast p0, Lcom/swmansion/enriched/markdown/styles/BlockquoteStyle;

    .line 8
    .line 9
    return-object p0
.end method

.method public final getCodeBlockStyle()Lcom/swmansion/enriched/markdown/styles/CodeBlockStyle;
    .locals 0

    .line 1
    iget-object p0, p0, Lcom/swmansion/enriched/markdown/styles/StyleConfig;->codeBlockStyle$delegate:Lkotlin/Lazy;

    .line 2
    .line 3
    invoke-interface {p0}, Lkotlin/Lazy;->getValue()Ljava/lang/Object;

    .line 4
    .line 5
    .line 6
    move-result-object p0

    .line 7
    check-cast p0, Lcom/swmansion/enriched/markdown/styles/CodeBlockStyle;

    .line 8
    .line 9
    return-object p0
.end method

.method public final getCodeStyle()Lcom/swmansion/enriched/markdown/styles/CodeStyle;
    .locals 0

    .line 1
    iget-object p0, p0, Lcom/swmansion/enriched/markdown/styles/StyleConfig;->codeStyle$delegate:Lkotlin/Lazy;

    .line 2
    .line 3
    invoke-interface {p0}, Lkotlin/Lazy;->getValue()Ljava/lang/Object;

    .line 4
    .line 5
    .line 6
    move-result-object p0

    .line 7
    check-cast p0, Lcom/swmansion/enriched/markdown/styles/CodeStyle;

    .line 8
    .line 9
    return-object p0
.end method

.method public final getEmphasisStyle()Lcom/swmansion/enriched/markdown/styles/EmphasisStyle;
    .locals 0

    .line 1
    iget-object p0, p0, Lcom/swmansion/enriched/markdown/styles/StyleConfig;->emphasisStyle$delegate:Lkotlin/Lazy;

    .line 2
    .line 3
    invoke-interface {p0}, Lkotlin/Lazy;->getValue()Ljava/lang/Object;

    .line 4
    .line 5
    .line 6
    move-result-object p0

    .line 7
    check-cast p0, Lcom/swmansion/enriched/markdown/styles/EmphasisStyle;

    .line 8
    .line 9
    return-object p0
.end method

.method public final getHasLinkPills()Z
    .locals 0

    .line 1
    iget-object p0, p0, Lcom/swmansion/enriched/markdown/styles/StyleConfig;->hasLinkPills$delegate:Lkotlin/Lazy;

    .line 2
    .line 3
    invoke-interface {p0}, Lkotlin/Lazy;->getValue()Ljava/lang/Object;

    .line 4
    .line 5
    .line 6
    move-result-object p0

    .line 7
    check-cast p0, Ljava/lang/Boolean;

    .line 8
    .line 9
    invoke-virtual {p0}, Ljava/lang/Boolean;->booleanValue()Z

    .line 10
    .line 11
    .line 12
    move-result p0

    .line 13
    return p0
.end method

.method public final getHeadingStyles()[Lcom/swmansion/enriched/markdown/styles/HeadingStyle;
    .locals 0

    .line 1
    iget-object p0, p0, Lcom/swmansion/enriched/markdown/styles/StyleConfig;->headingStyles$delegate:Lkotlin/Lazy;

    .line 2
    .line 3
    invoke-interface {p0}, Lkotlin/Lazy;->getValue()Ljava/lang/Object;

    .line 4
    .line 5
    .line 6
    move-result-object p0

    .line 7
    check-cast p0, [Lcom/swmansion/enriched/markdown/styles/HeadingStyle;

    .line 8
    .line 9
    return-object p0
.end method

.method public final getHeadingTypefaces()[Landroid/graphics/Typeface;
    .locals 0

    .line 1
    iget-object p0, p0, Lcom/swmansion/enriched/markdown/styles/StyleConfig;->headingTypefaces$delegate:Lkotlin/Lazy;

    .line 2
    .line 3
    invoke-interface {p0}, Lkotlin/Lazy;->getValue()Ljava/lang/Object;

    .line 4
    .line 5
    .line 6
    move-result-object p0

    .line 7
    check-cast p0, [Landroid/graphics/Typeface;

    .line 8
    .line 9
    return-object p0
.end method

.method public final getHighlightStyle()Lcom/swmansion/enriched/markdown/styles/HighlightStyle;
    .locals 0

    .line 1
    iget-object p0, p0, Lcom/swmansion/enriched/markdown/styles/StyleConfig;->highlightStyle$delegate:Lkotlin/Lazy;

    .line 2
    .line 3
    invoke-interface {p0}, Lkotlin/Lazy;->getValue()Ljava/lang/Object;

    .line 4
    .line 5
    .line 6
    move-result-object p0

    .line 7
    check-cast p0, Lcom/swmansion/enriched/markdown/styles/HighlightStyle;

    .line 8
    .line 9
    return-object p0
.end method

.method public final getImageRequestHeaders()Ljava/util/Map;
    .locals 0
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "()",
            "Ljava/util/Map<",
            "Ljava/lang/String;",
            "Ljava/lang/String;",
            ">;"
        }
    .end annotation

    .line 1
    iget-object p0, p0, Lcom/swmansion/enriched/markdown/styles/StyleConfig;->imageRequestHeaders:Ljava/util/Map;

    .line 2
    .line 3
    return-object p0
.end method

.method public final getImageSourceOverrides()Ljava/util/Map;
    .locals 0
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "()",
            "Ljava/util/Map<",
            "Ljava/lang/String;",
            "Lcom/swmansion/enriched/markdown/styles/ImageSourceOverride;",
            ">;"
        }
    .end annotation

    .line 1
    iget-object p0, p0, Lcom/swmansion/enriched/markdown/styles/StyleConfig;->imageSourceOverrides:Ljava/util/Map;

    .line 2
    .line 3
    return-object p0
.end method

.method public final getImageStyle()Lcom/swmansion/enriched/markdown/styles/ImageStyle;
    .locals 0

    .line 1
    iget-object p0, p0, Lcom/swmansion/enriched/markdown/styles/StyleConfig;->imageStyle$delegate:Lkotlin/Lazy;

    .line 2
    .line 3
    invoke-interface {p0}, Lkotlin/Lazy;->getValue()Ljava/lang/Object;

    .line 4
    .line 5
    .line 6
    move-result-object p0

    .line 7
    check-cast p0, Lcom/swmansion/enriched/markdown/styles/ImageStyle;

    .line 8
    .line 9
    return-object p0
.end method

.method public final getInlineImageStyle()Lcom/swmansion/enriched/markdown/styles/InlineImageStyle;
    .locals 0

    .line 1
    iget-object p0, p0, Lcom/swmansion/enriched/markdown/styles/StyleConfig;->inlineImageStyle$delegate:Lkotlin/Lazy;

    .line 2
    .line 3
    invoke-interface {p0}, Lkotlin/Lazy;->getValue()Ljava/lang/Object;

    .line 4
    .line 5
    .line 6
    move-result-object p0

    .line 7
    check-cast p0, Lcom/swmansion/enriched/markdown/styles/InlineImageStyle;

    .line 8
    .line 9
    return-object p0
.end method

.method public final getInlineMathStyle()Lcom/swmansion/enriched/markdown/styles/InlineMathStyle;
    .locals 0

    .line 1
    iget-object p0, p0, Lcom/swmansion/enriched/markdown/styles/StyleConfig;->inlineMathStyle$delegate:Lkotlin/Lazy;

    .line 2
    .line 3
    invoke-interface {p0}, Lkotlin/Lazy;->getValue()Ljava/lang/Object;

    .line 4
    .line 5
    .line 6
    move-result-object p0

    .line 7
    check-cast p0, Lcom/swmansion/enriched/markdown/styles/InlineMathStyle;

    .line 8
    .line 9
    return-object p0
.end method

.method public final getLinkPillContent()Ljava/util/Map;
    .locals 0
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "()",
            "Ljava/util/Map<",
            "Ljava/lang/String;",
            "Lcom/swmansion/enriched/markdown/styles/LinkPillContent;",
            ">;"
        }
    .end annotation

    .line 1
    iget-object p0, p0, Lcom/swmansion/enriched/markdown/styles/StyleConfig;->linkPillContent:Ljava/util/Map;

    .line 2
    .line 3
    return-object p0
.end method

.method public final getLinkStyle()Lcom/swmansion/enriched/markdown/styles/LinkStyle;
    .locals 0

    .line 1
    iget-object p0, p0, Lcom/swmansion/enriched/markdown/styles/StyleConfig;->linkStyle$delegate:Lkotlin/Lazy;

    .line 2
    .line 3
    invoke-interface {p0}, Lkotlin/Lazy;->getValue()Ljava/lang/Object;

    .line 4
    .line 5
    .line 6
    move-result-object p0

    .line 7
    check-cast p0, Lcom/swmansion/enriched/markdown/styles/LinkStyle;

    .line 8
    .line 9
    return-object p0
.end method

.method public final getLinkVariants()Ljava/util/List;
    .locals 0
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "()",
            "Ljava/util/List<",
            "Lcom/swmansion/enriched/markdown/styles/LinkVariantEntry;",
            ">;"
        }
    .end annotation

    .line 1
    iget-object p0, p0, Lcom/swmansion/enriched/markdown/styles/StyleConfig;->linkVariants$delegate:Lkotlin/Lazy;

    .line 2
    .line 3
    invoke-interface {p0}, Lkotlin/Lazy;->getValue()Ljava/lang/Object;

    .line 4
    .line 5
    .line 6
    move-result-object p0

    .line 7
    check-cast p0, Ljava/util/List;

    .line 8
    .line 9
    return-object p0
.end method

.method public final getListStyle()Lcom/swmansion/enriched/markdown/styles/ListStyle;
    .locals 0

    .line 1
    iget-object p0, p0, Lcom/swmansion/enriched/markdown/styles/StyleConfig;->listStyle$delegate:Lkotlin/Lazy;

    .line 2
    .line 3
    invoke-interface {p0}, Lkotlin/Lazy;->getValue()Ljava/lang/Object;

    .line 4
    .line 5
    .line 6
    move-result-object p0

    .line 7
    check-cast p0, Lcom/swmansion/enriched/markdown/styles/ListStyle;

    .line 8
    .line 9
    return-object p0
.end method

.method public final getMathStyle()Lcom/swmansion/enriched/markdown/styles/MathStyle;
    .locals 0

    .line 1
    iget-object p0, p0, Lcom/swmansion/enriched/markdown/styles/StyleConfig;->mathStyle$delegate:Lkotlin/Lazy;

    .line 2
    .line 3
    invoke-interface {p0}, Lkotlin/Lazy;->getValue()Ljava/lang/Object;

    .line 4
    .line 5
    .line 6
    move-result-object p0

    .line 7
    check-cast p0, Lcom/swmansion/enriched/markdown/styles/MathStyle;

    .line 8
    .line 9
    return-object p0
.end method

.method public final getNeedsJustify()Z
    .locals 0

    .line 1
    iget-object p0, p0, Lcom/swmansion/enriched/markdown/styles/StyleConfig;->needsJustify$delegate:Lkotlin/Lazy;

    .line 2
    .line 3
    invoke-interface {p0}, Lkotlin/Lazy;->getValue()Ljava/lang/Object;

    .line 4
    .line 5
    .line 6
    move-result-object p0

    .line 7
    check-cast p0, Ljava/lang/Boolean;

    .line 8
    .line 9
    invoke-virtual {p0}, Ljava/lang/Boolean;->booleanValue()Z

    .line 10
    .line 11
    .line 12
    move-result p0

    .line 13
    return p0
.end method

.method public final getParagraphStyle()Lcom/swmansion/enriched/markdown/styles/ParagraphStyle;
    .locals 1

    .line 1
    iget-object v0, p0, Lcom/swmansion/enriched/markdown/styles/StyleConfig;->paragraphStyleOverride:Lcom/swmansion/enriched/markdown/styles/ParagraphStyle;

    .line 2
    .line 3
    if-nez v0, :cond_0

    .line 4
    .line 5
    invoke-direct {p0}, Lcom/swmansion/enriched/markdown/styles/StyleConfig;->getParagraphStyleDefault()Lcom/swmansion/enriched/markdown/styles/ParagraphStyle;

    .line 6
    .line 7
    .line 8
    move-result-object p0

    .line 9
    return-object p0

    .line 10
    :cond_0
    return-object v0
.end method

.method public final getSpoilerStyle()Lcom/swmansion/enriched/markdown/styles/SpoilerStyle;
    .locals 0

    .line 1
    iget-object p0, p0, Lcom/swmansion/enriched/markdown/styles/StyleConfig;->spoilerStyle$delegate:Lkotlin/Lazy;

    .line 2
    .line 3
    invoke-interface {p0}, Lkotlin/Lazy;->getValue()Ljava/lang/Object;

    .line 4
    .line 5
    .line 6
    move-result-object p0

    .line 7
    check-cast p0, Lcom/swmansion/enriched/markdown/styles/SpoilerStyle;

    .line 8
    .line 9
    return-object p0
.end method

.method public final getStrikethroughStyle()Lcom/swmansion/enriched/markdown/styles/StrikethroughStyle;
    .locals 0

    .line 1
    iget-object p0, p0, Lcom/swmansion/enriched/markdown/styles/StyleConfig;->strikethroughStyle$delegate:Lkotlin/Lazy;

    .line 2
    .line 3
    invoke-interface {p0}, Lkotlin/Lazy;->getValue()Ljava/lang/Object;

    .line 4
    .line 5
    .line 6
    move-result-object p0

    .line 7
    check-cast p0, Lcom/swmansion/enriched/markdown/styles/StrikethroughStyle;

    .line 8
    .line 9
    return-object p0
.end method

.method public final getStrongStyle()Lcom/swmansion/enriched/markdown/styles/StrongStyle;
    .locals 0

    .line 1
    iget-object p0, p0, Lcom/swmansion/enriched/markdown/styles/StyleConfig;->strongStyle$delegate:Lkotlin/Lazy;

    .line 2
    .line 3
    invoke-interface {p0}, Lkotlin/Lazy;->getValue()Ljava/lang/Object;

    .line 4
    .line 5
    .line 6
    move-result-object p0

    .line 7
    check-cast p0, Lcom/swmansion/enriched/markdown/styles/StrongStyle;

    .line 8
    .line 9
    return-object p0
.end method

.method public final getSubscriptStyle()Lcom/swmansion/enriched/markdown/styles/SubscriptStyle;
    .locals 0

    .line 1
    iget-object p0, p0, Lcom/swmansion/enriched/markdown/styles/StyleConfig;->subscriptStyle$delegate:Lkotlin/Lazy;

    .line 2
    .line 3
    invoke-interface {p0}, Lkotlin/Lazy;->getValue()Ljava/lang/Object;

    .line 4
    .line 5
    .line 6
    move-result-object p0

    .line 7
    check-cast p0, Lcom/swmansion/enriched/markdown/styles/SubscriptStyle;

    .line 8
    .line 9
    return-object p0
.end method

.method public final getSuperscriptStyle()Lcom/swmansion/enriched/markdown/styles/SuperscriptStyle;
    .locals 0

    .line 1
    iget-object p0, p0, Lcom/swmansion/enriched/markdown/styles/StyleConfig;->superscriptStyle$delegate:Lkotlin/Lazy;

    .line 2
    .line 3
    invoke-interface {p0}, Lkotlin/Lazy;->getValue()Ljava/lang/Object;

    .line 4
    .line 5
    .line 6
    move-result-object p0

    .line 7
    check-cast p0, Lcom/swmansion/enriched/markdown/styles/SuperscriptStyle;

    .line 8
    .line 9
    return-object p0
.end method

.method public final getTableHeaderTypeface()Landroid/graphics/Typeface;
    .locals 0

    .line 1
    iget-object p0, p0, Lcom/swmansion/enriched/markdown/styles/StyleConfig;->tableHeaderTypeface$delegate:Lkotlin/Lazy;

    .line 2
    .line 3
    invoke-interface {p0}, Lkotlin/Lazy;->getValue()Ljava/lang/Object;

    .line 4
    .line 5
    .line 6
    move-result-object p0

    .line 7
    check-cast p0, Landroid/graphics/Typeface;

    .line 8
    .line 9
    return-object p0
.end method

.method public final getTableStyle()Lcom/swmansion/enriched/markdown/styles/TableStyle;
    .locals 0

    .line 1
    iget-object p0, p0, Lcom/swmansion/enriched/markdown/styles/StyleConfig;->tableStyle$delegate:Lkotlin/Lazy;

    .line 2
    .line 3
    invoke-interface {p0}, Lkotlin/Lazy;->getValue()Ljava/lang/Object;

    .line 4
    .line 5
    .line 6
    move-result-object p0

    .line 7
    check-cast p0, Lcom/swmansion/enriched/markdown/styles/TableStyle;

    .line 8
    .line 9
    return-object p0
.end method

.method public final getTableTypeface()Landroid/graphics/Typeface;
    .locals 0

    .line 1
    iget-object p0, p0, Lcom/swmansion/enriched/markdown/styles/StyleConfig;->tableTypeface$delegate:Lkotlin/Lazy;

    .line 2
    .line 3
    invoke-interface {p0}, Lkotlin/Lazy;->getValue()Ljava/lang/Object;

    .line 4
    .line 5
    .line 6
    move-result-object p0

    .line 7
    check-cast p0, Landroid/graphics/Typeface;

    .line 8
    .line 9
    return-object p0
.end method

.method public final getTaskListStyle()Lcom/swmansion/enriched/markdown/styles/TaskListStyle;
    .locals 0

    .line 1
    iget-object p0, p0, Lcom/swmansion/enriched/markdown/styles/StyleConfig;->taskListStyle$delegate:Lkotlin/Lazy;

    .line 2
    .line 3
    invoke-interface {p0}, Lkotlin/Lazy;->getValue()Ljava/lang/Object;

    .line 4
    .line 5
    .line 6
    move-result-object p0

    .line 7
    check-cast p0, Lcom/swmansion/enriched/markdown/styles/TaskListStyle;

    .line 8
    .line 9
    return-object p0
.end method

.method public final getThematicBreakStyle()Lcom/swmansion/enriched/markdown/styles/ThematicBreakStyle;
    .locals 0

    .line 1
    iget-object p0, p0, Lcom/swmansion/enriched/markdown/styles/StyleConfig;->thematicBreakStyle$delegate:Lkotlin/Lazy;

    .line 2
    .line 3
    invoke-interface {p0}, Lkotlin/Lazy;->getValue()Ljava/lang/Object;

    .line 4
    .line 5
    .line 6
    move-result-object p0

    .line 7
    check-cast p0, Lcom/swmansion/enriched/markdown/styles/ThematicBreakStyle;

    .line 8
    .line 9
    return-object p0
.end method

.method public final getUnderlineStyle()Lcom/swmansion/enriched/markdown/styles/UnderlineStyle;
    .locals 0

    .line 1
    iget-object p0, p0, Lcom/swmansion/enriched/markdown/styles/StyleConfig;->underlineStyle$delegate:Lkotlin/Lazy;

    .line 2
    .line 3
    invoke-interface {p0}, Lkotlin/Lazy;->getValue()Ljava/lang/Object;

    .line 4
    .line 5
    .line 6
    move-result-object p0

    .line 7
    check-cast p0, Lcom/swmansion/enriched/markdown/styles/UnderlineStyle;

    .line 8
    .line 9
    return-object p0
.end method

.method public final getVideoStyle()Lcom/swmansion/enriched/markdown/styles/VideoStyle;
    .locals 0

    .line 1
    iget-object p0, p0, Lcom/swmansion/enriched/markdown/styles/StyleConfig;->videoStyle$delegate:Lkotlin/Lazy;

    .line 2
    .line 3
    invoke-interface {p0}, Lkotlin/Lazy;->getValue()Ljava/lang/Object;

    .line 4
    .line 5
    .line 6
    move-result-object p0

    .line 7
    check-cast p0, Lcom/swmansion/enriched/markdown/styles/VideoStyle;

    .line 8
    .line 9
    return-object p0
.end method

.method public hashCode()I
    .locals 3

    .line 1
    invoke-virtual {p0}, Lcom/swmansion/enriched/markdown/styles/StyleConfig;->getParagraphStyle()Lcom/swmansion/enriched/markdown/styles/ParagraphStyle;

    .line 2
    .line 3
    .line 4
    move-result-object v0

    .line 5
    invoke-virtual {v0}, Lcom/swmansion/enriched/markdown/styles/ParagraphStyle;->hashCode()I

    .line 6
    .line 7
    .line 8
    move-result v0

    .line 9
    const/16 v1, 0x1f

    .line 10
    .line 11
    mul-int/2addr v0, v1

    .line 12
    invoke-virtual {p0}, Lcom/swmansion/enriched/markdown/styles/StyleConfig;->getHeadingStyles()[Lcom/swmansion/enriched/markdown/styles/HeadingStyle;

    .line 13
    .line 14
    .line 15
    move-result-object v2

    .line 16
    invoke-static {v2}, Ljava/util/Arrays;->hashCode([Ljava/lang/Object;)I

    .line 17
    .line 18
    .line 19
    move-result v2

    .line 20
    add-int/2addr v2, v0

    .line 21
    mul-int/2addr v2, v1

    .line 22
    invoke-virtual {p0}, Lcom/swmansion/enriched/markdown/styles/StyleConfig;->getLinkStyle()Lcom/swmansion/enriched/markdown/styles/LinkStyle;

    .line 23
    .line 24
    .line 25
    move-result-object v0

    .line 26
    invoke-virtual {v0}, Lcom/swmansion/enriched/markdown/styles/LinkStyle;->hashCode()I

    .line 27
    .line 28
    .line 29
    move-result v0

    .line 30
    add-int/2addr v0, v2

    .line 31
    mul-int/2addr v0, v1

    .line 32
    invoke-virtual {p0}, Lcom/swmansion/enriched/markdown/styles/StyleConfig;->getLinkVariants()Ljava/util/List;

    .line 33
    .line 34
    .line 35
    move-result-object v2

    .line 36
    invoke-virtual {v2}, Ljava/lang/Object;->hashCode()I

    .line 37
    .line 38
    .line 39
    move-result v2

    .line 40
    add-int/2addr v2, v0

    .line 41
    mul-int/2addr v2, v1

    .line 42
    invoke-virtual {p0}, Lcom/swmansion/enriched/markdown/styles/StyleConfig;->getStrongStyle()Lcom/swmansion/enriched/markdown/styles/StrongStyle;

    .line 43
    .line 44
    .line 45
    move-result-object v0

    .line 46
    invoke-virtual {v0}, Lcom/swmansion/enriched/markdown/styles/StrongStyle;->hashCode()I

    .line 47
    .line 48
    .line 49
    move-result v0

    .line 50
    add-int/2addr v0, v2

    .line 51
    mul-int/2addr v0, v1

    .line 52
    invoke-virtual {p0}, Lcom/swmansion/enriched/markdown/styles/StyleConfig;->getEmphasisStyle()Lcom/swmansion/enriched/markdown/styles/EmphasisStyle;

    .line 53
    .line 54
    .line 55
    move-result-object v2

    .line 56
    invoke-virtual {v2}, Lcom/swmansion/enriched/markdown/styles/EmphasisStyle;->hashCode()I

    .line 57
    .line 58
    .line 59
    move-result v2

    .line 60
    add-int/2addr v2, v0

    .line 61
    mul-int/2addr v2, v1

    .line 62
    invoke-virtual {p0}, Lcom/swmansion/enriched/markdown/styles/StyleConfig;->getStrikethroughStyle()Lcom/swmansion/enriched/markdown/styles/StrikethroughStyle;

    .line 63
    .line 64
    .line 65
    move-result-object v0

    .line 66
    invoke-virtual {v0}, Lcom/swmansion/enriched/markdown/styles/StrikethroughStyle;->hashCode()I

    .line 67
    .line 68
    .line 69
    move-result v0

    .line 70
    add-int/2addr v0, v2

    .line 71
    mul-int/2addr v0, v1

    .line 72
    invoke-virtual {p0}, Lcom/swmansion/enriched/markdown/styles/StyleConfig;->getUnderlineStyle()Lcom/swmansion/enriched/markdown/styles/UnderlineStyle;

    .line 73
    .line 74
    .line 75
    move-result-object v2

    .line 76
    invoke-virtual {v2}, Lcom/swmansion/enriched/markdown/styles/UnderlineStyle;->hashCode()I

    .line 77
    .line 78
    .line 79
    move-result v2

    .line 80
    add-int/2addr v2, v0

    .line 81
    mul-int/2addr v2, v1

    .line 82
    invoke-virtual {p0}, Lcom/swmansion/enriched/markdown/styles/StyleConfig;->getCodeStyle()Lcom/swmansion/enriched/markdown/styles/CodeStyle;

    .line 83
    .line 84
    .line 85
    move-result-object v0

    .line 86
    invoke-virtual {v0}, Lcom/swmansion/enriched/markdown/styles/CodeStyle;->hashCode()I

    .line 87
    .line 88
    .line 89
    move-result v0

    .line 90
    add-int/2addr v0, v2

    .line 91
    mul-int/2addr v0, v1

    .line 92
    invoke-virtual {p0}, Lcom/swmansion/enriched/markdown/styles/StyleConfig;->getImageStyle()Lcom/swmansion/enriched/markdown/styles/ImageStyle;

    .line 93
    .line 94
    .line 95
    move-result-object v2

    .line 96
    invoke-virtual {v2}, Lcom/swmansion/enriched/markdown/styles/ImageStyle;->hashCode()I

    .line 97
    .line 98
    .line 99
    move-result v2

    .line 100
    add-int/2addr v2, v0

    .line 101
    mul-int/2addr v2, v1

    .line 102
    invoke-virtual {p0}, Lcom/swmansion/enriched/markdown/styles/StyleConfig;->getVideoStyle()Lcom/swmansion/enriched/markdown/styles/VideoStyle;

    .line 103
    .line 104
    .line 105
    move-result-object v0

    .line 106
    invoke-virtual {v0}, Lcom/swmansion/enriched/markdown/styles/VideoStyle;->hashCode()I

    .line 107
    .line 108
    .line 109
    move-result v0

    .line 110
    add-int/2addr v0, v2

    .line 111
    mul-int/2addr v0, v1

    .line 112
    invoke-virtual {p0}, Lcom/swmansion/enriched/markdown/styles/StyleConfig;->getInlineImageStyle()Lcom/swmansion/enriched/markdown/styles/InlineImageStyle;

    .line 113
    .line 114
    .line 115
    move-result-object v2

    .line 116
    invoke-virtual {v2}, Lcom/swmansion/enriched/markdown/styles/InlineImageStyle;->hashCode()I

    .line 117
    .line 118
    .line 119
    move-result v2

    .line 120
    add-int/2addr v2, v0

    .line 121
    mul-int/2addr v2, v1

    .line 122
    invoke-virtual {p0}, Lcom/swmansion/enriched/markdown/styles/StyleConfig;->getBlockquoteStyle()Lcom/swmansion/enriched/markdown/styles/BlockquoteStyle;

    .line 123
    .line 124
    .line 125
    move-result-object v0

    .line 126
    invoke-virtual {v0}, Lcom/swmansion/enriched/markdown/styles/BlockquoteStyle;->hashCode()I

    .line 127
    .line 128
    .line 129
    move-result v0

    .line 130
    add-int/2addr v0, v2

    .line 131
    mul-int/2addr v0, v1

    .line 132
    invoke-virtual {p0}, Lcom/swmansion/enriched/markdown/styles/StyleConfig;->getListStyle()Lcom/swmansion/enriched/markdown/styles/ListStyle;

    .line 133
    .line 134
    .line 135
    move-result-object v2

    .line 136
    invoke-virtual {v2}, Lcom/swmansion/enriched/markdown/styles/ListStyle;->hashCode()I

    .line 137
    .line 138
    .line 139
    move-result v2

    .line 140
    add-int/2addr v2, v0

    .line 141
    mul-int/2addr v2, v1

    .line 142
    invoke-virtual {p0}, Lcom/swmansion/enriched/markdown/styles/StyleConfig;->getCodeBlockStyle()Lcom/swmansion/enriched/markdown/styles/CodeBlockStyle;

    .line 143
    .line 144
    .line 145
    move-result-object v0

    .line 146
    invoke-virtual {v0}, Lcom/swmansion/enriched/markdown/styles/CodeBlockStyle;->hashCode()I

    .line 147
    .line 148
    .line 149
    move-result v0

    .line 150
    add-int/2addr v0, v2

    .line 151
    mul-int/2addr v0, v1

    .line 152
    invoke-virtual {p0}, Lcom/swmansion/enriched/markdown/styles/StyleConfig;->getThematicBreakStyle()Lcom/swmansion/enriched/markdown/styles/ThematicBreakStyle;

    .line 153
    .line 154
    .line 155
    move-result-object v2

    .line 156
    invoke-virtual {v2}, Lcom/swmansion/enriched/markdown/styles/ThematicBreakStyle;->hashCode()I

    .line 157
    .line 158
    .line 159
    move-result v2

    .line 160
    add-int/2addr v2, v0

    .line 161
    mul-int/2addr v2, v1

    .line 162
    invoke-virtual {p0}, Lcom/swmansion/enriched/markdown/styles/StyleConfig;->getTableStyle()Lcom/swmansion/enriched/markdown/styles/TableStyle;

    .line 163
    .line 164
    .line 165
    move-result-object v0

    .line 166
    invoke-virtual {v0}, Lcom/swmansion/enriched/markdown/styles/TableStyle;->hashCode()I

    .line 167
    .line 168
    .line 169
    move-result v0

    .line 170
    add-int/2addr v0, v2

    .line 171
    mul-int/2addr v0, v1

    .line 172
    invoke-virtual {p0}, Lcom/swmansion/enriched/markdown/styles/StyleConfig;->getTaskListStyle()Lcom/swmansion/enriched/markdown/styles/TaskListStyle;

    .line 173
    .line 174
    .line 175
    move-result-object v2

    .line 176
    invoke-virtual {v2}, Lcom/swmansion/enriched/markdown/styles/TaskListStyle;->hashCode()I

    .line 177
    .line 178
    .line 179
    move-result v2

    .line 180
    add-int/2addr v2, v0

    .line 181
    mul-int/2addr v2, v1

    .line 182
    invoke-virtual {p0}, Lcom/swmansion/enriched/markdown/styles/StyleConfig;->getMathStyle()Lcom/swmansion/enriched/markdown/styles/MathStyle;

    .line 183
    .line 184
    .line 185
    move-result-object v0

    .line 186
    invoke-virtual {v0}, Lcom/swmansion/enriched/markdown/styles/MathStyle;->hashCode()I

    .line 187
    .line 188
    .line 189
    move-result v0

    .line 190
    add-int/2addr v0, v2

    .line 191
    mul-int/2addr v0, v1

    .line 192
    invoke-virtual {p0}, Lcom/swmansion/enriched/markdown/styles/StyleConfig;->getInlineMathStyle()Lcom/swmansion/enriched/markdown/styles/InlineMathStyle;

    .line 193
    .line 194
    .line 195
    move-result-object v2

    .line 196
    invoke-virtual {v2}, Lcom/swmansion/enriched/markdown/styles/InlineMathStyle;->hashCode()I

    .line 197
    .line 198
    .line 199
    move-result v2

    .line 200
    add-int/2addr v2, v0

    .line 201
    mul-int/2addr v2, v1

    .line 202
    invoke-virtual {p0}, Lcom/swmansion/enriched/markdown/styles/StyleConfig;->getSpoilerStyle()Lcom/swmansion/enriched/markdown/styles/SpoilerStyle;

    .line 203
    .line 204
    .line 205
    move-result-object v0

    .line 206
    invoke-virtual {v0}, Lcom/swmansion/enriched/markdown/styles/SpoilerStyle;->hashCode()I

    .line 207
    .line 208
    .line 209
    move-result v0

    .line 210
    add-int/2addr v0, v2

    .line 211
    mul-int/2addr v0, v1

    .line 212
    invoke-virtual {p0}, Lcom/swmansion/enriched/markdown/styles/StyleConfig;->getSuperscriptStyle()Lcom/swmansion/enriched/markdown/styles/SuperscriptStyle;

    .line 213
    .line 214
    .line 215
    move-result-object v2

    .line 216
    invoke-virtual {v2}, Lcom/swmansion/enriched/markdown/styles/SuperscriptStyle;->hashCode()I

    .line 217
    .line 218
    .line 219
    move-result v2

    .line 220
    add-int/2addr v2, v0

    .line 221
    mul-int/2addr v2, v1

    .line 222
    invoke-virtual {p0}, Lcom/swmansion/enriched/markdown/styles/StyleConfig;->getSubscriptStyle()Lcom/swmansion/enriched/markdown/styles/SubscriptStyle;

    .line 223
    .line 224
    .line 225
    move-result-object v0

    .line 226
    invoke-virtual {v0}, Lcom/swmansion/enriched/markdown/styles/SubscriptStyle;->hashCode()I

    .line 227
    .line 228
    .line 229
    move-result v0

    .line 230
    add-int/2addr v0, v2

    .line 231
    mul-int/2addr v0, v1

    .line 232
    invoke-virtual {p0}, Lcom/swmansion/enriched/markdown/styles/StyleConfig;->getHighlightStyle()Lcom/swmansion/enriched/markdown/styles/HighlightStyle;

    .line 233
    .line 234
    .line 235
    move-result-object v2

    .line 236
    invoke-virtual {v2}, Lcom/swmansion/enriched/markdown/styles/HighlightStyle;->hashCode()I

    .line 237
    .line 238
    .line 239
    move-result v2

    .line 240
    add-int/2addr v2, v0

    .line 241
    mul-int/2addr v2, v1

    .line 242
    iget-object v0, p0, Lcom/swmansion/enriched/markdown/styles/StyleConfig;->imageRequestHeaders:Ljava/util/Map;

    .line 243
    .line 244
    invoke-static {v0, v2, v1}, Les2;->d(Ljava/util/Map;II)I

    .line 245
    .line 246
    .line 247
    move-result v0

    .line 248
    iget-object v2, p0, Lcom/swmansion/enriched/markdown/styles/StyleConfig;->imageSourceOverrides:Ljava/util/Map;

    .line 249
    .line 250
    invoke-static {v2, v0, v1}, Les2;->d(Ljava/util/Map;II)I

    .line 251
    .line 252
    .line 253
    move-result v0

    .line 254
    iget-object p0, p0, Lcom/swmansion/enriched/markdown/styles/StyleConfig;->linkPillContent:Ljava/util/Map;

    .line 255
    .line 256
    invoke-virtual {p0}, Ljava/lang/Object;->hashCode()I

    .line 257
    .line 258
    .line 259
    move-result p0

    .line 260
    add-int/2addr p0, v0

    .line 261
    return p0
.end method

.method public final setImageRequestHeaders(Ljava/util/Map;)V
    .locals 0
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "(",
            "Ljava/util/Map<",
            "Ljava/lang/String;",
            "Ljava/lang/String;",
            ">;)V"
        }
    .end annotation

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    iput-object p1, p0, Lcom/swmansion/enriched/markdown/styles/StyleConfig;->imageRequestHeaders:Ljava/util/Map;

    .line 5
    .line 6
    return-void
.end method

.method public final setImageSourceOverrides(Ljava/util/Map;)V
    .locals 0
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "(",
            "Ljava/util/Map<",
            "Ljava/lang/String;",
            "Lcom/swmansion/enriched/markdown/styles/ImageSourceOverride;",
            ">;)V"
        }
    .end annotation

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    iput-object p1, p0, Lcom/swmansion/enriched/markdown/styles/StyleConfig;->imageSourceOverrides:Ljava/util/Map;

    .line 5
    .line 6
    return-void
.end method

.method public final setLinkPillContent(Ljava/util/Map;)V
    .locals 0
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "(",
            "Ljava/util/Map<",
            "Ljava/lang/String;",
            "Lcom/swmansion/enriched/markdown/styles/LinkPillContent;",
            ">;)V"
        }
    .end annotation

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    iput-object p1, p0, Lcom/swmansion/enriched/markdown/styles/StyleConfig;->linkPillContent:Ljava/util/Map;

    .line 5
    .line 6
    return-void
.end method

.method public final tableCellParagraphStyle(Lcom/swmansion/enriched/markdown/styles/TableStyle;Z)Lcom/swmansion/enriched/markdown/styles/ParagraphStyle;
    .locals 11

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    invoke-direct {p0}, Lcom/swmansion/enriched/markdown/styles/StyleConfig;->getParagraphStyleDefault()Lcom/swmansion/enriched/markdown/styles/ParagraphStyle;

    .line 5
    .line 6
    .line 7
    move-result-object v0

    .line 8
    invoke-virtual {p1}, Lcom/swmansion/enriched/markdown/styles/TableStyle;->getFontSize()F

    .line 9
    .line 10
    .line 11
    move-result v1

    .line 12
    if-eqz p2, :cond_0

    .line 13
    .line 14
    invoke-virtual {p1}, Lcom/swmansion/enriched/markdown/styles/TableStyle;->getHeaderFontFamily()Ljava/lang/String;

    .line 15
    .line 16
    .line 17
    move-result-object p0

    .line 18
    invoke-interface {p0}, Ljava/lang/CharSequence;->length()I

    .line 19
    .line 20
    .line 21
    move-result p0

    .line 22
    if-lez p0, :cond_0

    .line 23
    .line 24
    invoke-virtual {p1}, Lcom/swmansion/enriched/markdown/styles/TableStyle;->getHeaderFontFamily()Ljava/lang/String;

    .line 25
    .line 26
    .line 27
    move-result-object p0

    .line 28
    :goto_0
    move-object v2, p0

    .line 29
    goto :goto_1

    .line 30
    :cond_0
    invoke-virtual {p1}, Lcom/swmansion/enriched/markdown/styles/TableStyle;->getFontFamily()Ljava/lang/String;

    .line 31
    .line 32
    .line 33
    move-result-object p0

    .line 34
    goto :goto_0

    .line 35
    :goto_1
    if-eqz p2, :cond_1

    .line 36
    .line 37
    invoke-virtual {p1}, Lcom/swmansion/enriched/markdown/styles/TableStyle;->getHeaderTextColor()I

    .line 38
    .line 39
    .line 40
    move-result p0

    .line 41
    const-string p2, "bold"

    .line 42
    .line 43
    :goto_2
    move v4, p0

    .line 44
    move-object v3, p2

    .line 45
    goto :goto_3

    .line 46
    :cond_1
    invoke-virtual {p1}, Lcom/swmansion/enriched/markdown/styles/TableStyle;->getFontWeight()Ljava/lang/String;

    .line 47
    .line 48
    .line 49
    move-result-object p2

    .line 50
    invoke-virtual {p1}, Lcom/swmansion/enriched/markdown/styles/TableStyle;->getColor()I

    .line 51
    .line 52
    .line 53
    move-result p0

    .line 54
    goto :goto_2

    .line 55
    :goto_3
    invoke-virtual {p1}, Lcom/swmansion/enriched/markdown/styles/TableStyle;->getLineHeight()F

    .line 56
    .line 57
    .line 58
    move-result v7

    .line 59
    const/16 v9, 0x80

    .line 60
    .line 61
    const/4 v10, 0x0

    .line 62
    const/4 v5, 0x0

    .line 63
    const/4 v6, 0x0

    .line 64
    const/4 v8, 0x0

    .line 65
    invoke-static/range {v0 .. v10}, Lcom/swmansion/enriched/markdown/styles/ParagraphStyle;->copy$default(Lcom/swmansion/enriched/markdown/styles/ParagraphStyle;FLjava/lang/String;Ljava/lang/String;IFFFLcom/swmansion/enriched/markdown/styles/TextAlignment;ILjava/lang/Object;)Lcom/swmansion/enriched/markdown/styles/ParagraphStyle;

    .line 66
    .line 67
    .line 68
    move-result-object p0

    .line 69
    return-object p0
.end method

.method public final withParagraphOverride(Lcom/swmansion/enriched/markdown/styles/ParagraphStyle;Lsy0;)Ljava/lang/Object;
    .locals 0
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "<T:",
            "Ljava/lang/Object;",
            ">(",
            "Lcom/swmansion/enriched/markdown/styles/ParagraphStyle;",
            "Lsy0;",
            ")TT;"
        }
    .end annotation

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    invoke-virtual {p2}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 5
    .line 6
    .line 7
    iput-object p1, p0, Lcom/swmansion/enriched/markdown/styles/StyleConfig;->paragraphStyleOverride:Lcom/swmansion/enriched/markdown/styles/ParagraphStyle;

    .line 8
    .line 9
    const/4 p1, 0x0

    .line 10
    :try_start_0
    invoke-interface {p2}, Lsy0;->invoke()Ljava/lang/Object;

    .line 11
    .line 12
    .line 13
    move-result-object p2
    :try_end_0
    .catchall {:try_start_0 .. :try_end_0} :catchall_0

    .line 14
    iput-object p1, p0, Lcom/swmansion/enriched/markdown/styles/StyleConfig;->paragraphStyleOverride:Lcom/swmansion/enriched/markdown/styles/ParagraphStyle;

    .line 15
    .line 16
    return-object p2

    .line 17
    :catchall_0
    move-exception p2

    .line 18
    iput-object p1, p0, Lcom/swmansion/enriched/markdown/styles/StyleConfig;->paragraphStyleOverride:Lcom/swmansion/enriched/markdown/styles/ParagraphStyle;

    .line 19
    .line 20
    throw p2
.end method
