.class public final Lcom/dsh/mobile/FoldModule;
.super Lcom/facebook/react/bridge/ReactContextBaseJavaModule;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"


# annotations
.annotation system Ldalvik/annotation/MemberClasses;
    value = {
        Lcom/dsh/mobile/FoldModule$Companion;
    }
.end annotation


# static fields
.field public static final Companion:Lcom/dsh/mobile/FoldModule$Companion;

.field public static final EVENT_FOLD:Ljava/lang/String; = "dsh.fold.regions"


# instance fields
.field private lastPayload:Ljava/lang/String;

.field private final scope:Lp70;

.field private watchJob:Lzg1;

.field private watchedActivity:Ljava/lang/ref/WeakReference;
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "Ljava/lang/ref/WeakReference<",
            "Landroid/app/Activity;",
            ">;"
        }
    .end annotation
.end field


# direct methods
.method static constructor <clinit>()V
    .locals 2

    .line 1
    new-instance v0, Lcom/dsh/mobile/FoldModule$Companion;

    .line 2
    .line 3
    const/4 v1, 0x0

    .line 4
    invoke-direct {v0, v1}, Lcom/dsh/mobile/FoldModule$Companion;-><init>(Lkotlin/jvm/internal/DefaultConstructorMarker;)V

    .line 5
    .line 6
    .line 7
    sput-object v0, Lcom/dsh/mobile/FoldModule;->Companion:Lcom/dsh/mobile/FoldModule$Companion;

    .line 8
    .line 9
    return-void
.end method

.method public constructor <init>(Lcom/facebook/react/bridge/ReactApplicationContext;)V
    .locals 1

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    invoke-direct {p0, p1}, Lcom/facebook/react/bridge/ReactContextBaseJavaModule;-><init>(Lcom/facebook/react/bridge/ReactApplicationContext;)V

    .line 5
    .line 6
    .line 7
    invoke-static {}, Lby3;->a()Lir2;

    .line 8
    .line 9
    .line 10
    move-result-object p1

    .line 11
    sget-object v0, Lhg0;->a:Lec0;

    .line 12
    .line 13
    sget-object v0, Lqo1;->a:Lu21;

    .line 14
    .line 15
    iget-object v0, v0, Lu21;->a0:Lu21;

    .line 16
    .line 17
    invoke-static {p1, v0}, Lqy3;->e(Le70;Lg70;)Lg70;

    .line 18
    .line 19
    .line 20
    move-result-object p1

    .line 21
    invoke-static {p1}, Lyy3;->a(Lg70;)Ln60;

    .line 22
    .line 23
    .line 24
    move-result-object p1

    .line 25
    iput-object p1, p0, Lcom/dsh/mobile/FoldModule;->scope:Lp70;

    .line 26
    .line 27
    return-void
.end method

.method public static synthetic a(Lcom/dsh/mobile/FoldModule;Lgo2;Ljava/lang/Throwable;)Ln13;
    .locals 0

    .line 1
    invoke-static {p0, p1, p2}, Lcom/dsh/mobile/FoldModule;->watch$lambda$0(Lcom/dsh/mobile/FoldModule;Lzg1;Ljava/lang/Throwable;)Ln13;

    .line 2
    .line 3
    .line 4
    move-result-object p0

    .line 5
    return-object p0
.end method

.method public static final synthetic access$emit(Lcom/dsh/mobile/FoldModule;Lcom/facebook/react/bridge/WritableArray;)Z
    .locals 0

    .line 1
    invoke-direct {p0, p1}, Lcom/dsh/mobile/FoldModule;->emit(Lcom/facebook/react/bridge/WritableArray;)Z

    .line 2
    .line 3
    .line 4
    move-result p0

    .line 5
    return p0
.end method

.method public static final synthetic access$getLastPayload$p(Lcom/dsh/mobile/FoldModule;)Ljava/lang/String;
    .locals 0

    .line 1
    iget-object p0, p0, Lcom/dsh/mobile/FoldModule;->lastPayload:Ljava/lang/String;

    .line 2
    .line 3
    return-object p0
.end method

.method public static final synthetic access$setLastPayload$p(Lcom/dsh/mobile/FoldModule;Ljava/lang/String;)V
    .locals 0

    .line 1
    iput-object p1, p0, Lcom/dsh/mobile/FoldModule;->lastPayload:Ljava/lang/String;

    .line 2
    .line 3
    return-void
.end method

.method public static final synthetic access$toArray(Lcom/dsh/mobile/FoldModule;Ljava/util/List;)Lcom/facebook/react/bridge/WritableArray;
    .locals 0

    .line 1
    invoke-direct {p0, p1}, Lcom/dsh/mobile/FoldModule;->toArray(Ljava/util/List;)Lcom/facebook/react/bridge/WritableArray;

    .line 2
    .line 3
    .line 4
    move-result-object p0

    .line 5
    return-object p0
.end method

.method public static final synthetic access$watch(Lcom/dsh/mobile/FoldModule;)V
    .locals 0

    .line 1
    invoke-direct {p0}, Lcom/dsh/mobile/FoldModule;->watch()V

    .line 2
    .line 3
    .line 4
    return-void
.end method

.method private final emit(Lcom/facebook/react/bridge/WritableArray;)Z
    .locals 1

    .line 1
    invoke-virtual {p0}, Lcom/facebook/react/bridge/BaseJavaModule;->getReactApplicationContext()Lcom/facebook/react/bridge/ReactApplicationContext;

    .line 2
    .line 3
    .line 4
    move-result-object p0

    .line 5
    invoke-virtual {p0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 6
    .line 7
    .line 8
    invoke-virtual {p0}, Lcom/facebook/react/bridge/ReactContext;->hasActiveReactInstance()Z

    .line 9
    .line 10
    .line 11
    move-result v0

    .line 12
    if-nez v0, :cond_0

    .line 13
    .line 14
    const/4 p0, 0x0

    .line 15
    return p0

    .line 16
    :cond_0
    const-class v0, Lcom/facebook/react/modules/core/DeviceEventManagerModule$RCTDeviceEventEmitter;

    .line 17
    .line 18
    invoke-virtual {p0, v0}, Lcom/facebook/react/bridge/ReactContext;->getJSModule(Ljava/lang/Class;)Lcom/facebook/react/bridge/JavaScriptModule;

    .line 19
    .line 20
    .line 21
    move-result-object p0

    .line 22
    check-cast p0, Lcom/facebook/react/modules/core/DeviceEventManagerModule$RCTDeviceEventEmitter;

    .line 23
    .line 24
    const-string v0, "dsh.fold.regions"

    .line 25
    .line 26
    invoke-interface {p0, v0, p1}, Lcom/facebook/react/modules/core/DeviceEventManagerModule$RCTDeviceEventEmitter;->emit(Ljava/lang/String;Ljava/lang/Object;)V

    .line 27
    .line 28
    .line 29
    const/4 p0, 0x1

    .line 30
    return p0
.end method

.method private final toArray(Ljava/util/List;)Lcom/facebook/react/bridge/WritableArray;
    .locals 12
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "(",
            "Ljava/util/List<",
            "+",
            "Ld31;",
            ">;)",
            "Lcom/facebook/react/bridge/WritableArray;"
        }
    .end annotation

    .line 1
    sget-object v0, Lnu0;->Z:Lnu0;

    .line 2
    .line 3
    sget-object v1, Leo2;->Y:Leo2;

    .line 4
    .line 5
    invoke-static {}, Lcom/facebook/react/bridge/Arguments;->createArray()Lcom/facebook/react/bridge/WritableArray;

    .line 6
    .line 7
    .line 8
    move-result-object v2

    .line 9
    invoke-virtual {p0}, Lcom/facebook/react/bridge/BaseJavaModule;->getReactApplicationContext()Lcom/facebook/react/bridge/ReactApplicationContext;

    .line 10
    .line 11
    .line 12
    move-result-object p0

    .line 13
    invoke-virtual {p0}, Landroid/content/Context;->getResources()Landroid/content/res/Resources;

    .line 14
    .line 15
    .line 16
    move-result-object p0

    .line 17
    invoke-virtual {p0}, Landroid/content/res/Resources;->getDisplayMetrics()Landroid/util/DisplayMetrics;

    .line 18
    .line 19
    .line 20
    move-result-object p0

    .line 21
    iget p0, p0, Landroid/util/DisplayMetrics;->density:F

    .line 22
    .line 23
    invoke-static {p0}, Ljava/lang/Float;->valueOf(F)Ljava/lang/Float;

    .line 24
    .line 25
    .line 26
    move-result-object v3

    .line 27
    const/4 v4, 0x0

    .line 28
    cmpl-float p0, p0, v4

    .line 29
    .line 30
    if-gtz p0, :cond_0

    .line 31
    .line 32
    const/4 v3, 0x0

    .line 33
    :cond_0
    if-eqz v3, :cond_1

    .line 34
    .line 35
    invoke-virtual {v3}, Ljava/lang/Float;->floatValue()F

    .line 36
    .line 37
    .line 38
    move-result p0

    .line 39
    goto :goto_0

    .line 40
    :cond_1
    const/high16 p0, 0x3f800000    # 1.0f

    .line 41
    .line 42
    :goto_0
    float-to-double v3, p0

    .line 43
    invoke-interface {p1}, Ljava/util/List;->iterator()Ljava/util/Iterator;

    .line 44
    .line 45
    .line 46
    move-result-object p0

    .line 47
    :cond_2
    :goto_1
    invoke-interface {p0}, Ljava/util/Iterator;->hasNext()Z

    .line 48
    .line 49
    .line 50
    move-result p1

    .line 51
    if-eqz p1, :cond_a

    .line 52
    .line 53
    invoke-interface {p0}, Ljava/util/Iterator;->next()Ljava/lang/Object;

    .line 54
    .line 55
    .line 56
    move-result-object p1

    .line 57
    check-cast p1, Ld31;

    .line 58
    .line 59
    instance-of v5, p1, Ld31;

    .line 60
    .line 61
    if-eqz v5, :cond_2

    .line 62
    .line 63
    invoke-static {}, Lcom/facebook/react/bridge/Arguments;->createMap()Lcom/facebook/react/bridge/WritableMap;

    .line 64
    .line 65
    .line 66
    move-result-object v5

    .line 67
    iget-object v6, p1, Ld31;->c:Lou0;

    .line 68
    .line 69
    iget-object v7, p1, Ld31;->a:Lfk;

    .line 70
    .line 71
    invoke-virtual {v7}, Lfk;->c()Landroid/graphics/Rect;

    .line 72
    .line 73
    .line 74
    move-result-object v8

    .line 75
    iget v8, v8, Landroid/graphics/Rect;->left:I

    .line 76
    .line 77
    int-to-double v8, v8

    .line 78
    div-double/2addr v8, v3

    .line 79
    const-string v10, "x"

    .line 80
    .line 81
    invoke-interface {v5, v10, v8, v9}, Lcom/facebook/react/bridge/WritableMap;->putDouble(Ljava/lang/String;D)V

    .line 82
    .line 83
    .line 84
    invoke-virtual {v7}, Lfk;->c()Landroid/graphics/Rect;

    .line 85
    .line 86
    .line 87
    move-result-object v8

    .line 88
    iget v8, v8, Landroid/graphics/Rect;->top:I

    .line 89
    .line 90
    int-to-double v8, v8

    .line 91
    div-double/2addr v8, v3

    .line 92
    const-string v10, "y"

    .line 93
    .line 94
    invoke-interface {v5, v10, v8, v9}, Lcom/facebook/react/bridge/WritableMap;->putDouble(Ljava/lang/String;D)V

    .line 95
    .line 96
    .line 97
    invoke-virtual {v7}, Lfk;->c()Landroid/graphics/Rect;

    .line 98
    .line 99
    .line 100
    move-result-object v8

    .line 101
    invoke-virtual {v8}, Landroid/graphics/Rect;->width()I

    .line 102
    .line 103
    .line 104
    move-result v8

    .line 105
    int-to-double v8, v8

    .line 106
    div-double/2addr v8, v3

    .line 107
    const-string v10, "width"

    .line 108
    .line 109
    invoke-interface {v5, v10, v8, v9}, Lcom/facebook/react/bridge/WritableMap;->putDouble(Ljava/lang/String;D)V

    .line 110
    .line 111
    .line 112
    invoke-virtual {v7}, Lfk;->c()Landroid/graphics/Rect;

    .line 113
    .line 114
    .line 115
    move-result-object v8

    .line 116
    invoke-virtual {v8}, Landroid/graphics/Rect;->height()I

    .line 117
    .line 118
    .line 119
    move-result v8

    .line 120
    int-to-double v8, v8

    .line 121
    div-double/2addr v8, v3

    .line 122
    const-string v10, "height"

    .line 123
    .line 124
    invoke-interface {v5, v10, v8, v9}, Lcom/facebook/react/bridge/WritableMap;->putDouble(Ljava/lang/String;D)V

    .line 125
    .line 126
    .line 127
    invoke-virtual {v7}, Lfk;->b()I

    .line 128
    .line 129
    .line 130
    move-result v8

    .line 131
    invoke-virtual {v7}, Lfk;->a()I

    .line 132
    .line 133
    .line 134
    move-result v9

    .line 135
    if-le v8, v9, :cond_3

    .line 136
    .line 137
    sget-object v8, Leo2;->Z:Leo2;

    .line 138
    .line 139
    goto :goto_2

    .line 140
    :cond_3
    move-object v8, v1

    .line 141
    :goto_2
    if-eq v8, v1, :cond_4

    .line 142
    .line 143
    const-string v8, "horizontal"

    .line 144
    .line 145
    goto :goto_3

    .line 146
    :cond_4
    const-string v8, "vertical"

    .line 147
    .line 148
    :goto_3
    const-string v9, "orientation"

    .line 149
    .line 150
    invoke-interface {v5, v9, v8}, Lcom/facebook/react/bridge/WritableMap;->putString(Ljava/lang/String;Ljava/lang/String;)V

    .line 151
    .line 152
    .line 153
    sget-object v8, Lou0;->Z:Lou0;

    .line 154
    .line 155
    if-eq v6, v8, :cond_5

    .line 156
    .line 157
    const-string v9, "flat"

    .line 158
    .line 159
    goto :goto_4

    .line 160
    :cond_5
    const-string v9, "halfOpened"

    .line 161
    .line 162
    :goto_4
    const-string v10, "state"

    .line 163
    .line 164
    invoke-interface {v5, v10, v9}, Lcom/facebook/react/bridge/WritableMap;->putString(Ljava/lang/String;Ljava/lang/String;)V

    .line 165
    .line 166
    .line 167
    iget-object p1, p1, Ld31;->b:Lcg2;

    .line 168
    .line 169
    sget-object v9, Lcg2;->d0:Lcg2;

    .line 170
    .line 171
    const/4 v10, 0x0

    .line 172
    const/4 v11, 0x1

    .line 173
    if-eq p1, v9, :cond_7

    .line 174
    .line 175
    sget-object v9, Lcg2;->c0:Lcg2;

    .line 176
    .line 177
    if-ne p1, v9, :cond_6

    .line 178
    .line 179
    if-eq v6, v8, :cond_7

    .line 180
    .line 181
    :cond_6
    move p1, v10

    .line 182
    goto :goto_5

    .line 183
    :cond_7
    move p1, v11

    .line 184
    :goto_5
    const-string v6, "separating"

    .line 185
    .line 186
    invoke-interface {v5, v6, p1}, Lcom/facebook/react/bridge/WritableMap;->putBoolean(Ljava/lang/String;Z)V

    .line 187
    .line 188
    .line 189
    invoke-virtual {v7}, Lfk;->b()I

    .line 190
    .line 191
    .line 192
    move-result p1

    .line 193
    if-eqz p1, :cond_8

    .line 194
    .line 195
    invoke-virtual {v7}, Lfk;->a()I

    .line 196
    .line 197
    .line 198
    move-result p1

    .line 199
    if-eqz p1, :cond_8

    .line 200
    .line 201
    move-object p1, v0

    .line 202
    goto :goto_6

    .line 203
    :cond_8
    sget-object p1, Lnu0;->Y:Lnu0;

    .line 204
    .line 205
    :goto_6
    if-ne p1, v0, :cond_9

    .line 206
    .line 207
    move v10, v11

    .line 208
    :cond_9
    const-string p1, "occluding"

    .line 209
    .line 210
    invoke-interface {v5, p1, v10}, Lcom/facebook/react/bridge/WritableMap;->putBoolean(Ljava/lang/String;Z)V

    .line 211
    .line 212
    .line 213
    invoke-interface {v2, v5}, Lcom/facebook/react/bridge/WritableArray;->pushMap(Lcom/facebook/react/bridge/ReadableMap;)V

    .line 214
    .line 215
    .line 216
    goto/16 :goto_1

    .line 217
    .line 218
    :cond_a
    return-object v2
.end method

.method private final watch()V
    .locals 5

    .line 1
    invoke-virtual {p0}, Lcom/facebook/react/bridge/BaseJavaModule;->getReactApplicationContext()Lcom/facebook/react/bridge/ReactApplicationContext;

    .line 2
    .line 3
    .line 4
    move-result-object v0

    .line 5
    invoke-virtual {v0}, Lcom/facebook/react/bridge/ReactContext;->getCurrentActivity()Landroid/app/Activity;

    .line 6
    .line 7
    .line 8
    move-result-object v0

    .line 9
    if-eqz v0, :cond_1

    .line 10
    .line 11
    iget-object v1, p0, Lcom/dsh/mobile/FoldModule;->watchJob:Lzg1;

    .line 12
    .line 13
    const/4 v2, 0x0

    .line 14
    if-eqz v1, :cond_2

    .line 15
    .line 16
    iget-object v1, p0, Lcom/dsh/mobile/FoldModule;->watchedActivity:Ljava/lang/ref/WeakReference;

    .line 17
    .line 18
    if-eqz v1, :cond_0

    .line 19
    .line 20
    invoke-virtual {v1}, Ljava/lang/ref/Reference;->get()Ljava/lang/Object;

    .line 21
    .line 22
    .line 23
    move-result-object v1

    .line 24
    check-cast v1, Landroid/app/Activity;

    .line 25
    .line 26
    goto :goto_0

    .line 27
    :cond_0
    move-object v1, v2

    .line 28
    :goto_0
    if-ne v1, v0, :cond_2

    .line 29
    .line 30
    :cond_1
    return-void

    .line 31
    :cond_2
    iget-object v1, p0, Lcom/dsh/mobile/FoldModule;->watchJob:Lzg1;

    .line 32
    .line 33
    if-eqz v1, :cond_3

    .line 34
    .line 35
    invoke-interface {v1, v2}, Lzg1;->e(Ljava/util/concurrent/CancellationException;)V

    .line 36
    .line 37
    .line 38
    :cond_3
    iput-object v2, p0, Lcom/dsh/mobile/FoldModule;->watchJob:Lzg1;

    .line 39
    .line 40
    iput-object v2, p0, Lcom/dsh/mobile/FoldModule;->watchedActivity:Ljava/lang/ref/WeakReference;

    .line 41
    .line 42
    iget-object v1, p0, Lcom/dsh/mobile/FoldModule;->scope:Lp70;

    .line 43
    .line 44
    new-instance v3, Lcom/dsh/mobile/FoldModule$watch$job$1;

    .line 45
    .line 46
    invoke-direct {v3, v0, p0, v2}, Lcom/dsh/mobile/FoldModule$watch$job$1;-><init>(Landroid/app/Activity;Lcom/dsh/mobile/FoldModule;Lq60;)V

    .line 47
    .line 48
    .line 49
    const/4 v4, 0x3

    .line 50
    invoke-static {v1, v2, v2, v3, v4}, Lwv3;->c(Lp70;Lm;Ls70;Lkotlin/jvm/functions/Function2;I)Lgo2;

    .line 51
    .line 52
    .line 53
    move-result-object v1

    .line 54
    iput-object v1, p0, Lcom/dsh/mobile/FoldModule;->watchJob:Lzg1;

    .line 55
    .line 56
    new-instance v2, Ljava/lang/ref/WeakReference;

    .line 57
    .line 58
    invoke-direct {v2, v0}, Ljava/lang/ref/WeakReference;-><init>(Ljava/lang/Object;)V

    .line 59
    .line 60
    .line 61
    iput-object v2, p0, Lcom/dsh/mobile/FoldModule;->watchedActivity:Ljava/lang/ref/WeakReference;

    .line 62
    .line 63
    new-instance v0, Lpj;

    .line 64
    .line 65
    const/4 v2, 0x7

    .line 66
    invoke-direct {v0, p0, v1, v2}, Lpj;-><init>(Ljava/lang/Object;Ljava/lang/Object;B)V

    .line 67
    .line 68
    .line 69
    invoke-virtual {v1, v0}, Loh1;->D(Lkotlin/jvm/functions/Function1;)Lpg0;

    .line 70
    .line 71
    .line 72
    return-void
.end method

.method private static final watch$lambda$0(Lcom/dsh/mobile/FoldModule;Lzg1;Ljava/lang/Throwable;)Ln13;
    .locals 0

    .line 1
    iget-object p2, p0, Lcom/dsh/mobile/FoldModule;->watchJob:Lzg1;

    .line 2
    .line 3
    if-ne p2, p1, :cond_0

    .line 4
    .line 5
    const/4 p1, 0x0

    .line 6
    iput-object p1, p0, Lcom/dsh/mobile/FoldModule;->watchJob:Lzg1;

    .line 7
    .line 8
    iput-object p1, p0, Lcom/dsh/mobile/FoldModule;->watchedActivity:Ljava/lang/ref/WeakReference;

    .line 9
    .line 10
    :cond_0
    sget-object p0, Ln13;->a:Ln13;

    .line 11
    .line 12
    return-object p0
.end method


# virtual methods
.method public final addListener(Ljava/lang/String;)V
    .locals 0
    .annotation runtime Lcom/facebook/react/bridge/ReactMethod;
    .end annotation

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    return-void
.end method

.method public final getFolds(Lcom/facebook/react/bridge/Promise;)V
    .locals 5
    .annotation runtime Lcom/facebook/react/bridge/ReactMethod;
    .end annotation

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    invoke-virtual {p0}, Lcom/facebook/react/bridge/BaseJavaModule;->getReactApplicationContext()Lcom/facebook/react/bridge/ReactApplicationContext;

    .line 5
    .line 6
    .line 7
    move-result-object v0

    .line 8
    invoke-virtual {v0}, Lcom/facebook/react/bridge/ReactContext;->getCurrentActivity()Landroid/app/Activity;

    .line 9
    .line 10
    .line 11
    move-result-object v0

    .line 12
    if-nez v0, :cond_0

    .line 13
    .line 14
    invoke-static {}, Lcom/facebook/react/bridge/Arguments;->createArray()Lcom/facebook/react/bridge/WritableArray;

    .line 15
    .line 16
    .line 17
    move-result-object p0

    .line 18
    invoke-interface {p1, p0}, Lcom/facebook/react/bridge/Promise;->resolve(Ljava/lang/Object;)V

    .line 19
    .line 20
    .line 21
    return-void

    .line 22
    :cond_0
    iget-object v1, p0, Lcom/dsh/mobile/FoldModule;->scope:Lp70;

    .line 23
    .line 24
    new-instance v2, Lcom/dsh/mobile/FoldModule$getFolds$1;

    .line 25
    .line 26
    const/4 v3, 0x0

    .line 27
    invoke-direct {v2, p0, v3}, Lcom/dsh/mobile/FoldModule$getFolds$1;-><init>(Lcom/dsh/mobile/FoldModule;Lq60;)V

    .line 28
    .line 29
    .line 30
    const/4 v4, 0x3

    .line 31
    invoke-static {v1, v3, v3, v2, v4}, Lwv3;->c(Lp70;Lm;Ls70;Lkotlin/jvm/functions/Function2;I)Lgo2;

    .line 32
    .line 33
    .line 34
    iget-object v1, p0, Lcom/dsh/mobile/FoldModule;->scope:Lp70;

    .line 35
    .line 36
    new-instance v2, Lcom/dsh/mobile/FoldModule$getFolds$2;

    .line 37
    .line 38
    invoke-direct {v2, v0, p1, p0, v3}, Lcom/dsh/mobile/FoldModule$getFolds$2;-><init>(Landroid/app/Activity;Lcom/facebook/react/bridge/Promise;Lcom/dsh/mobile/FoldModule;Lq60;)V

    .line 39
    .line 40
    .line 41
    invoke-static {v1, v3, v3, v2, v4}, Lwv3;->c(Lp70;Lm;Ls70;Lkotlin/jvm/functions/Function2;I)Lgo2;

    .line 42
    .line 43
    .line 44
    return-void
.end method

.method public getName()Ljava/lang/String;
    .locals 0

    .line 1
    const-string p0, "DSHFold"

    .line 2
    .line 3
    return-object p0
.end method

.method public initialize()V
    .locals 3

    .line 1
    invoke-super {p0}, Lcom/facebook/react/bridge/BaseJavaModule;->initialize()V

    .line 2
    .line 3
    .line 4
    iget-object v0, p0, Lcom/dsh/mobile/FoldModule;->scope:Lp70;

    .line 5
    .line 6
    new-instance v1, Lcom/dsh/mobile/FoldModule$initialize$1;

    .line 7
    .line 8
    const/4 v2, 0x0

    .line 9
    invoke-direct {v1, p0, v2}, Lcom/dsh/mobile/FoldModule$initialize$1;-><init>(Lcom/dsh/mobile/FoldModule;Lq60;)V

    .line 10
    .line 11
    .line 12
    const/4 p0, 0x3

    .line 13
    invoke-static {v0, v2, v2, v1, p0}, Lwv3;->c(Lp70;Lm;Ls70;Lkotlin/jvm/functions/Function2;I)Lgo2;

    .line 14
    .line 15
    .line 16
    return-void
.end method

.method public invalidate()V
    .locals 2

    .line 1
    iget-object v0, p0, Lcom/dsh/mobile/FoldModule;->watchJob:Lzg1;

    .line 2
    .line 3
    const/4 v1, 0x0

    .line 4
    if-eqz v0, :cond_0

    .line 5
    .line 6
    invoke-interface {v0, v1}, Lzg1;->e(Ljava/util/concurrent/CancellationException;)V

    .line 7
    .line 8
    .line 9
    :cond_0
    iput-object v1, p0, Lcom/dsh/mobile/FoldModule;->watchJob:Lzg1;

    .line 10
    .line 11
    iput-object v1, p0, Lcom/dsh/mobile/FoldModule;->watchedActivity:Ljava/lang/ref/WeakReference;

    .line 12
    .line 13
    iput-object v1, p0, Lcom/dsh/mobile/FoldModule;->lastPayload:Ljava/lang/String;

    .line 14
    .line 15
    iget-object v0, p0, Lcom/dsh/mobile/FoldModule;->scope:Lp70;

    .line 16
    .line 17
    invoke-static {v0, v1}, Lyy3;->b(Lp70;Ljava/util/concurrent/CancellationException;)V

    .line 18
    .line 19
    .line 20
    invoke-super {p0}, Lcom/facebook/react/bridge/BaseJavaModule;->invalidate()V

    .line 21
    .line 22
    .line 23
    return-void
.end method

.method public final removeListeners(I)V
    .locals 0
    .annotation runtime Lcom/facebook/react/bridge/ReactMethod;
    .end annotation

    .line 1
    return-void
.end method
