.class public final Lcom/facebook/react/animated/TrackingAnimatedNode;
.super Lcom/facebook/react/animated/AnimatedNode;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"


# instance fields
.field private final animationConfig:Lcom/facebook/react/bridge/JavaOnlyMap;

.field private final animationId:I

.field private final nativeAnimatedNodesManager:Lcom/facebook/react/animated/NativeAnimatedNodesManager;

.field private final toValueNode:I

.field private final valueNode:I


# direct methods
.method public constructor <init>(Lcom/facebook/react/bridge/ReadableMap;Lcom/facebook/react/animated/NativeAnimatedNodesManager;)V
    .locals 1

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    invoke-virtual {p2}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 5
    .line 6
    .line 7
    invoke-direct {p0}, Lcom/facebook/react/animated/AnimatedNode;-><init>()V

    .line 8
    .line 9
    .line 10
    iput-object p2, p0, Lcom/facebook/react/animated/TrackingAnimatedNode;->nativeAnimatedNodesManager:Lcom/facebook/react/animated/NativeAnimatedNodesManager;

    .line 11
    .line 12
    sget-object p2, Lcom/facebook/react/bridge/JavaOnlyMap;->Companion:Lcom/facebook/react/bridge/JavaOnlyMap$Companion;

    .line 13
    .line 14
    const-string v0, "animationConfig"

    .line 15
    .line 16
    invoke-interface {p1, v0}, Lcom/facebook/react/bridge/ReadableMap;->getMap(Ljava/lang/String;)Lcom/facebook/react/bridge/ReadableMap;

    .line 17
    .line 18
    .line 19
    move-result-object v0

    .line 20
    invoke-virtual {p2, v0}, Lcom/facebook/react/bridge/JavaOnlyMap$Companion;->deepClone(Lcom/facebook/react/bridge/ReadableMap;)Lcom/facebook/react/bridge/JavaOnlyMap;

    .line 21
    .line 22
    .line 23
    move-result-object p2

    .line 24
    iput-object p2, p0, Lcom/facebook/react/animated/TrackingAnimatedNode;->animationConfig:Lcom/facebook/react/bridge/JavaOnlyMap;

    .line 25
    .line 26
    const-string p2, "animationId"

    .line 27
    .line 28
    invoke-interface {p1, p2}, Lcom/facebook/react/bridge/ReadableMap;->getInt(Ljava/lang/String;)I

    .line 29
    .line 30
    .line 31
    move-result p2

    .line 32
    iput p2, p0, Lcom/facebook/react/animated/TrackingAnimatedNode;->animationId:I

    .line 33
    .line 34
    const-string p2, "toValue"

    .line 35
    .line 36
    invoke-interface {p1, p2}, Lcom/facebook/react/bridge/ReadableMap;->getInt(Ljava/lang/String;)I

    .line 37
    .line 38
    .line 39
    move-result p2

    .line 40
    iput p2, p0, Lcom/facebook/react/animated/TrackingAnimatedNode;->toValueNode:I

    .line 41
    .line 42
    const-string p2, "value"

    .line 43
    .line 44
    invoke-interface {p1, p2}, Lcom/facebook/react/bridge/ReadableMap;->getInt(Ljava/lang/String;)I

    .line 45
    .line 46
    .line 47
    move-result p1

    .line 48
    iput p1, p0, Lcom/facebook/react/animated/TrackingAnimatedNode;->valueNode:I

    .line 49
    .line 50
    return-void
.end method


# virtual methods
.method public prettyPrint$ReactAndroid()Ljava/lang/String;
    .locals 7

    .line 1
    iget v0, p0, Lcom/facebook/react/animated/AnimatedNode;->tag:I

    .line 2
    .line 3
    iget v1, p0, Lcom/facebook/react/animated/TrackingAnimatedNode;->animationId:I

    .line 4
    .line 5
    iget v2, p0, Lcom/facebook/react/animated/TrackingAnimatedNode;->toValueNode:I

    .line 6
    .line 7
    iget v3, p0, Lcom/facebook/react/animated/TrackingAnimatedNode;->valueNode:I

    .line 8
    .line 9
    iget-object p0, p0, Lcom/facebook/react/animated/TrackingAnimatedNode;->animationConfig:Lcom/facebook/react/bridge/JavaOnlyMap;

    .line 10
    .line 11
    const-string v4, "]: animationID: "

    .line 12
    .line 13
    const-string v5, " toValueNode: "

    .line 14
    .line 15
    const-string v6, "TrackingAnimatedNode["

    .line 16
    .line 17
    invoke-static {v6, v4, v0, v1, v5}, Les2;->m(Ljava/lang/String;Ljava/lang/String;IILjava/lang/String;)Ljava/lang/StringBuilder;

    .line 18
    .line 19
    .line 20
    move-result-object v0

    .line 21
    const-string v1, " valueNode: "

    .line 22
    .line 23
    const-string v4, " animationConfig: "

    .line 24
    .line 25
    invoke-static {v0, v2, v1, v3, v4}, Les2;->u(Ljava/lang/StringBuilder;ILjava/lang/String;ILjava/lang/String;)V

    .line 26
    .line 27
    .line 28
    invoke-virtual {v0, p0}, Ljava/lang/StringBuilder;->append(Ljava/lang/Object;)Ljava/lang/StringBuilder;

    .line 29
    .line 30
    .line 31
    invoke-virtual {v0}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    .line 32
    .line 33
    .line 34
    move-result-object p0

    .line 35
    return-object p0
.end method

.method public update$ReactAndroid()V
    .locals 6

    .line 1
    iget-object v0, p0, Lcom/facebook/react/animated/TrackingAnimatedNode;->nativeAnimatedNodesManager:Lcom/facebook/react/animated/NativeAnimatedNodesManager;

    .line 2
    .line 3
    iget v1, p0, Lcom/facebook/react/animated/TrackingAnimatedNode;->toValueNode:I

    .line 4
    .line 5
    invoke-virtual {v0, v1}, Lcom/facebook/react/animated/NativeAnimatedNodesManager;->getNodeById(I)Lcom/facebook/react/animated/AnimatedNode;

    .line 6
    .line 7
    .line 8
    move-result-object v0

    .line 9
    instance-of v1, v0, Lcom/facebook/react/animated/ValueAnimatedNode;

    .line 10
    .line 11
    const/4 v2, 0x0

    .line 12
    if-eqz v1, :cond_0

    .line 13
    .line 14
    check-cast v0, Lcom/facebook/react/animated/ValueAnimatedNode;

    .line 15
    .line 16
    goto :goto_0

    .line 17
    :cond_0
    move-object v0, v2

    .line 18
    :goto_0
    const-string v1, "toValue"

    .line 19
    .line 20
    if-eqz v0, :cond_1

    .line 21
    .line 22
    iget-object v3, p0, Lcom/facebook/react/animated/TrackingAnimatedNode;->animationConfig:Lcom/facebook/react/bridge/JavaOnlyMap;

    .line 23
    .line 24
    invoke-virtual {v0}, Lcom/facebook/react/animated/ValueAnimatedNode;->getValue()D

    .line 25
    .line 26
    .line 27
    move-result-wide v4

    .line 28
    invoke-virtual {v3, v1, v4, v5}, Lcom/facebook/react/bridge/JavaOnlyMap;->putDouble(Ljava/lang/String;D)V

    .line 29
    .line 30
    .line 31
    goto :goto_2

    .line 32
    :cond_1
    iget-object v0, p0, Lcom/facebook/react/animated/TrackingAnimatedNode;->nativeAnimatedNodesManager:Lcom/facebook/react/animated/NativeAnimatedNodesManager;

    .line 33
    .line 34
    iget v3, p0, Lcom/facebook/react/animated/TrackingAnimatedNode;->valueNode:I

    .line 35
    .line 36
    invoke-virtual {v0, v3}, Lcom/facebook/react/animated/NativeAnimatedNodesManager;->getNodeById(I)Lcom/facebook/react/animated/AnimatedNode;

    .line 37
    .line 38
    .line 39
    move-result-object v0

    .line 40
    instance-of v3, v0, Lcom/facebook/react/animated/ValueAnimatedNode;

    .line 41
    .line 42
    if-eqz v3, :cond_2

    .line 43
    .line 44
    check-cast v0, Lcom/facebook/react/animated/ValueAnimatedNode;

    .line 45
    .line 46
    goto :goto_1

    .line 47
    :cond_2
    move-object v0, v2

    .line 48
    :goto_1
    if-nez v0, :cond_3

    .line 49
    .line 50
    return-void

    .line 51
    :cond_3
    iget-object v3, p0, Lcom/facebook/react/animated/TrackingAnimatedNode;->animationConfig:Lcom/facebook/react/bridge/JavaOnlyMap;

    .line 52
    .line 53
    invoke-virtual {v0}, Lcom/facebook/react/animated/ValueAnimatedNode;->getValue()D

    .line 54
    .line 55
    .line 56
    move-result-wide v4

    .line 57
    invoke-virtual {v3, v1, v4, v5}, Lcom/facebook/react/bridge/JavaOnlyMap;->putDouble(Ljava/lang/String;D)V

    .line 58
    .line 59
    .line 60
    :goto_2
    iget-object v0, p0, Lcom/facebook/react/animated/TrackingAnimatedNode;->nativeAnimatedNodesManager:Lcom/facebook/react/animated/NativeAnimatedNodesManager;

    .line 61
    .line 62
    iget v1, p0, Lcom/facebook/react/animated/TrackingAnimatedNode;->animationId:I

    .line 63
    .line 64
    iget v3, p0, Lcom/facebook/react/animated/TrackingAnimatedNode;->valueNode:I

    .line 65
    .line 66
    iget-object p0, p0, Lcom/facebook/react/animated/TrackingAnimatedNode;->animationConfig:Lcom/facebook/react/bridge/JavaOnlyMap;

    .line 67
    .line 68
    invoke-virtual {v0, v1, v3, p0, v2}, Lcom/facebook/react/animated/NativeAnimatedNodesManager;->startAnimatingNode(IILcom/facebook/react/bridge/ReadableMap;Lcom/facebook/react/bridge/Callback;)V

    .line 69
    .line 70
    .line 71
    return-void
.end method
