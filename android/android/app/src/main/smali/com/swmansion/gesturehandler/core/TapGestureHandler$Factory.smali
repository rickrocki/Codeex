.class public final Lcom/swmansion/gesturehandler/core/TapGestureHandler$Factory;
.super Lcom/swmansion/gesturehandler/core/GestureHandler$Factory;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"


# annotations
.annotation system Ldalvik/annotation/EnclosingClass;
    value = Lcom/swmansion/gesturehandler/core/TapGestureHandler;
.end annotation

.annotation system Ldalvik/annotation/InnerClass;
    accessFlags = 0x19
    name = "Factory"
.end annotation

.annotation system Ldalvik/annotation/MemberClasses;
    value = {
        Lcom/swmansion/gesturehandler/core/TapGestureHandler$Factory$Companion;
    }
.end annotation

.annotation system Ldalvik/annotation/Signature;
    value = {
        "Lcom/swmansion/gesturehandler/core/GestureHandler$Factory<",
        "Lcom/swmansion/gesturehandler/core/TapGestureHandler;",
        ">;"
    }
.end annotation


# static fields
.field public static final Companion:Lcom/swmansion/gesturehandler/core/TapGestureHandler$Factory$Companion;

.field private static final KEY_MAX_DELAY_MS:Ljava/lang/String; = "maxDelayMs"

.field private static final KEY_MAX_DELTA_X:Ljava/lang/String; = "maxDeltaX"

.field private static final KEY_MAX_DELTA_Y:Ljava/lang/String; = "maxDeltaY"

.field private static final KEY_MAX_DIST:Ljava/lang/String; = "maxDist"

.field private static final KEY_MAX_DURATION_MS:Ljava/lang/String; = "maxDurationMs"

.field private static final KEY_MIN_POINTERS:Ljava/lang/String; = "minPointers"

.field private static final KEY_NUMBER_OF_TAPS:Ljava/lang/String; = "numberOfTaps"


# instance fields
.field private final name:Ljava/lang/String;

.field private final type:Ljava/lang/Class;
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "Ljava/lang/Class<",
            "Lcom/swmansion/gesturehandler/core/TapGestureHandler;",
            ">;"
        }
    .end annotation
.end field


# direct methods
.method static constructor <clinit>()V
    .locals 2

    .line 1
    new-instance v0, Lcom/swmansion/gesturehandler/core/TapGestureHandler$Factory$Companion;

    .line 2
    .line 3
    const/4 v1, 0x0

    .line 4
    invoke-direct {v0, v1}, Lcom/swmansion/gesturehandler/core/TapGestureHandler$Factory$Companion;-><init>(Lkotlin/jvm/internal/DefaultConstructorMarker;)V

    .line 5
    .line 6
    .line 7
    sput-object v0, Lcom/swmansion/gesturehandler/core/TapGestureHandler$Factory;->Companion:Lcom/swmansion/gesturehandler/core/TapGestureHandler$Factory$Companion;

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
    const-class v0, Lcom/swmansion/gesturehandler/core/TapGestureHandler;

    .line 5
    .line 6
    iput-object v0, p0, Lcom/swmansion/gesturehandler/core/TapGestureHandler$Factory;->type:Ljava/lang/Class;

    .line 7
    .line 8
    const-string v0, "TapGestureHandler"

    .line 9
    .line 10
    iput-object v0, p0, Lcom/swmansion/gesturehandler/core/TapGestureHandler$Factory;->name:Ljava/lang/String;

    .line 11
    .line 12
    return-void
.end method


# virtual methods
.method public bridge synthetic create(Landroid/content/Context;)Lcom/swmansion/gesturehandler/core/GestureHandler;
    .locals 0

    .line 7
    invoke-virtual {p0, p1}, Lcom/swmansion/gesturehandler/core/TapGestureHandler$Factory;->create(Landroid/content/Context;)Lcom/swmansion/gesturehandler/core/TapGestureHandler;

    move-result-object p0

    return-object p0
.end method

.method public create(Landroid/content/Context;)Lcom/swmansion/gesturehandler/core/TapGestureHandler;
    .locals 0

    .line 1
    new-instance p0, Lcom/swmansion/gesturehandler/core/TapGestureHandler;

    .line 2
    .line 3
    invoke-direct {p0}, Lcom/swmansion/gesturehandler/core/TapGestureHandler;-><init>()V

    .line 4
    .line 5
    .line 6
    return-object p0
.end method

.method public bridge synthetic createEventBuilder(Lcom/swmansion/gesturehandler/core/GestureHandler;)Lcom/swmansion/gesturehandler/react/events/eventbuilders/GestureHandlerEventDataBuilder;
    .locals 0

    .line 10
    check-cast p1, Lcom/swmansion/gesturehandler/core/TapGestureHandler;

    invoke-virtual {p0, p1}, Lcom/swmansion/gesturehandler/core/TapGestureHandler$Factory;->createEventBuilder(Lcom/swmansion/gesturehandler/core/TapGestureHandler;)Lcom/swmansion/gesturehandler/react/events/eventbuilders/TapGestureHandlerEventDataBuilder;

    move-result-object p0

    return-object p0
.end method

.method public createEventBuilder(Lcom/swmansion/gesturehandler/core/TapGestureHandler;)Lcom/swmansion/gesturehandler/react/events/eventbuilders/TapGestureHandlerEventDataBuilder;
    .locals 0

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    new-instance p0, Lcom/swmansion/gesturehandler/react/events/eventbuilders/TapGestureHandlerEventDataBuilder;

    .line 5
    .line 6
    invoke-direct {p0, p1}, Lcom/swmansion/gesturehandler/react/events/eventbuilders/TapGestureHandlerEventDataBuilder;-><init>(Lcom/swmansion/gesturehandler/core/TapGestureHandler;)V

    .line 7
    .line 8
    .line 9
    return-object p0
.end method

.method public getName()Ljava/lang/String;
    .locals 0

    .line 1
    iget-object p0, p0, Lcom/swmansion/gesturehandler/core/TapGestureHandler$Factory;->name:Ljava/lang/String;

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
            "Lcom/swmansion/gesturehandler/core/TapGestureHandler;",
            ">;"
        }
    .end annotation

    .line 1
    iget-object p0, p0, Lcom/swmansion/gesturehandler/core/TapGestureHandler$Factory;->type:Ljava/lang/Class;

    .line 2
    .line 3
    return-object p0
.end method

.method public bridge synthetic updateConfig(Lcom/swmansion/gesturehandler/core/GestureHandler;Lcom/facebook/react/bridge/ReadableMap;)V
    .locals 0

    .line 130
    check-cast p1, Lcom/swmansion/gesturehandler/core/TapGestureHandler;

    invoke-virtual {p0, p1, p2}, Lcom/swmansion/gesturehandler/core/TapGestureHandler$Factory;->updateConfig(Lcom/swmansion/gesturehandler/core/TapGestureHandler;Lcom/facebook/react/bridge/ReadableMap;)V

    return-void
.end method

.method public updateConfig(Lcom/swmansion/gesturehandler/core/TapGestureHandler;Lcom/facebook/react/bridge/ReadableMap;)V
    .locals 2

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
    const-string p0, "numberOfTaps"

    .line 11
    .line 12
    invoke-interface {p2, p0}, Lcom/facebook/react/bridge/ReadableMap;->hasKey(Ljava/lang/String;)Z

    .line 13
    .line 14
    .line 15
    move-result v0

    .line 16
    if-eqz v0, :cond_0

    .line 17
    .line 18
    invoke-interface {p2, p0}, Lcom/facebook/react/bridge/ReadableMap;->getInt(Ljava/lang/String;)I

    .line 19
    .line 20
    .line 21
    move-result p0

    .line 22
    invoke-static {p1, p0}, Lcom/swmansion/gesturehandler/core/TapGestureHandler;->access$setNumberOfTaps$p(Lcom/swmansion/gesturehandler/core/TapGestureHandler;I)V

    .line 23
    .line 24
    .line 25
    :cond_0
    const-string p0, "maxDurationMs"

    .line 26
    .line 27
    invoke-interface {p2, p0}, Lcom/facebook/react/bridge/ReadableMap;->hasKey(Ljava/lang/String;)Z

    .line 28
    .line 29
    .line 30
    move-result v0

    .line 31
    if-eqz v0, :cond_1

    .line 32
    .line 33
    invoke-interface {p2, p0}, Lcom/facebook/react/bridge/ReadableMap;->getInt(Ljava/lang/String;)I

    .line 34
    .line 35
    .line 36
    move-result p0

    .line 37
    int-to-long v0, p0

    .line 38
    invoke-static {p1, v0, v1}, Lcom/swmansion/gesturehandler/core/TapGestureHandler;->access$setMaxDurationMs$p(Lcom/swmansion/gesturehandler/core/TapGestureHandler;J)V

    .line 39
    .line 40
    .line 41
    :cond_1
    const-string p0, "maxDelayMs"

    .line 42
    .line 43
    invoke-interface {p2, p0}, Lcom/facebook/react/bridge/ReadableMap;->hasKey(Ljava/lang/String;)Z

    .line 44
    .line 45
    .line 46
    move-result v0

    .line 47
    if-eqz v0, :cond_2

    .line 48
    .line 49
    invoke-interface {p2, p0}, Lcom/facebook/react/bridge/ReadableMap;->getInt(Ljava/lang/String;)I

    .line 50
    .line 51
    .line 52
    move-result p0

    .line 53
    int-to-long v0, p0

    .line 54
    invoke-static {p1, v0, v1}, Lcom/swmansion/gesturehandler/core/TapGestureHandler;->access$setMaxDelayMs$p(Lcom/swmansion/gesturehandler/core/TapGestureHandler;J)V

    .line 55
    .line 56
    .line 57
    :cond_2
    const-string p0, "maxDeltaX"

    .line 58
    .line 59
    invoke-interface {p2, p0}, Lcom/facebook/react/bridge/ReadableMap;->hasKey(Ljava/lang/String;)Z

    .line 60
    .line 61
    .line 62
    move-result v0

    .line 63
    if-eqz v0, :cond_3

    .line 64
    .line 65
    invoke-interface {p2, p0}, Lcom/facebook/react/bridge/ReadableMap;->getDouble(Ljava/lang/String;)D

    .line 66
    .line 67
    .line 68
    move-result-wide v0

    .line 69
    invoke-static {v0, v1}, Lcom/facebook/react/uimanager/PixelUtil;->toPixelFromDIP(D)F

    .line 70
    .line 71
    .line 72
    move-result p0

    .line 73
    invoke-static {p1, p0}, Lcom/swmansion/gesturehandler/core/TapGestureHandler;->access$setMaxDeltaX$p(Lcom/swmansion/gesturehandler/core/TapGestureHandler;F)V

    .line 74
    .line 75
    .line 76
    :cond_3
    const-string p0, "maxDeltaY"

    .line 77
    .line 78
    invoke-interface {p2, p0}, Lcom/facebook/react/bridge/ReadableMap;->hasKey(Ljava/lang/String;)Z

    .line 79
    .line 80
    .line 81
    move-result v0

    .line 82
    if-eqz v0, :cond_4

    .line 83
    .line 84
    invoke-interface {p2, p0}, Lcom/facebook/react/bridge/ReadableMap;->getDouble(Ljava/lang/String;)D

    .line 85
    .line 86
    .line 87
    move-result-wide v0

    .line 88
    invoke-static {v0, v1}, Lcom/facebook/react/uimanager/PixelUtil;->toPixelFromDIP(D)F

    .line 89
    .line 90
    .line 91
    move-result p0

    .line 92
    invoke-static {p1, p0}, Lcom/swmansion/gesturehandler/core/TapGestureHandler;->access$setMaxDeltaY$p(Lcom/swmansion/gesturehandler/core/TapGestureHandler;F)V

    .line 93
    .line 94
    .line 95
    :cond_4
    const-string p0, "maxDist"

    .line 96
    .line 97
    invoke-interface {p2, p0}, Lcom/facebook/react/bridge/ReadableMap;->hasKey(Ljava/lang/String;)Z

    .line 98
    .line 99
    .line 100
    move-result v0

    .line 101
    if-eqz v0, :cond_5

    .line 102
    .line 103
    invoke-interface {p2, p0}, Lcom/facebook/react/bridge/ReadableMap;->getDouble(Ljava/lang/String;)D

    .line 104
    .line 105
    .line 106
    move-result-wide v0

    .line 107
    invoke-static {v0, v1}, Lcom/facebook/react/uimanager/PixelUtil;->toPixelFromDIP(D)F

    .line 108
    .line 109
    .line 110
    move-result p0

    .line 111
    invoke-static {p1, p0}, Lcom/swmansion/gesturehandler/core/TapGestureHandler;->access$setMaxDist$p(Lcom/swmansion/gesturehandler/core/TapGestureHandler;F)V

    .line 112
    .line 113
    .line 114
    :cond_5
    const-string p0, "minPointers"

    .line 115
    .line 116
    invoke-interface {p2, p0}, Lcom/facebook/react/bridge/ReadableMap;->hasKey(Ljava/lang/String;)Z

    .line 117
    .line 118
    .line 119
    move-result v0

    .line 120
    if-eqz v0, :cond_6

    .line 121
    .line 122
    invoke-interface {p2, p0}, Lcom/facebook/react/bridge/ReadableMap;->getInt(Ljava/lang/String;)I

    .line 123
    .line 124
    .line 125
    move-result p0

    .line 126
    invoke-static {p1, p0}, Lcom/swmansion/gesturehandler/core/TapGestureHandler;->access$setMinNumberOfPointers$p(Lcom/swmansion/gesturehandler/core/TapGestureHandler;I)V

    .line 127
    .line 128
    .line 129
    :cond_6
    return-void
.end method
