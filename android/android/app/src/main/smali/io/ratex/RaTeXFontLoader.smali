.class public final Lio/ratex/RaTeXFontLoader;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"


# static fields
.field public static final INSTANCE:Lio/ratex/RaTeXFontLoader;

.field private static final cache:Ljava/util/concurrent/ConcurrentHashMap;
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "Ljava/util/concurrent/ConcurrentHashMap<",
            "Ljava/lang/String;",
            "Landroid/graphics/Typeface;",
            ">;"
        }
    .end annotation
.end field

.field private static final fontFileNames:Ljava/util/List;
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "Ljava/util/List<",
            "Li12;",
            ">;"
        }
    .end annotation
.end field

.field private static final fontsLoaded:Ljava/util/concurrent/atomic/AtomicBoolean;

.field private static final loadLock:Ljava/lang/Object;


# direct methods
.method static constructor <clinit>()V
    .locals 21

    .line 1
    new-instance v0, Lio/ratex/RaTeXFontLoader;

    .line 2
    .line 3
    invoke-direct {v0}, Lio/ratex/RaTeXFontLoader;-><init>()V

    .line 4
    .line 5
    .line 6
    sput-object v0, Lio/ratex/RaTeXFontLoader;->INSTANCE:Lio/ratex/RaTeXFontLoader;

    .line 7
    .line 8
    new-instance v0, Ljava/util/concurrent/atomic/AtomicBoolean;

    .line 9
    .line 10
    const/4 v1, 0x0

    .line 11
    invoke-direct {v0, v1}, Ljava/util/concurrent/atomic/AtomicBoolean;-><init>(Z)V

    .line 12
    .line 13
    .line 14
    sput-object v0, Lio/ratex/RaTeXFontLoader;->fontsLoaded:Ljava/util/concurrent/atomic/AtomicBoolean;

    .line 15
    .line 16
    new-instance v0, Ljava/lang/Object;

    .line 17
    .line 18
    invoke-direct {v0}, Ljava/lang/Object;-><init>()V

    .line 19
    .line 20
    .line 21
    sput-object v0, Lio/ratex/RaTeXFontLoader;->loadLock:Ljava/lang/Object;

    .line 22
    .line 23
    new-instance v1, Li12;

    .line 24
    .line 25
    const-string v0, "AMS-Regular"

    .line 26
    .line 27
    const-string v2, "KaTeX_AMS-Regular.ttf"

    .line 28
    .line 29
    invoke-direct {v1, v0, v2}, Li12;-><init>(Ljava/lang/Object;Ljava/lang/Object;)V

    .line 30
    .line 31
    .line 32
    new-instance v2, Li12;

    .line 33
    .line 34
    const-string v0, "Caligraphic-Regular"

    .line 35
    .line 36
    const-string v3, "KaTeX_Caligraphic-Regular.ttf"

    .line 37
    .line 38
    invoke-direct {v2, v0, v3}, Li12;-><init>(Ljava/lang/Object;Ljava/lang/Object;)V

    .line 39
    .line 40
    .line 41
    new-instance v3, Li12;

    .line 42
    .line 43
    const-string v0, "Fraktur-Regular"

    .line 44
    .line 45
    const-string v4, "KaTeX_Fraktur-Regular.ttf"

    .line 46
    .line 47
    invoke-direct {v3, v0, v4}, Li12;-><init>(Ljava/lang/Object;Ljava/lang/Object;)V

    .line 48
    .line 49
    .line 50
    new-instance v4, Li12;

    .line 51
    .line 52
    const-string v0, "Fraktur-Bold"

    .line 53
    .line 54
    const-string v5, "KaTeX_Fraktur-Bold.ttf"

    .line 55
    .line 56
    invoke-direct {v4, v0, v5}, Li12;-><init>(Ljava/lang/Object;Ljava/lang/Object;)V

    .line 57
    .line 58
    .line 59
    new-instance v5, Li12;

    .line 60
    .line 61
    const-string v0, "Main-Bold"

    .line 62
    .line 63
    const-string v6, "KaTeX_Main-Bold.ttf"

    .line 64
    .line 65
    invoke-direct {v5, v0, v6}, Li12;-><init>(Ljava/lang/Object;Ljava/lang/Object;)V

    .line 66
    .line 67
    .line 68
    new-instance v6, Li12;

    .line 69
    .line 70
    const-string v0, "Main-BoldItalic"

    .line 71
    .line 72
    const-string v7, "KaTeX_Main-BoldItalic.ttf"

    .line 73
    .line 74
    invoke-direct {v6, v0, v7}, Li12;-><init>(Ljava/lang/Object;Ljava/lang/Object;)V

    .line 75
    .line 76
    .line 77
    new-instance v7, Li12;

    .line 78
    .line 79
    const-string v0, "Main-Italic"

    .line 80
    .line 81
    const-string v8, "KaTeX_Main-Italic.ttf"

    .line 82
    .line 83
    invoke-direct {v7, v0, v8}, Li12;-><init>(Ljava/lang/Object;Ljava/lang/Object;)V

    .line 84
    .line 85
    .line 86
    new-instance v8, Li12;

    .line 87
    .line 88
    const-string v0, "Main-Regular"

    .line 89
    .line 90
    const-string v9, "KaTeX_Main-Regular.ttf"

    .line 91
    .line 92
    invoke-direct {v8, v0, v9}, Li12;-><init>(Ljava/lang/Object;Ljava/lang/Object;)V

    .line 93
    .line 94
    .line 95
    new-instance v9, Li12;

    .line 96
    .line 97
    const-string v0, "Math-BoldItalic"

    .line 98
    .line 99
    const-string v10, "KaTeX_Math-BoldItalic.ttf"

    .line 100
    .line 101
    invoke-direct {v9, v0, v10}, Li12;-><init>(Ljava/lang/Object;Ljava/lang/Object;)V

    .line 102
    .line 103
    .line 104
    new-instance v10, Li12;

    .line 105
    .line 106
    const-string v0, "Math-Italic"

    .line 107
    .line 108
    const-string v11, "KaTeX_Math-Italic.ttf"

    .line 109
    .line 110
    invoke-direct {v10, v0, v11}, Li12;-><init>(Ljava/lang/Object;Ljava/lang/Object;)V

    .line 111
    .line 112
    .line 113
    new-instance v11, Li12;

    .line 114
    .line 115
    const-string v0, "SansSerif-Bold"

    .line 116
    .line 117
    const-string v12, "KaTeX_SansSerif-Bold.ttf"

    .line 118
    .line 119
    invoke-direct {v11, v0, v12}, Li12;-><init>(Ljava/lang/Object;Ljava/lang/Object;)V

    .line 120
    .line 121
    .line 122
    new-instance v12, Li12;

    .line 123
    .line 124
    const-string v0, "SansSerif-Italic"

    .line 125
    .line 126
    const-string v13, "KaTeX_SansSerif-Italic.ttf"

    .line 127
    .line 128
    invoke-direct {v12, v0, v13}, Li12;-><init>(Ljava/lang/Object;Ljava/lang/Object;)V

    .line 129
    .line 130
    .line 131
    new-instance v13, Li12;

    .line 132
    .line 133
    const-string v0, "SansSerif-Regular"

    .line 134
    .line 135
    const-string v14, "KaTeX_SansSerif-Regular.ttf"

    .line 136
    .line 137
    invoke-direct {v13, v0, v14}, Li12;-><init>(Ljava/lang/Object;Ljava/lang/Object;)V

    .line 138
    .line 139
    .line 140
    new-instance v14, Li12;

    .line 141
    .line 142
    const-string v0, "Script-Regular"

    .line 143
    .line 144
    const-string v15, "KaTeX_Script-Regular.ttf"

    .line 145
    .line 146
    invoke-direct {v14, v0, v15}, Li12;-><init>(Ljava/lang/Object;Ljava/lang/Object;)V

    .line 147
    .line 148
    .line 149
    new-instance v15, Li12;

    .line 150
    .line 151
    const-string v0, "Size1-Regular"

    .line 152
    .line 153
    move-object/from16 v16, v1

    .line 154
    .line 155
    const-string v1, "KaTeX_Size1-Regular.ttf"

    .line 156
    .line 157
    invoke-direct {v15, v0, v1}, Li12;-><init>(Ljava/lang/Object;Ljava/lang/Object;)V

    .line 158
    .line 159
    .line 160
    new-instance v0, Li12;

    .line 161
    .line 162
    const-string v1, "Size2-Regular"

    .line 163
    .line 164
    move-object/from16 v17, v2

    .line 165
    .line 166
    const-string v2, "KaTeX_Size2-Regular.ttf"

    .line 167
    .line 168
    invoke-direct {v0, v1, v2}, Li12;-><init>(Ljava/lang/Object;Ljava/lang/Object;)V

    .line 169
    .line 170
    .line 171
    new-instance v1, Li12;

    .line 172
    .line 173
    const-string v2, "Size3-Regular"

    .line 174
    .line 175
    move-object/from16 v18, v0

    .line 176
    .line 177
    const-string v0, "KaTeX_Size3-Regular.ttf"

    .line 178
    .line 179
    invoke-direct {v1, v2, v0}, Li12;-><init>(Ljava/lang/Object;Ljava/lang/Object;)V

    .line 180
    .line 181
    .line 182
    new-instance v0, Li12;

    .line 183
    .line 184
    const-string v2, "Size4-Regular"

    .line 185
    .line 186
    move-object/from16 v19, v1

    .line 187
    .line 188
    const-string v1, "KaTeX_Size4-Regular.ttf"

    .line 189
    .line 190
    invoke-direct {v0, v2, v1}, Li12;-><init>(Ljava/lang/Object;Ljava/lang/Object;)V

    .line 191
    .line 192
    .line 193
    new-instance v1, Li12;

    .line 194
    .line 195
    const-string v2, "Typewriter-Regular"

    .line 196
    .line 197
    move-object/from16 v20, v0

    .line 198
    .line 199
    const-string v0, "KaTeX_Typewriter-Regular.ttf"

    .line 200
    .line 201
    invoke-direct {v1, v2, v0}, Li12;-><init>(Ljava/lang/Object;Ljava/lang/Object;)V

    .line 202
    .line 203
    .line 204
    move-object/from16 v2, v17

    .line 205
    .line 206
    move-object/from16 v17, v19

    .line 207
    .line 208
    move-object/from16 v19, v1

    .line 209
    .line 210
    move-object/from16 v1, v16

    .line 211
    .line 212
    move-object/from16 v16, v18

    .line 213
    .line 214
    move-object/from16 v18, v20

    .line 215
    .line 216
    filled-new-array/range {v1 .. v19}, [Li12;

    .line 217
    .line 218
    .line 219
    move-result-object v0

    .line 220
    invoke-static {v0}, Lq20;->g([Ljava/lang/Object;)Ljava/util/List;

    .line 221
    .line 222
    .line 223
    move-result-object v0

    .line 224
    sput-object v0, Lio/ratex/RaTeXFontLoader;->fontFileNames:Ljava/util/List;

    .line 225
    .line 226
    new-instance v0, Ljava/util/concurrent/ConcurrentHashMap;

    .line 227
    .line 228
    invoke-direct {v0}, Ljava/util/concurrent/ConcurrentHashMap;-><init>()V

    .line 229
    .line 230
    .line 231
    sput-object v0, Lio/ratex/RaTeXFontLoader;->cache:Ljava/util/concurrent/ConcurrentHashMap;

    .line 232
    .line 233
    return-void
.end method

.method private constructor <init>()V
    .locals 0

    .line 1
    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    .line 2
    .line 3
    .line 4
    return-void
.end method

.method public static final clear()V
    .locals 2

    .line 1
    sget-object v0, Lio/ratex/RaTeXFontLoader;->cache:Ljava/util/concurrent/ConcurrentHashMap;

    .line 2
    .line 3
    invoke-virtual {v0}, Ljava/util/concurrent/ConcurrentHashMap;->clear()V

    .line 4
    .line 5
    .line 6
    sget-object v0, Lio/ratex/RaTeXFontLoader;->fontsLoaded:Ljava/util/concurrent/atomic/AtomicBoolean;

    .line 7
    .line 8
    const/4 v1, 0x0

    .line 9
    invoke-virtual {v0, v1}, Ljava/util/concurrent/atomic/AtomicBoolean;->set(Z)V

    .line 10
    .line 11
    .line 12
    return-void
.end method

.method public static final ensureLoaded(Landroid/content/Context;Ljava/lang/String;)I
    .locals 4

    .line 1
    invoke-virtual {p0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 5
    .line 6
    .line 7
    sget-object v0, Lio/ratex/RaTeXFontLoader;->fontsLoaded:Ljava/util/concurrent/atomic/AtomicBoolean;

    .line 8
    .line 9
    invoke-virtual {v0}, Ljava/util/concurrent/atomic/AtomicBoolean;->get()Z

    .line 10
    .line 11
    .line 12
    move-result v1

    .line 13
    const/4 v2, 0x0

    .line 14
    if-eqz v1, :cond_0

    .line 15
    .line 16
    return v2

    .line 17
    :cond_0
    sget-object v1, Lio/ratex/RaTeXFontLoader;->loadLock:Ljava/lang/Object;

    .line 18
    .line 19
    monitor-enter v1

    .line 20
    :try_start_0
    invoke-virtual {v0}, Ljava/util/concurrent/atomic/AtomicBoolean;->get()Z

    .line 21
    .line 22
    .line 23
    move-result v3
    :try_end_0
    .catchall {:try_start_0 .. :try_end_0} :catchall_0

    .line 24
    if-eqz v3, :cond_1

    .line 25
    .line 26
    monitor-exit v1

    .line 27
    return v2

    .line 28
    :cond_1
    :try_start_1
    invoke-static {p0, p1}, Lio/ratex/RaTeXFontLoader;->loadFromAssets(Landroid/content/Context;Ljava/lang/String;)I

    .line 29
    .line 30
    .line 31
    move-result p0

    .line 32
    const/4 p1, 0x1

    .line 33
    invoke-virtual {v0, p1}, Ljava/util/concurrent/atomic/AtomicBoolean;->set(Z)V
    :try_end_1
    .catchall {:try_start_1 .. :try_end_1} :catchall_0

    .line 34
    .line 35
    .line 36
    monitor-exit v1

    .line 37
    return p0

    .line 38
    :catchall_0
    move-exception p0

    .line 39
    monitor-exit v1

    .line 40
    throw p0
.end method

.method public static synthetic ensureLoaded$default(Landroid/content/Context;Ljava/lang/String;ILjava/lang/Object;)I
    .locals 0

    .line 1
    and-int/lit8 p2, p2, 0x2

    .line 2
    .line 3
    if-eqz p2, :cond_0

    .line 4
    .line 5
    const-string p1, "fonts"

    .line 6
    .line 7
    :cond_0
    invoke-static {p0, p1}, Lio/ratex/RaTeXFontLoader;->ensureLoaded(Landroid/content/Context;Ljava/lang/String;)I

    .line 8
    .line 9
    .line 10
    move-result p0

    .line 11
    return p0
.end method

.method public static final getTypeface(Ljava/lang/String;)Landroid/graphics/Typeface;
    .locals 2

    .line 1
    invoke-virtual {p0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    sget-object v0, Lio/ratex/RaTeXFontLoader;->cache:Ljava/util/concurrent/ConcurrentHashMap;

    .line 5
    .line 6
    invoke-virtual {v0, p0}, Ljava/util/concurrent/ConcurrentHashMap;->get(Ljava/lang/Object;)Ljava/lang/Object;

    .line 7
    .line 8
    .line 9
    move-result-object v1

    .line 10
    check-cast v1, Landroid/graphics/Typeface;

    .line 11
    .line 12
    if-eqz v1, :cond_0

    .line 13
    .line 14
    return-object v1

    .line 15
    :cond_0
    sget-object v1, Lio/ratex/RaTeXFontLoader;->INSTANCE:Lio/ratex/RaTeXFontLoader;

    .line 16
    .line 17
    invoke-direct {v1, p0}, Lio/ratex/RaTeXFontLoader;->resolveSystemFallback(Ljava/lang/String;)Landroid/graphics/Typeface;

    .line 18
    .line 19
    .line 20
    move-result-object v1

    .line 21
    if-nez v1, :cond_1

    .line 22
    .line 23
    const/4 p0, 0x0

    .line 24
    return-object p0

    .line 25
    :cond_1
    invoke-virtual {v0, p0, v1}, Ljava/util/concurrent/ConcurrentHashMap;->putIfAbsent(Ljava/lang/Object;Ljava/lang/Object;)Ljava/lang/Object;

    .line 26
    .line 27
    .line 28
    return-object v1
.end method

.method public static final loadFromAssets(Landroid/content/Context;Ljava/lang/String;)I
    .locals 5

    .line 1
    invoke-virtual {p0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 5
    .line 6
    .line 7
    const/4 v0, 0x1

    .line 8
    new-array v0, v0, [C

    .line 9
    .line 10
    const/4 v1, 0x0

    .line 11
    const/16 v2, 0x2f

    .line 12
    .line 13
    aput-char v2, v0, v1

    .line 14
    .line 15
    invoke-static {p1, v0}, Lrq2;->T(Ljava/lang/String;[C)Ljava/lang/String;

    .line 16
    .line 17
    .line 18
    move-result-object p1

    .line 19
    sget-object v0, Lio/ratex/RaTeXFontLoader;->fontFileNames:Ljava/util/List;

    .line 20
    .line 21
    invoke-interface {v0}, Ljava/util/List;->iterator()Ljava/util/Iterator;

    .line 22
    .line 23
    .line 24
    move-result-object v0

    .line 25
    :catch_0
    :goto_0
    invoke-interface {v0}, Ljava/util/Iterator;->hasNext()Z

    .line 26
    .line 27
    .line 28
    move-result v2

    .line 29
    if-eqz v2, :cond_1

    .line 30
    .line 31
    invoke-interface {v0}, Ljava/util/Iterator;->next()Ljava/lang/Object;

    .line 32
    .line 33
    .line 34
    move-result-object v2

    .line 35
    check-cast v2, Li12;

    .line 36
    .line 37
    iget-object v3, v2, Li12;->W:Ljava/lang/Object;

    .line 38
    .line 39
    check-cast v3, Ljava/lang/String;

    .line 40
    .line 41
    iget-object v2, v2, Li12;->X:Ljava/lang/Object;

    .line 42
    .line 43
    check-cast v2, Ljava/lang/String;

    .line 44
    .line 45
    invoke-interface {p1}, Ljava/lang/CharSequence;->length()I

    .line 46
    .line 47
    .line 48
    move-result v4

    .line 49
    if-eqz v4, :cond_0

    .line 50
    .line 51
    const-string v4, "/"

    .line 52
    .line 53
    invoke-static {p1, v4, v2}, Lo50;->p(Ljava/lang/String;Ljava/lang/String;Ljava/lang/String;)Ljava/lang/String;

    .line 54
    .line 55
    .line 56
    move-result-object v2

    .line 57
    :cond_0
    :try_start_0
    invoke-virtual {p0}, Landroid/content/Context;->getAssets()Landroid/content/res/AssetManager;

    .line 58
    .line 59
    .line 60
    move-result-object v4

    .line 61
    invoke-static {v4, v2}, Landroid/graphics/Typeface;->createFromAsset(Landroid/content/res/AssetManager;Ljava/lang/String;)Landroid/graphics/Typeface;

    .line 62
    .line 63
    .line 64
    move-result-object v2

    .line 65
    sget-object v4, Lio/ratex/RaTeXFontLoader;->cache:Ljava/util/concurrent/ConcurrentHashMap;

    .line 66
    .line 67
    invoke-virtual {v2}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 68
    .line 69
    .line 70
    invoke-interface {v4, v3, v2}, Ljava/util/Map;->put(Ljava/lang/Object;Ljava/lang/Object;)Ljava/lang/Object;
    :try_end_0
    .catch Ljava/lang/Exception; {:try_start_0 .. :try_end_0} :catch_0

    .line 71
    .line 72
    .line 73
    add-int/lit8 v1, v1, 0x1

    .line 74
    .line 75
    goto :goto_0

    .line 76
    :cond_1
    return v1
.end method

.method public static synthetic loadFromAssets$default(Landroid/content/Context;Ljava/lang/String;ILjava/lang/Object;)I
    .locals 0

    .line 1
    and-int/lit8 p2, p2, 0x2

    .line 2
    .line 3
    if-eqz p2, :cond_0

    .line 4
    .line 5
    const-string p1, "fonts"

    .line 6
    .line 7
    :cond_0
    invoke-static {p0, p1}, Lio/ratex/RaTeXFontLoader;->loadFromAssets(Landroid/content/Context;Ljava/lang/String;)I

    .line 8
    .line 9
    .line 10
    move-result p0

    .line 11
    return p0
.end method

.method private final resolveSystemFallback(Ljava/lang/String;)Landroid/graphics/Typeface;
    .locals 1

    .line 1
    invoke-virtual {p1}, Ljava/lang/String;->hashCode()I

    .line 2
    .line 3
    .line 4
    move-result p0

    .line 5
    const v0, -0x21553737

    .line 6
    .line 7
    .line 8
    if-eq p0, v0, :cond_1

    .line 9
    .line 10
    const v0, -0x1fa05a15

    .line 11
    .line 12
    .line 13
    if-eq p0, v0, :cond_0

    .line 14
    .line 15
    const v0, -0x144e648d

    .line 16
    .line 17
    .line 18
    if-ne p0, v0, :cond_2

    .line 19
    .line 20
    const-string p0, "CJK-Regular"

    .line 21
    .line 22
    invoke-virtual {p1, p0}, Ljava/lang/String;->equals(Ljava/lang/Object;)Z

    .line 23
    .line 24
    .line 25
    move-result p0

    .line 26
    if-nez p0, :cond_3

    .line 27
    .line 28
    goto :goto_0

    .line 29
    :cond_0
    const-string p0, "CJK-Fallback"

    .line 30
    .line 31
    invoke-virtual {p1, p0}, Ljava/lang/String;->equals(Ljava/lang/Object;)Z

    .line 32
    .line 33
    .line 34
    move-result p0

    .line 35
    if-eqz p0, :cond_2

    .line 36
    .line 37
    goto :goto_1

    .line 38
    :cond_1
    const-string p0, "Emoji-Fallback"

    .line 39
    .line 40
    invoke-virtual {p1, p0}, Ljava/lang/String;->equals(Ljava/lang/Object;)Z

    .line 41
    .line 42
    .line 43
    move-result p0

    .line 44
    if-nez p0, :cond_3

    .line 45
    .line 46
    :cond_2
    :goto_0
    const/4 p0, 0x0

    .line 47
    return-object p0

    .line 48
    :cond_3
    :goto_1
    sget-object p0, Landroid/graphics/Typeface;->DEFAULT:Landroid/graphics/Typeface;

    .line 49
    .line 50
    return-object p0
.end method
