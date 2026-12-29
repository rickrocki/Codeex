.class public final Lcom/swmansion/enriched/markdown/utils/common/BorderStyleUtilsKt;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"


# static fields
.field private static final BORDER_COLOR_EDGES:Ljava/util/LinkedHashMap;
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "Ljava/util/LinkedHashMap<",
            "Ljava/lang/String;",
            "Lcom/facebook/react/uimanager/style/LogicalEdge;",
            ">;"
        }
    .end annotation
.end field

.field private static final BORDER_RADIUS_PROPS:Ljava/util/LinkedHashMap;
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "Ljava/util/LinkedHashMap<",
            "Ljava/lang/String;",
            "Lcom/facebook/react/uimanager/style/BorderRadiusProp;",
            ">;"
        }
    .end annotation
.end field

.field private static final BORDER_WIDTH_EDGES:Ljava/util/LinkedHashMap;
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "Ljava/util/LinkedHashMap<",
            "Ljava/lang/String;",
            "Lcom/facebook/react/uimanager/style/LogicalEdge;",
            ">;"
        }
    .end annotation
.end field


# direct methods
.method static constructor <clinit>()V
    .locals 21

    .line 1
    sget-object v0, Lcom/facebook/react/uimanager/style/LogicalEdge;->ALL:Lcom/facebook/react/uimanager/style/LogicalEdge;

    .line 2
    .line 3
    new-instance v1, Li12;

    .line 4
    .line 5
    const-string v2, "borderWidth"

    .line 6
    .line 7
    invoke-direct {v1, v2, v0}, Li12;-><init>(Ljava/lang/Object;Ljava/lang/Object;)V

    .line 8
    .line 9
    .line 10
    sget-object v8, Lcom/facebook/react/uimanager/style/LogicalEdge;->LEFT:Lcom/facebook/react/uimanager/style/LogicalEdge;

    .line 11
    .line 12
    new-instance v2, Li12;

    .line 13
    .line 14
    const-string v3, "borderLeftWidth"

    .line 15
    .line 16
    invoke-direct {v2, v3, v8}, Li12;-><init>(Ljava/lang/Object;Ljava/lang/Object;)V

    .line 17
    .line 18
    .line 19
    sget-object v9, Lcom/facebook/react/uimanager/style/LogicalEdge;->RIGHT:Lcom/facebook/react/uimanager/style/LogicalEdge;

    .line 20
    .line 21
    new-instance v3, Li12;

    .line 22
    .line 23
    const-string v4, "borderRightWidth"

    .line 24
    .line 25
    invoke-direct {v3, v4, v9}, Li12;-><init>(Ljava/lang/Object;Ljava/lang/Object;)V

    .line 26
    .line 27
    .line 28
    sget-object v10, Lcom/facebook/react/uimanager/style/LogicalEdge;->TOP:Lcom/facebook/react/uimanager/style/LogicalEdge;

    .line 29
    .line 30
    new-instance v4, Li12;

    .line 31
    .line 32
    const-string v5, "borderTopWidth"

    .line 33
    .line 34
    invoke-direct {v4, v5, v10}, Li12;-><init>(Ljava/lang/Object;Ljava/lang/Object;)V

    .line 35
    .line 36
    .line 37
    sget-object v11, Lcom/facebook/react/uimanager/style/LogicalEdge;->BOTTOM:Lcom/facebook/react/uimanager/style/LogicalEdge;

    .line 38
    .line 39
    new-instance v5, Li12;

    .line 40
    .line 41
    const-string v6, "borderBottomWidth"

    .line 42
    .line 43
    invoke-direct {v5, v6, v11}, Li12;-><init>(Ljava/lang/Object;Ljava/lang/Object;)V

    .line 44
    .line 45
    .line 46
    sget-object v12, Lcom/facebook/react/uimanager/style/LogicalEdge;->START:Lcom/facebook/react/uimanager/style/LogicalEdge;

    .line 47
    .line 48
    new-instance v6, Li12;

    .line 49
    .line 50
    const-string v7, "borderStartWidth"

    .line 51
    .line 52
    invoke-direct {v6, v7, v12}, Li12;-><init>(Ljava/lang/Object;Ljava/lang/Object;)V

    .line 53
    .line 54
    .line 55
    sget-object v13, Lcom/facebook/react/uimanager/style/LogicalEdge;->END:Lcom/facebook/react/uimanager/style/LogicalEdge;

    .line 56
    .line 57
    new-instance v7, Li12;

    .line 58
    .line 59
    const-string v14, "borderEndWidth"

    .line 60
    .line 61
    invoke-direct {v7, v14, v13}, Li12;-><init>(Ljava/lang/Object;Ljava/lang/Object;)V

    .line 62
    .line 63
    .line 64
    filled-new-array/range {v1 .. v7}, [Li12;

    .line 65
    .line 66
    .line 67
    move-result-object v1

    .line 68
    invoke-static {v1}, Lfp1;->c([Li12;)Ljava/util/LinkedHashMap;

    .line 69
    .line 70
    .line 71
    move-result-object v1

    .line 72
    sput-object v1, Lcom/swmansion/enriched/markdown/utils/common/BorderStyleUtilsKt;->BORDER_WIDTH_EDGES:Ljava/util/LinkedHashMap;

    .line 73
    .line 74
    new-instance v14, Li12;

    .line 75
    .line 76
    const-string v1, "borderColor"

    .line 77
    .line 78
    invoke-direct {v14, v1, v0}, Li12;-><init>(Ljava/lang/Object;Ljava/lang/Object;)V

    .line 79
    .line 80
    .line 81
    new-instance v15, Li12;

    .line 82
    .line 83
    const-string v0, "borderLeftColor"

    .line 84
    .line 85
    invoke-direct {v15, v0, v8}, Li12;-><init>(Ljava/lang/Object;Ljava/lang/Object;)V

    .line 86
    .line 87
    .line 88
    new-instance v0, Li12;

    .line 89
    .line 90
    const-string v1, "borderRightColor"

    .line 91
    .line 92
    invoke-direct {v0, v1, v9}, Li12;-><init>(Ljava/lang/Object;Ljava/lang/Object;)V

    .line 93
    .line 94
    .line 95
    new-instance v1, Li12;

    .line 96
    .line 97
    const-string v2, "borderTopColor"

    .line 98
    .line 99
    invoke-direct {v1, v2, v10}, Li12;-><init>(Ljava/lang/Object;Ljava/lang/Object;)V

    .line 100
    .line 101
    .line 102
    new-instance v2, Li12;

    .line 103
    .line 104
    const-string v3, "borderBottomColor"

    .line 105
    .line 106
    invoke-direct {v2, v3, v11}, Li12;-><init>(Ljava/lang/Object;Ljava/lang/Object;)V

    .line 107
    .line 108
    .line 109
    new-instance v3, Li12;

    .line 110
    .line 111
    const-string v4, "borderStartColor"

    .line 112
    .line 113
    invoke-direct {v3, v4, v12}, Li12;-><init>(Ljava/lang/Object;Ljava/lang/Object;)V

    .line 114
    .line 115
    .line 116
    new-instance v4, Li12;

    .line 117
    .line 118
    const-string v5, "borderEndColor"

    .line 119
    .line 120
    invoke-direct {v4, v5, v13}, Li12;-><init>(Ljava/lang/Object;Ljava/lang/Object;)V

    .line 121
    .line 122
    .line 123
    move-object/from16 v16, v0

    .line 124
    .line 125
    move-object/from16 v17, v1

    .line 126
    .line 127
    move-object/from16 v18, v2

    .line 128
    .line 129
    move-object/from16 v19, v3

    .line 130
    .line 131
    move-object/from16 v20, v4

    .line 132
    .line 133
    filled-new-array/range {v14 .. v20}, [Li12;

    .line 134
    .line 135
    .line 136
    move-result-object v0

    .line 137
    invoke-static {v0}, Lfp1;->c([Li12;)Ljava/util/LinkedHashMap;

    .line 138
    .line 139
    .line 140
    move-result-object v0

    .line 141
    sput-object v0, Lcom/swmansion/enriched/markdown/utils/common/BorderStyleUtilsKt;->BORDER_COLOR_EDGES:Ljava/util/LinkedHashMap;

    .line 142
    .line 143
    sget-object v0, Lcom/facebook/react/uimanager/style/BorderRadiusProp;->BORDER_RADIUS:Lcom/facebook/react/uimanager/style/BorderRadiusProp;

    .line 144
    .line 145
    new-instance v1, Li12;

    .line 146
    .line 147
    const-string v2, "borderRadius"

    .line 148
    .line 149
    invoke-direct {v1, v2, v0}, Li12;-><init>(Ljava/lang/Object;Ljava/lang/Object;)V

    .line 150
    .line 151
    .line 152
    sget-object v0, Lcom/facebook/react/uimanager/style/BorderRadiusProp;->BORDER_TOP_LEFT_RADIUS:Lcom/facebook/react/uimanager/style/BorderRadiusProp;

    .line 153
    .line 154
    new-instance v2, Li12;

    .line 155
    .line 156
    const-string v3, "borderTopLeftRadius"

    .line 157
    .line 158
    invoke-direct {v2, v3, v0}, Li12;-><init>(Ljava/lang/Object;Ljava/lang/Object;)V

    .line 159
    .line 160
    .line 161
    sget-object v0, Lcom/facebook/react/uimanager/style/BorderRadiusProp;->BORDER_TOP_RIGHT_RADIUS:Lcom/facebook/react/uimanager/style/BorderRadiusProp;

    .line 162
    .line 163
    new-instance v3, Li12;

    .line 164
    .line 165
    const-string v4, "borderTopRightRadius"

    .line 166
    .line 167
    invoke-direct {v3, v4, v0}, Li12;-><init>(Ljava/lang/Object;Ljava/lang/Object;)V

    .line 168
    .line 169
    .line 170
    sget-object v0, Lcom/facebook/react/uimanager/style/BorderRadiusProp;->BORDER_BOTTOM_RIGHT_RADIUS:Lcom/facebook/react/uimanager/style/BorderRadiusProp;

    .line 171
    .line 172
    new-instance v4, Li12;

    .line 173
    .line 174
    const-string v5, "borderBottomRightRadius"

    .line 175
    .line 176
    invoke-direct {v4, v5, v0}, Li12;-><init>(Ljava/lang/Object;Ljava/lang/Object;)V

    .line 177
    .line 178
    .line 179
    sget-object v0, Lcom/facebook/react/uimanager/style/BorderRadiusProp;->BORDER_BOTTOM_LEFT_RADIUS:Lcom/facebook/react/uimanager/style/BorderRadiusProp;

    .line 180
    .line 181
    new-instance v5, Li12;

    .line 182
    .line 183
    const-string v6, "borderBottomLeftRadius"

    .line 184
    .line 185
    invoke-direct {v5, v6, v0}, Li12;-><init>(Ljava/lang/Object;Ljava/lang/Object;)V

    .line 186
    .line 187
    .line 188
    sget-object v0, Lcom/facebook/react/uimanager/style/BorderRadiusProp;->BORDER_TOP_START_RADIUS:Lcom/facebook/react/uimanager/style/BorderRadiusProp;

    .line 189
    .line 190
    new-instance v6, Li12;

    .line 191
    .line 192
    const-string v7, "borderTopStartRadius"

    .line 193
    .line 194
    invoke-direct {v6, v7, v0}, Li12;-><init>(Ljava/lang/Object;Ljava/lang/Object;)V

    .line 195
    .line 196
    .line 197
    sget-object v0, Lcom/facebook/react/uimanager/style/BorderRadiusProp;->BORDER_TOP_END_RADIUS:Lcom/facebook/react/uimanager/style/BorderRadiusProp;

    .line 198
    .line 199
    new-instance v7, Li12;

    .line 200
    .line 201
    const-string v8, "borderTopEndRadius"

    .line 202
    .line 203
    invoke-direct {v7, v8, v0}, Li12;-><init>(Ljava/lang/Object;Ljava/lang/Object;)V

    .line 204
    .line 205
    .line 206
    sget-object v0, Lcom/facebook/react/uimanager/style/BorderRadiusProp;->BORDER_BOTTOM_START_RADIUS:Lcom/facebook/react/uimanager/style/BorderRadiusProp;

    .line 207
    .line 208
    new-instance v8, Li12;

    .line 209
    .line 210
    const-string v9, "borderBottomStartRadius"

    .line 211
    .line 212
    invoke-direct {v8, v9, v0}, Li12;-><init>(Ljava/lang/Object;Ljava/lang/Object;)V

    .line 213
    .line 214
    .line 215
    sget-object v0, Lcom/facebook/react/uimanager/style/BorderRadiusProp;->BORDER_BOTTOM_END_RADIUS:Lcom/facebook/react/uimanager/style/BorderRadiusProp;

    .line 216
    .line 217
    new-instance v9, Li12;

    .line 218
    .line 219
    const-string v10, "borderBottomEndRadius"

    .line 220
    .line 221
    invoke-direct {v9, v10, v0}, Li12;-><init>(Ljava/lang/Object;Ljava/lang/Object;)V

    .line 222
    .line 223
    .line 224
    sget-object v0, Lcom/facebook/react/uimanager/style/BorderRadiusProp;->BORDER_END_END_RADIUS:Lcom/facebook/react/uimanager/style/BorderRadiusProp;

    .line 225
    .line 226
    new-instance v10, Li12;

    .line 227
    .line 228
    const-string v11, "borderEndEndRadius"

    .line 229
    .line 230
    invoke-direct {v10, v11, v0}, Li12;-><init>(Ljava/lang/Object;Ljava/lang/Object;)V

    .line 231
    .line 232
    .line 233
    sget-object v0, Lcom/facebook/react/uimanager/style/BorderRadiusProp;->BORDER_END_START_RADIUS:Lcom/facebook/react/uimanager/style/BorderRadiusProp;

    .line 234
    .line 235
    new-instance v11, Li12;

    .line 236
    .line 237
    const-string v12, "borderEndStartRadius"

    .line 238
    .line 239
    invoke-direct {v11, v12, v0}, Li12;-><init>(Ljava/lang/Object;Ljava/lang/Object;)V

    .line 240
    .line 241
    .line 242
    sget-object v0, Lcom/facebook/react/uimanager/style/BorderRadiusProp;->BORDER_START_END_RADIUS:Lcom/facebook/react/uimanager/style/BorderRadiusProp;

    .line 243
    .line 244
    new-instance v12, Li12;

    .line 245
    .line 246
    const-string v13, "borderStartEndRadius"

    .line 247
    .line 248
    invoke-direct {v12, v13, v0}, Li12;-><init>(Ljava/lang/Object;Ljava/lang/Object;)V

    .line 249
    .line 250
    .line 251
    sget-object v0, Lcom/facebook/react/uimanager/style/BorderRadiusProp;->BORDER_START_START_RADIUS:Lcom/facebook/react/uimanager/style/BorderRadiusProp;

    .line 252
    .line 253
    new-instance v13, Li12;

    .line 254
    .line 255
    const-string v14, "borderStartStartRadius"

    .line 256
    .line 257
    invoke-direct {v13, v14, v0}, Li12;-><init>(Ljava/lang/Object;Ljava/lang/Object;)V

    .line 258
    .line 259
    .line 260
    filled-new-array/range {v1 .. v13}, [Li12;

    .line 261
    .line 262
    .line 263
    move-result-object v0

    .line 264
    invoke-static {v0}, Lfp1;->c([Li12;)Ljava/util/LinkedHashMap;

    .line 265
    .line 266
    .line 267
    move-result-object v0

    .line 268
    sput-object v0, Lcom/swmansion/enriched/markdown/utils/common/BorderStyleUtilsKt;->BORDER_RADIUS_PROPS:Ljava/util/LinkedHashMap;

    .line 269
    .line 270
    return-void
.end method

.method public static final applyReactBorderProps(Landroid/view/View;Lcom/facebook/react/uimanager/ReactStylesDiffMap;)V
    .locals 7

    .line 1
    invoke-virtual {p0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 5
    .line 6
    .line 7
    sget-object v0, Lcom/swmansion/enriched/markdown/utils/common/BorderStyleUtilsKt;->BORDER_WIDTH_EDGES:Ljava/util/LinkedHashMap;

    .line 8
    .line 9
    invoke-interface {v0}, Ljava/util/Map;->entrySet()Ljava/util/Set;

    .line 10
    .line 11
    .line 12
    move-result-object v0

    .line 13
    invoke-interface {v0}, Ljava/util/Set;->iterator()Ljava/util/Iterator;

    .line 14
    .line 15
    .line 16
    move-result-object v0

    .line 17
    :cond_0
    :goto_0
    invoke-interface {v0}, Ljava/util/Iterator;->hasNext()Z

    .line 18
    .line 19
    .line 20
    move-result v1

    .line 21
    const/4 v2, 0x0

    .line 22
    if-eqz v1, :cond_2

    .line 23
    .line 24
    invoke-interface {v0}, Ljava/util/Iterator;->next()Ljava/lang/Object;

    .line 25
    .line 26
    .line 27
    move-result-object v1

    .line 28
    check-cast v1, Ljava/util/Map$Entry;

    .line 29
    .line 30
    invoke-interface {v1}, Ljava/util/Map$Entry;->getKey()Ljava/lang/Object;

    .line 31
    .line 32
    .line 33
    move-result-object v3

    .line 34
    check-cast v3, Ljava/lang/String;

    .line 35
    .line 36
    invoke-interface {v1}, Ljava/util/Map$Entry;->getValue()Ljava/lang/Object;

    .line 37
    .line 38
    .line 39
    move-result-object v1

    .line 40
    check-cast v1, Lcom/facebook/react/uimanager/style/LogicalEdge;

    .line 41
    .line 42
    invoke-virtual {p1, v3}, Lcom/facebook/react/uimanager/ReactStylesDiffMap;->hasKey(Ljava/lang/String;)Z

    .line 43
    .line 44
    .line 45
    move-result v4

    .line 46
    if-eqz v4, :cond_0

    .line 47
    .line 48
    invoke-virtual {p1, v3}, Lcom/facebook/react/uimanager/ReactStylesDiffMap;->isNull(Ljava/lang/String;)Z

    .line 49
    .line 50
    .line 51
    move-result v4

    .line 52
    if-nez v4, :cond_1

    .line 53
    .line 54
    const/high16 v4, 0x7fc00000    # Float.NaN

    .line 55
    .line 56
    invoke-virtual {p1, v3, v4}, Lcom/facebook/react/uimanager/ReactStylesDiffMap;->getFloat(Ljava/lang/String;F)F

    .line 57
    .line 58
    .line 59
    move-result v3

    .line 60
    invoke-static {v3}, Ljava/lang/Float;->valueOf(F)Ljava/lang/Float;

    .line 61
    .line 62
    .line 63
    move-result-object v3

    .line 64
    invoke-virtual {v3}, Ljava/lang/Number;->floatValue()F

    .line 65
    .line 66
    .line 67
    move-result v4

    .line 68
    invoke-static {v4}, Ljava/lang/Float;->isNaN(F)Z

    .line 69
    .line 70
    .line 71
    move-result v4

    .line 72
    if-nez v4, :cond_1

    .line 73
    .line 74
    move-object v2, v3

    .line 75
    :cond_1
    invoke-static {p0, v1, v2}, Lcom/facebook/react/uimanager/BackgroundStyleApplicator;->setBorderWidth(Landroid/view/View;Lcom/facebook/react/uimanager/style/LogicalEdge;Ljava/lang/Float;)V

    .line 76
    .line 77
    .line 78
    goto :goto_0

    .line 79
    :cond_2
    sget-object v0, Lcom/swmansion/enriched/markdown/utils/common/BorderStyleUtilsKt;->BORDER_COLOR_EDGES:Ljava/util/LinkedHashMap;

    .line 80
    .line 81
    invoke-virtual {v0}, Ljava/util/LinkedHashMap;->keySet()Ljava/util/Set;

    .line 82
    .line 83
    .line 84
    move-result-object v0

    .line 85
    invoke-virtual {v0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 86
    .line 87
    .line 88
    invoke-interface {v0}, Ljava/util/Collection;->isEmpty()Z

    .line 89
    .line 90
    .line 91
    move-result v1

    .line 92
    if-nez v1, :cond_6

    .line 93
    .line 94
    invoke-interface {v0}, Ljava/lang/Iterable;->iterator()Ljava/util/Iterator;

    .line 95
    .line 96
    .line 97
    move-result-object v0

    .line 98
    :cond_3
    invoke-interface {v0}, Ljava/util/Iterator;->hasNext()Z

    .line 99
    .line 100
    .line 101
    move-result v1

    .line 102
    if-eqz v1, :cond_6

    .line 103
    .line 104
    invoke-interface {v0}, Ljava/util/Iterator;->next()Ljava/lang/Object;

    .line 105
    .line 106
    .line 107
    move-result-object v1

    .line 108
    check-cast v1, Ljava/lang/String;

    .line 109
    .line 110
    invoke-virtual {v1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 111
    .line 112
    .line 113
    invoke-virtual {p1, v1}, Lcom/facebook/react/uimanager/ReactStylesDiffMap;->hasKey(Ljava/lang/String;)Z

    .line 114
    .line 115
    .line 116
    move-result v1

    .line 117
    if-eqz v1, :cond_3

    .line 118
    .line 119
    invoke-virtual {p1}, Lcom/facebook/react/uimanager/ReactStylesDiffMap;->toMap()Ljava/util/Map;

    .line 120
    .line 121
    .line 122
    move-result-object v0

    .line 123
    sget-object v1, Lcom/swmansion/enriched/markdown/utils/common/BorderStyleUtilsKt;->BORDER_COLOR_EDGES:Ljava/util/LinkedHashMap;

    .line 124
    .line 125
    invoke-interface {v1}, Ljava/util/Map;->entrySet()Ljava/util/Set;

    .line 126
    .line 127
    .line 128
    move-result-object v1

    .line 129
    invoke-interface {v1}, Ljava/util/Set;->iterator()Ljava/util/Iterator;

    .line 130
    .line 131
    .line 132
    move-result-object v1

    .line 133
    :cond_4
    :goto_1
    invoke-interface {v1}, Ljava/util/Iterator;->hasNext()Z

    .line 134
    .line 135
    .line 136
    move-result v3

    .line 137
    if-eqz v3, :cond_6

    .line 138
    .line 139
    invoke-interface {v1}, Ljava/util/Iterator;->next()Ljava/lang/Object;

    .line 140
    .line 141
    .line 142
    move-result-object v3

    .line 143
    check-cast v3, Ljava/util/Map$Entry;

    .line 144
    .line 145
    invoke-interface {v3}, Ljava/util/Map$Entry;->getKey()Ljava/lang/Object;

    .line 146
    .line 147
    .line 148
    move-result-object v4

    .line 149
    check-cast v4, Ljava/lang/String;

    .line 150
    .line 151
    invoke-interface {v3}, Ljava/util/Map$Entry;->getValue()Ljava/lang/Object;

    .line 152
    .line 153
    .line 154
    move-result-object v3

    .line 155
    check-cast v3, Lcom/facebook/react/uimanager/style/LogicalEdge;

    .line 156
    .line 157
    invoke-virtual {p1, v4}, Lcom/facebook/react/uimanager/ReactStylesDiffMap;->hasKey(Ljava/lang/String;)Z

    .line 158
    .line 159
    .line 160
    move-result v5

    .line 161
    if-eqz v5, :cond_4

    .line 162
    .line 163
    invoke-virtual {p1, v4}, Lcom/facebook/react/uimanager/ReactStylesDiffMap;->isNull(Ljava/lang/String;)Z

    .line 164
    .line 165
    .line 166
    move-result v5

    .line 167
    if-eqz v5, :cond_5

    .line 168
    .line 169
    move-object v4, v2

    .line 170
    goto :goto_2

    .line 171
    :cond_5
    invoke-interface {v0, v4}, Ljava/util/Map;->get(Ljava/lang/Object;)Ljava/lang/Object;

    .line 172
    .line 173
    .line 174
    move-result-object v4

    .line 175
    invoke-virtual {p0}, Landroid/view/View;->getContext()Landroid/content/Context;

    .line 176
    .line 177
    .line 178
    move-result-object v5

    .line 179
    invoke-virtual {v5}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 180
    .line 181
    .line 182
    invoke-static {v4, v5}, Lcom/facebook/react/bridge/ColorPropConverter;->getColor(Ljava/lang/Object;Landroid/content/Context;)Ljava/lang/Integer;

    .line 183
    .line 184
    .line 185
    move-result-object v4

    .line 186
    :goto_2
    invoke-static {p0, v3, v4}, Lcom/facebook/react/uimanager/BackgroundStyleApplicator;->setBorderColor(Landroid/view/View;Lcom/facebook/react/uimanager/style/LogicalEdge;Ljava/lang/Integer;)V

    .line 187
    .line 188
    .line 189
    goto :goto_1

    .line 190
    :cond_6
    const-string v0, "borderStyle"

    .line 191
    .line 192
    invoke-virtual {p1, v0}, Lcom/facebook/react/uimanager/ReactStylesDiffMap;->hasKey(Ljava/lang/String;)Z

    .line 193
    .line 194
    .line 195
    move-result v1

    .line 196
    if-eqz v1, :cond_9

    .line 197
    .line 198
    invoke-virtual {p1, v0}, Lcom/facebook/react/uimanager/ReactStylesDiffMap;->isNull(Ljava/lang/String;)Z

    .line 199
    .line 200
    .line 201
    move-result v1

    .line 202
    if-eqz v1, :cond_7

    .line 203
    .line 204
    move-object v0, v2

    .line 205
    goto :goto_3

    .line 206
    :cond_7
    sget-object v1, Lcom/facebook/react/uimanager/style/BorderStyle;->Companion:Lcom/facebook/react/uimanager/style/BorderStyle$Companion;

    .line 207
    .line 208
    invoke-virtual {p1, v0}, Lcom/facebook/react/uimanager/ReactStylesDiffMap;->getString(Ljava/lang/String;)Ljava/lang/String;

    .line 209
    .line 210
    .line 211
    move-result-object v0

    .line 212
    if-nez v0, :cond_8

    .line 213
    .line 214
    const-string v0, ""

    .line 215
    .line 216
    :cond_8
    invoke-virtual {v1, v0}, Lcom/facebook/react/uimanager/style/BorderStyle$Companion;->fromString(Ljava/lang/String;)Lcom/facebook/react/uimanager/style/BorderStyle;

    .line 217
    .line 218
    .line 219
    move-result-object v0

    .line 220
    :goto_3
    invoke-static {p0, v0}, Lcom/facebook/react/uimanager/BackgroundStyleApplicator;->setBorderStyle(Landroid/view/View;Lcom/facebook/react/uimanager/style/BorderStyle;)V

    .line 221
    .line 222
    .line 223
    :cond_9
    sget-object v0, Lcom/swmansion/enriched/markdown/utils/common/BorderStyleUtilsKt;->BORDER_RADIUS_PROPS:Ljava/util/LinkedHashMap;

    .line 224
    .line 225
    invoke-interface {v0}, Ljava/util/Map;->entrySet()Ljava/util/Set;

    .line 226
    .line 227
    .line 228
    move-result-object v0

    .line 229
    invoke-interface {v0}, Ljava/util/Set;->iterator()Ljava/util/Iterator;

    .line 230
    .line 231
    .line 232
    move-result-object v0

    .line 233
    :cond_a
    :goto_4
    invoke-interface {v0}, Ljava/util/Iterator;->hasNext()Z

    .line 234
    .line 235
    .line 236
    move-result v1

    .line 237
    if-eqz v1, :cond_c

    .line 238
    .line 239
    invoke-interface {v0}, Ljava/util/Iterator;->next()Ljava/lang/Object;

    .line 240
    .line 241
    .line 242
    move-result-object v1

    .line 243
    check-cast v1, Ljava/util/Map$Entry;

    .line 244
    .line 245
    invoke-interface {v1}, Ljava/util/Map$Entry;->getKey()Ljava/lang/Object;

    .line 246
    .line 247
    .line 248
    move-result-object v3

    .line 249
    check-cast v3, Ljava/lang/String;

    .line 250
    .line 251
    invoke-interface {v1}, Ljava/util/Map$Entry;->getValue()Ljava/lang/Object;

    .line 252
    .line 253
    .line 254
    move-result-object v1

    .line 255
    check-cast v1, Lcom/facebook/react/uimanager/style/BorderRadiusProp;

    .line 256
    .line 257
    invoke-virtual {p1, v3}, Lcom/facebook/react/uimanager/ReactStylesDiffMap;->hasKey(Ljava/lang/String;)Z

    .line 258
    .line 259
    .line 260
    move-result v4

    .line 261
    if-eqz v4, :cond_a

    .line 262
    .line 263
    invoke-virtual {p1, v3}, Lcom/facebook/react/uimanager/ReactStylesDiffMap;->isNull(Ljava/lang/String;)Z

    .line 264
    .line 265
    .line 266
    move-result v4

    .line 267
    if-eqz v4, :cond_b

    .line 268
    .line 269
    move-object v3, v2

    .line 270
    goto :goto_5

    .line 271
    :cond_b
    sget-object v4, Lcom/facebook/react/uimanager/LengthPercentage;->Companion:Lcom/facebook/react/uimanager/LengthPercentage$Companion;

    .line 272
    .line 273
    invoke-virtual {p1, v3}, Lcom/facebook/react/uimanager/ReactStylesDiffMap;->getDynamic(Ljava/lang/String;)Lcom/facebook/react/bridge/Dynamic;

    .line 274
    .line 275
    .line 276
    move-result-object v3

    .line 277
    const/4 v5, 0x0

    .line 278
    const/4 v6, 0x2

    .line 279
    invoke-static {v4, v3, v5, v6, v2}, Lcom/facebook/react/uimanager/LengthPercentage$Companion;->setFromDynamic$default(Lcom/facebook/react/uimanager/LengthPercentage$Companion;Lcom/facebook/react/bridge/Dynamic;ZILjava/lang/Object;)Lcom/facebook/react/uimanager/LengthPercentage;

    .line 280
    .line 281
    .line 282
    move-result-object v3

    .line 283
    :goto_5
    invoke-static {p0, v1, v3}, Lcom/facebook/react/uimanager/BackgroundStyleApplicator;->setBorderRadius(Landroid/view/View;Lcom/facebook/react/uimanager/style/BorderRadiusProp;Lcom/facebook/react/uimanager/LengthPercentage;)V

    .line 284
    .line 285
    .line 286
    goto :goto_4

    .line 287
    :cond_c
    return-void
.end method
