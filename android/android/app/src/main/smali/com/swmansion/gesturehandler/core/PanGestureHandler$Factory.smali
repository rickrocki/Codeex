.class public final Lcom/swmansion/gesturehandler/core/PanGestureHandler$Factory;
.super Lcom/swmansion/gesturehandler/core/GestureHandler$Factory;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"


# annotations
.annotation system Ldalvik/annotation/EnclosingClass;
    value = Lcom/swmansion/gesturehandler/core/PanGestureHandler;
.end annotation

.annotation system Ldalvik/annotation/InnerClass;
    accessFlags = 0x19
    name = "Factory"
.end annotation

.annotation system Ldalvik/annotation/MemberClasses;
    value = {
        Lcom/swmansion/gesturehandler/core/PanGestureHandler$Factory$Companion;
    }
.end annotation

.annotation system Ldalvik/annotation/Signature;
    value = {
        "Lcom/swmansion/gesturehandler/core/GestureHandler$Factory<",
        "Lcom/swmansion/gesturehandler/core/PanGestureHandler;",
        ">;"
    }
.end annotation


# static fields
.field public static final Companion:Lcom/swmansion/gesturehandler/core/PanGestureHandler$Factory$Companion;

.field private static final KEY_ACTIVATE_AFTER_LONG_PRESS:Ljava/lang/String; = "activateAfterLongPress"

.field private static final KEY_ACTIVE_OFFSET_X_END:Ljava/lang/String; = "activeOffsetXEnd"

.field private static final KEY_ACTIVE_OFFSET_X_START:Ljava/lang/String; = "activeOffsetXStart"

.field private static final KEY_ACTIVE_OFFSET_Y_END:Ljava/lang/String; = "activeOffsetYEnd"

.field private static final KEY_ACTIVE_OFFSET_Y_START:Ljava/lang/String; = "activeOffsetYStart"

.field private static final KEY_AVG_TOUCHES:Ljava/lang/String; = "avgTouches"

.field private static final KEY_FAIL_OFFSET_RANGE_X_END:Ljava/lang/String; = "failOffsetXEnd"

.field private static final KEY_FAIL_OFFSET_RANGE_X_START:Ljava/lang/String; = "failOffsetXStart"

.field private static final KEY_FAIL_OFFSET_RANGE_Y_END:Ljava/lang/String; = "failOffsetYEnd"

.field private static final KEY_FAIL_OFFSET_RANGE_Y_START:Ljava/lang/String; = "failOffsetYStart"

.field private static final KEY_MAX_POINTERS:Ljava/lang/String; = "maxPointers"

.field private static final KEY_MIN_DIST:Ljava/lang/String; = "minDist"

.field private static final KEY_MIN_POINTERS:Ljava/lang/String; = "minPointers"

.field private static final KEY_MIN_VELOCITY:Ljava/lang/String; = "minVelocity"

.field private static final KEY_MIN_VELOCITY_X:Ljava/lang/String; = "minVelocityX"

.field private static final KEY_MIN_VELOCITY_Y:Ljava/lang/String; = "minVelocityY"


# instance fields
.field private final name:Ljava/lang/String;

.field private final type:Ljava/lang/Class;
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "Ljava/lang/Class<",
            "Lcom/swmansion/gesturehandler/core/PanGestureHandler;",
            ">;"
        }
    .end annotation
.end field


# direct methods
.method static constructor <clinit>()V
    .locals 2

    .line 1
    new-instance v0, Lcom/swmansion/gesturehandler/core/PanGestureHandler$Factory$Companion;

    .line 2
    .line 3
    const/4 v1, 0x0

    .line 4
    invoke-direct {v0, v1}, Lcom/swmansion/gesturehandler/core/PanGestureHandler$Factory$Companion;-><init>(Lkotlin/jvm/internal/DefaultConstructorMarker;)V

    .line 5
    .line 6
    .line 7
    sput-object v0, Lcom/swmansion/gesturehandler/core/PanGestureHandler$Factory;->Companion:Lcom/swmansion/gesturehandler/core/PanGestureHandler$Factory$Companion;

    .line 8
    .line 9
    return-void
.end method

.method public constructor <init>()V
    .locals 1

    .line 1
    invoke-direct {p0}, Lcom/swmansion/gesturehandler/core/GestureHandler$Factory;-><init>()V

    .line 2
    .line 3
    .line 4
    const-class v0, Lcom/swmansion/gesturehandler/core/PanGestureHandler;

    .line 5
    .line 6
    iput-object v0, p0, Lcom/swmansion/gesturehandler/core/PanGestureHandler$Factory;->type:Ljava/lang/Class;

    .line 7
    .line 8
    const-string v0, "PanGestureHandler"

    .line 9
    .line 10
    iput-object v0, p0, Lcom/swmansion/gesturehandler/core/PanGestureHandler$Factory;->name:Ljava/lang/String;

    .line 11
    .line 12
    return-void
.end method


# virtual methods
.method public bridge synthetic create(Landroid/content/Context;)Lcom/swmansion/gesturehandler/core/GestureHandler;
    .locals 0

    .line 7
    invoke-virtual {p0, p1}, Lcom/swmansion/gesturehandler/core/PanGestureHandler$Factory;->create(Landroid/content/Context;)Lcom/swmansion/gesturehandler/core/PanGestureHandler;

    move-result-object p0

    return-object p0
.end method

.method public create(Landroid/content/Context;)Lcom/swmansion/gesturehandler/core/PanGestureHandler;
    .locals 0

    .line 1
    new-instance p0, Lcom/swmansion/gesturehandler/core/PanGestureHandler;

    .line 2
    .line 3
    invoke-direct {p0, p1}, Lcom/swmansion/gesturehandler/core/PanGestureHandler;-><init>(Landroid/content/Context;)V

    .line 4
    .line 5
    .line 6
    return-object p0
.end method

.method public bridge synthetic createEventBuilder(Lcom/swmansion/gesturehandler/core/GestureHandler;)Lcom/swmansion/gesturehandler/react/events/eventbuilders/GestureHandlerEventDataBuilder;
    .locals 0

    .line 10
    check-cast p1, Lcom/swmansion/gesturehandler/core/PanGestureHandler;

    invoke-virtual {p0, p1}, Lcom/swmansion/gesturehandler/core/PanGestureHandler$Factory;->createEventBuilder(Lcom/swmansion/gesturehandler/core/PanGestureHandler;)Lcom/swmansion/gesturehandler/react/events/eventbuilders/PanGestureHandlerEventDataBuilder;

    move-result-object p0

    return-object p0
.end method

.method public createEventBuilder(Lcom/swmansion/gesturehandler/core/PanGestureHandler;)Lcom/swmansion/gesturehandler/react/events/eventbuilders/PanGestureHandlerEventDataBuilder;
    .locals 0

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    new-instance p0, Lcom/swmansion/gesturehandler/react/events/eventbuilders/PanGestureHandlerEventDataBuilder;

    .line 5
    .line 6
    invoke-direct {p0, p1}, Lcom/swmansion/gesturehandler/react/events/eventbuilders/PanGestureHandlerEventDataBuilder;-><init>(Lcom/swmansion/gesturehandler/core/PanGestureHandler;)V

    .line 7
    .line 8
    .line 9
    return-object p0
.end method

.method public getName()Ljava/lang/String;
    .locals 0

    .line 1
    iget-object p0, p0, Lcom/swmansion/gesturehandler/core/PanGestureHandler$Factory;->name:Ljava/lang/String;

    .line 2
    .line 3
    return-object p0
.end method

.method public getType()Ljava/lang/Class;
    .locals 0
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "()",
            "Ljava/lang/Class<",
            "Lcom/swmansion/gesturehandler/core/PanGestureHandler;",
            ">;"
        }
    .end annotation

    .line 1
    iget-object p0, p0, Lcom/swmansion/gesturehandler/core/PanGestureHandler$Factory;->type:Ljava/lang/Class;

    .line 2
    .line 3
    return-object p0
.end method

.method public bridge synthetic updateConfig(Lcom/swmansion/gesturehandler/core/GestureHandler;Lcom/facebook/react/bridge/ReadableMap;)V
    .locals 0

    .line 356
    check-cast p1, Lcom/swmansion/gesturehandler/core/PanGestureHandler;

    invoke-virtual {p0, p1, p2}, Lcom/swmansion/gesturehandler/core/PanGestureHandler$Factory;->updateConfig(Lcom/swmansion/gesturehandler/core/PanGestureHandler;Lcom/facebook/react/bridge/ReadableMap;)V

    return-void
.end method

.method public updateConfig(Lcom/swmansion/gesturehandler/core/PanGestureHandler;Lcom/facebook/react/bridge/ReadableMap;)V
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
    invoke-super {p0, p1, p2}, Lcom/swmansion/gesturehandler/core/GestureHandler$Factory;->updateConfig(Lcom/swmansion/gesturehandler/core/GestureHandler;Lcom/facebook/react/bridge/ReadableMap;)V

    .line 8
    .line 9
    .line 10
    const-string p0, "activeOffsetXStart"

    .line 11
    .line 12
    invoke-interface {p2, p0}, Lcom/facebook/react/bridge/ReadableMap;->hasKey(Ljava/lang/String;)Z

    .line 13
    .line 14
    .line 15
    move-result v0

    .line 16
    const/4 v1, 0x1

    .line 17
    if-eqz v0, :cond_0

    .line 18
    .line 19
    invoke-interface {p2, p0}, Lcom/facebook/react/bridge/ReadableMap;->getDouble(Ljava/lang/String;)D

    .line 20
    .line 21
    .line 22
    move-result-wide v2

    .line 23
    invoke-static {v2, v3}, Lcom/facebook/react/uimanager/PixelUtil;->toPixelFromDIP(D)F

    .line 24
    .line 25
    .line 26
    move-result p0

    .line 27
    invoke-static {p1, p0}, Lcom/swmansion/gesturehandler/core/PanGestureHandler;->access$setActiveOffsetXStart$p(Lcom/swmansion/gesturehandler/core/PanGestureHandler;F)V

    .line 28
    .line 29
    .line 30
    invoke-static {p1, v1}, Lcom/swmansion/gesturehandler/core/PanGestureHandler;->access$setHasCustomActivationCriteria$p(Lcom/swmansion/gesturehandler/core/PanGestureHandler;Z)V

    .line 31
    .line 32
    .line 33
    :cond_0
    const-string p0, "activeOffsetXEnd"

    .line 34
    .line 35
    invoke-interface {p2, p0}, Lcom/facebook/react/bridge/ReadableMap;->hasKey(Ljava/lang/String;)Z

    .line 36
    .line 37
    .line 38
    move-result v0

    .line 39
    if-eqz v0, :cond_1

    .line 40
    .line 41
    invoke-interface {p2, p0}, Lcom/facebook/react/bridge/ReadableMap;->getDouble(Ljava/lang/String;)D

    .line 42
    .line 43
    .line 44
    move-result-wide v2

    .line 45
    invoke-static {v2, v3}, Lcom/facebook/react/uimanager/PixelUtil;->toPixelFromDIP(D)F

    .line 46
    .line 47
    .line 48
    move-result p0

    .line 49
    invoke-static {p1, p0}, Lcom/swmansion/gesturehandler/core/PanGestureHandler;->access$setActiveOffsetXEnd$p(Lcom/swmansion/gesturehandler/core/PanGestureHandler;F)V

    .line 50
    .line 51
    .line 52
    invoke-static {p1, v1}, Lcom/swmansion/gesturehandler/core/PanGestureHandler;->access$setHasCustomActivationCriteria$p(Lcom/swmansion/gesturehandler/core/PanGestureHandler;Z)V

    .line 53
    .line 54
    .line 55
    :cond_1
    const-string p0, "failOffsetXStart"

    .line 56
    .line 57
    invoke-interface {p2, p0}, Lcom/facebook/react/bridge/ReadableMap;->hasKey(Ljava/lang/String;)Z

    .line 58
    .line 59
    .line 60
    move-result v0

    .line 61
    if-eqz v0, :cond_2

    .line 62
    .line 63
    invoke-interface {p2, p0}, Lcom/facebook/react/bridge/ReadableMap;->getDouble(Ljava/lang/String;)D

    .line 64
    .line 65
    .line 66
    move-result-wide v2

    .line 67
    invoke-static {v2, v3}, Lcom/facebook/react/uimanager/PixelUtil;->toPixelFromDIP(D)F

    .line 68
    .line 69
    .line 70
    move-result p0

    .line 71
    invoke-static {p1, p0}, Lcom/swmansion/gesturehandler/core/PanGestureHandler;->access$setFailOffsetXStart$p(Lcom/swmansion/gesturehandler/core/PanGestureHandler;F)V

    .line 72
    .line 73
    .line 74
    invoke-static {p1, v1}, Lcom/swmansion/gesturehandler/core/PanGestureHandler;->access$setHasCustomActivationCriteria$p(Lcom/swmansion/gesturehandler/core/PanGestureHandler;Z)V

    .line 75
    .line 76
    .line 77
    :cond_2
    const-string p0, "failOffsetXEnd"

    .line 78
    .line 79
    invoke-interface {p2, p0}, Lcom/facebook/react/bridge/ReadableMap;->hasKey(Ljava/lang/String;)Z

    .line 80
    .line 81
    .line 82
    move-result v0

    .line 83
    if-eqz v0, :cond_3

    .line 84
    .line 85
    invoke-interface {p2, p0}, Lcom/facebook/react/bridge/ReadableMap;->getDouble(Ljava/lang/String;)D

    .line 86
    .line 87
    .line 88
    move-result-wide v2

    .line 89
    invoke-static {v2, v3}, Lcom/facebook/react/uimanager/PixelUtil;->toPixelFromDIP(D)F

    .line 90
    .line 91
    .line 92
    move-result p0

    .line 93
    invoke-static {p1, p0}, Lcom/swmansion/gesturehandler/core/PanGestureHandler;->access$setFailOffsetXEnd$p(Lcom/swmansion/gesturehandler/core/PanGestureHandler;F)V

    .line 94
    .line 95
    .line 96
    invoke-static {p1, v1}, Lcom/swmansion/gesturehandler/core/PanGestureHandler;->access$setHasCustomActivationCriteria$p(Lcom/swmansion/gesturehandler/core/PanGestureHandler;Z)V

    .line 97
    .line 98
    .line 99
    :cond_3
    const-string p0, "activeOffsetYStart"

    .line 100
    .line 101
    invoke-interface {p2, p0}, Lcom/facebook/react/bridge/ReadableMap;->hasKey(Ljava/lang/String;)Z

    .line 102
    .line 103
    .line 104
    move-result v0

    .line 105
    if-eqz v0, :cond_4

    .line 106
    .line 107
    invoke-interface {p2, p0}, Lcom/facebook/react/bridge/ReadableMap;->getDouble(Ljava/lang/String;)D

    .line 108
    .line 109
    .line 110
    move-result-wide v2

    .line 111
    invoke-static {v2, v3}, Lcom/facebook/react/uimanager/PixelUtil;->toPixelFromDIP(D)F

    .line 112
    .line 113
    .line 114
    move-result p0

    .line 115
    invoke-static {p1, p0}, Lcom/swmansion/gesturehandler/core/PanGestureHandler;->access$setActiveOffsetYStart$p(Lcom/swmansion/gesturehandler/core/PanGestureHandler;F)V

    .line 116
    .line 117
    .line 118
    invoke-static {p1, v1}, Lcom/swmansion/gesturehandler/core/PanGestureHandler;->access$setHasCustomActivationCriteria$p(Lcom/swmansion/gesturehandler/core/PanGestureHandler;Z)V

    .line 119
    .line 120
    .line 121
    :cond_4
    const-string p0, "activeOffsetYEnd"

    .line 122
    .line 123
    invoke-interface {p2, p0}, Lcom/facebook/react/bridge/ReadableMap;->hasKey(Ljava/lang/String;)Z

    .line 124
    .line 125
    .line 126
    move-result v0

    .line 127
    if-eqz v0, :cond_5

    .line 128
    .line 129
    invoke-interface {p2, p0}, Lcom/facebook/react/bridge/ReadableMap;->getDouble(Ljava/lang/String;)D

    .line 130
    .line 131
    .line 132
    move-result-wide v2

    .line 133
    invoke-static {v2, v3}, Lcom/facebook/react/uimanager/PixelUtil;->toPixelFromDIP(D)F

    .line 134
    .line 135
    .line 136
    move-result p0

    .line 137
    invoke-static {p1, p0}, Lcom/swmansion/gesturehandler/core/PanGestureHandler;->access$setActiveOffsetYEnd$p(Lcom/swmansion/gesturehandler/core/PanGestureHandler;F)V

    .line 138
    .line 139
    .line 140
    invoke-static {p1, v1}, Lcom/swmansion/gesturehandler/core/PanGestureHandler;->access$setHasCustomActivationCriteria$p(Lcom/swmansion/gesturehandler/core/PanGestureHandler;Z)V

    .line 141
    .line 142
    .line 143
    :cond_5
    const-string p0, "failOffsetYStart"

    .line 144
    .line 145
    invoke-interface {p2, p0}, Lcom/facebook/react/bridge/ReadableMap;->hasKey(Ljava/lang/String;)Z

    .line 146
    .line 147
    .line 148
    move-result v0

    .line 149
    if-eqz v0, :cond_6

    .line 150
    .line 151
    invoke-interface {p2, p0}, Lcom/facebook/react/bridge/ReadableMap;->getDouble(Ljava/lang/String;)D

    .line 152
    .line 153
    .line 154
    move-result-wide v2

    .line 155
    invoke-static {v2, v3}, Lcom/facebook/react/uimanager/PixelUtil;->toPixelFromDIP(D)F

    .line 156
    .line 157
    .line 158
    move-result p0

    .line 159
    invoke-static {p1, p0}, Lcom/swmansion/gesturehandler/core/PanGestureHandler;->access$setFailOffsetYStart$p(Lcom/swmansion/gesturehandler/core/PanGestureHandler;F)V

    .line 160
    .line 161
    .line 162
    invoke-static {p1, v1}, Lcom/swmansion/gesturehandler/core/PanGestureHandler;->access$setHasCustomActivationCriteria$p(Lcom/swmansion/gesturehandler/core/PanGestureHandler;Z)V

    .line 163
    .line 164
    .line 165
    :cond_6
    const-string p0, "failOffsetYEnd"

    .line 166
    .line 167
    invoke-interface {p2, p0}, Lcom/facebook/react/bridge/ReadableMap;->hasKey(Ljava/lang/String;)Z

    .line 168
    .line 169
    .line 170
    move-result v0

    .line 171
    if-eqz v0, :cond_7

    .line 172
    .line 173
    invoke-interface {p2, p0}, Lcom/facebook/react/bridge/ReadableMap;->getDouble(Ljava/lang/String;)D

    .line 174
    .line 175
    .line 176
    move-result-wide v2

    .line 177
    invoke-static {v2, v3}, Lcom/facebook/react/uimanager/PixelUtil;->toPixelFromDIP(D)F

    .line 178
    .line 179
    .line 180
    move-result p0

    .line 181
    invoke-static {p1, p0}, Lcom/swmansion/gesturehandler/core/PanGestureHandler;->access$setFailOffsetYEnd$p(Lcom/swmansion/gesturehandler/core/PanGestureHandler;F)V

    .line 182
    .line 183
    .line 184
    invoke-static {p1, v1}, Lcom/swmansion/gesturehandler/core/PanGestureHandler;->access$setHasCustomActivationCriteria$p(Lcom/swmansion/gesturehandler/core/PanGestureHandler;Z)V

    .line 185
    .line 186
    .line 187
    :cond_7
    const-string p0, "minVelocity"

    .line 188
    .line 189
    invoke-interface {p2, p0}, Lcom/facebook/react/bridge/ReadableMap;->hasKey(Ljava/lang/String;)Z

    .line 190
    .line 191
    .line 192
    move-result v0

    .line 193
    if-eqz v0, :cond_8

    .line 194
    .line 195
    invoke-interface {p2, p0}, Lcom/facebook/react/bridge/ReadableMap;->getDouble(Ljava/lang/String;)D

    .line 196
    .line 197
    .line 198
    move-result-wide v2

    .line 199
    invoke-static {v2, v3}, Lcom/facebook/react/uimanager/PixelUtil;->toPixelFromDIP(D)F

    .line 200
    .line 201
    .line 202
    move-result p0

    .line 203
    invoke-static {p1, p0}, Lcom/swmansion/gesturehandler/core/PanGestureHandler;->access$setMinVelocity$p(Lcom/swmansion/gesturehandler/core/PanGestureHandler;F)V

    .line 204
    .line 205
    .line 206
    invoke-static {p1, v1}, Lcom/swmansion/gesturehandler/core/PanGestureHandler;->access$setHasCustomActivationCriteria$p(Lcom/swmansion/gesturehandler/core/PanGestureHandler;Z)V

    .line 207
    .line 208
    .line 209
    :cond_8
    const-string p0, "minVelocityX"

    .line 210
    .line 211
    invoke-interface {p2, p0}, Lcom/facebook/react/bridge/ReadableMap;->hasKey(Ljava/lang/String;)Z

    .line 212
    .line 213
    .line 214
    move-result v0

    .line 215
    if-eqz v0, :cond_9

    .line 216
    .line 217
    invoke-interface {p2, p0}, Lcom/facebook/react/bridge/ReadableMap;->getDouble(Ljava/lang/String;)D

    .line 218
    .line 219
    .line 220
    move-result-wide v2

    .line 221
    invoke-static {v2, v3}, Lcom/facebook/react/uimanager/PixelUtil;->toPixelFromDIP(D)F

    .line 222
    .line 223
    .line 224
    move-result p0

    .line 225
    invoke-static {p1, p0}, Lcom/swmansion/gesturehandler/core/PanGestureHandler;->access$setMinVelocityX$p(Lcom/swmansion/gesturehandler/core/PanGestureHandler;F)V

    .line 226
    .line 227
    .line 228
    invoke-static {p1, v1}, Lcom/swmansion/gesturehandler/core/PanGestureHandler;->access$setHasCustomActivationCriteria$p(Lcom/swmansion/gesturehandler/core/PanGestureHandler;Z)V

    .line 229
    .line 230
    .line 231
    :cond_9
    const-string p0, "minVelocityY"

    .line 232
    .line 233
    invoke-interface {p2, p0}, Lcom/facebook/react/bridge/ReadableMap;->hasKey(Ljava/lang/String;)Z

    .line 234
    .line 235
    .line 236
    move-result v0

    .line 237
    if-eqz v0, :cond_a

    .line 238
    .line 239
    invoke-interface {p2, p0}, Lcom/facebook/react/bridge/ReadableMap;->getDouble(Ljava/lang/String;)D

    .line 240
    .line 241
    .line 242
    move-result-wide v2

    .line 243
    invoke-static {v2, v3}, Lcom/facebook/react/uimanager/PixelUtil;->toPixelFromDIP(D)F

    .line 244
    .line 245
    .line 246
    move-result p0

    .line 247
    invoke-static {p1, p0}, Lcom/swmansion/gesturehandler/core/PanGestureHandler;->access$setMinVelocityY$p(Lcom/swmansion/gesturehandler/core/PanGestureHandler;F)V

    .line 248
    .line 249
    .line 250
    invoke-static {p1, v1}, Lcom/swmansion/gesturehandler/core/PanGestureHandler;->access$setHasCustomActivationCriteria$p(Lcom/swmansion/gesturehandler/core/PanGestureHandler;Z)V

    .line 251
    .line 252
    .line 253
    :cond_a
    const-string p0, "minDist"

    .line 254
    .line 255
    invoke-interface {p2, p0}, Lcom/facebook/react/bridge/ReadableMap;->hasKey(Ljava/lang/String;)Z

    .line 256
    .line 257
    .line 258
    move-result v0

    .line 259
    if-eqz v0, :cond_b

    .line 260
    .line 261
    invoke-interface {p2, p0}, Lcom/facebook/react/bridge/ReadableMap;->getDouble(Ljava/lang/String;)D

    .line 262
    .line 263
    .line 264
    move-result-wide v2

    .line 265
    invoke-static {v2, v3}, Lcom/facebook/react/uimanager/PixelUtil;->toPixelFromDIP(D)F

    .line 266
    .line 267
    .line 268
    move-result p0

    .line 269
    invoke-static {p1, p0}, Lcom/swmansion/gesturehandler/core/PanGestureHandler;->access$setMinDist$p(Lcom/swmansion/gesturehandler/core/PanGestureHandler;F)V

    .line 270
    .line 271
    .line 272
    invoke-static {p1, v1}, Lcom/swmansion/gesturehandler/core/PanGestureHandler;->access$setHasExplicitMinDist$p(Lcom/swmansion/gesturehandler/core/PanGestureHandler;Z)V

    .line 273
    .line 274
    .line 275
    goto :goto_0

    .line 276
    :cond_b
    invoke-static {p1}, Lcom/swmansion/gesturehandler/core/PanGestureHandler;->access$getHasCustomActivationCriteria$p(Lcom/swmansion/gesturehandler/core/PanGestureHandler;)Z

    .line 277
    .line 278
    .line 279
    move-result p0

    .line 280
    if-eqz p0, :cond_c

    .line 281
    .line 282
    invoke-static {p1}, Lcom/swmansion/gesturehandler/core/PanGestureHandler;->access$getHasExplicitMinDist$p(Lcom/swmansion/gesturehandler/core/PanGestureHandler;)Z

    .line 283
    .line 284
    .line 285
    move-result p0

    .line 286
    if-nez p0, :cond_c

    .line 287
    .line 288
    const p0, 0x7f7fffff    # Float.MAX_VALUE

    .line 289
    .line 290
    .line 291
    invoke-static {p1, p0}, Lcom/swmansion/gesturehandler/core/PanGestureHandler;->access$setMinDist$p(Lcom/swmansion/gesturehandler/core/PanGestureHandler;F)V

    .line 292
    .line 293
    .line 294
    :cond_c
    :goto_0
    const-string p0, "minPointers"

    .line 295
    .line 296
    invoke-interface {p2, p0}, Lcom/facebook/react/bridge/ReadableMap;->hasKey(Ljava/lang/String;)Z

    .line 297
    .line 298
    .line 299
    move-result v0

    .line 300
    if-eqz v0, :cond_d

    .line 301
    .line 302
    invoke-interface {p2, p0}, Lcom/facebook/react/bridge/ReadableMap;->getInt(Ljava/lang/String;)I

    .line 303
    .line 304
    .line 305
    move-result p0

    .line 306
    invoke-static {p1, p0}, Lcom/swmansion/gesturehandler/core/PanGestureHandler;->access$setMinPointers$p(Lcom/swmansion/gesturehandler/core/PanGestureHandler;I)V

    .line 307
    .line 308
    .line 309
    :cond_d
    const-string p0, "maxPointers"

    .line 310
    .line 311
    invoke-interface {p2, p0}, Lcom/facebook/react/bridge/ReadableMap;->hasKey(Ljava/lang/String;)Z

    .line 312
    .line 313
    .line 314
    move-result v0

    .line 315
    if-eqz v0, :cond_e

    .line 316
    .line 317
    invoke-interface {p2, p0}, Lcom/facebook/react/bridge/ReadableMap;->getInt(Ljava/lang/String;)I

    .line 318
    .line 319
    .line 320
    move-result p0

    .line 321
    invoke-static {p1, p0}, Lcom/swmansion/gesturehandler/core/PanGestureHandler;->access$setMaxPointers$p(Lcom/swmansion/gesturehandler/core/PanGestureHandler;I)V

    .line 322
    .line 323
    .line 324
    :cond_e
    const-string p0, "avgTouches"

    .line 325
    .line 326
    invoke-interface {p2, p0}, Lcom/facebook/react/bridge/ReadableMap;->hasKey(Ljava/lang/String;)Z

    .line 327
    .line 328
    .line 329
    move-result v0

    .line 330
    if-eqz v0, :cond_f

    .line 331
    .line 332
    invoke-interface {p2, p0}, Lcom/facebook/react/bridge/ReadableMap;->getBoolean(Ljava/lang/String;)Z

    .line 333
    .line 334
    .line 335
    move-result p0

    .line 336
    invoke-static {p1, p0}, Lcom/swmansion/gesturehandler/core/PanGestureHandler;->access$setAverageTouches$p(Lcom/swmansion/gesturehandler/core/PanGestureHandler;Z)V

    .line 337
    .line 338
    .line 339
    :cond_f
    const-string p0, "activateAfterLongPress"

    .line 340
    .line 341
    invoke-interface {p2, p0}, Lcom/facebook/react/bridge/ReadableMap;->hasKey(Ljava/lang/String;)Z

    .line 342
    .line 343
    .line 344
    move-result v0

    .line 345
    if-eqz v0, :cond_10

    .line 346
    .line 347
    invoke-interface {p2, p0}, Lcom/facebook/react/bridge/ReadableMap;->getInt(Ljava/lang/String;)I

    .line 348
    .line 349
    .line 350
    move-result p0

    .line 351
    int-to-long v0, p0

    .line 352
    invoke-static {p1, v0, v1}, Lcom/swmansion/gesturehandler/core/PanGestureHandler;->access$setActivateAfterLongPress$p(Lcom/swmansion/gesturehandler/core/PanGestureHandler;J)V

    .line 353
    .line 354
    .line 355
    :cond_10
    return-void
.end method
