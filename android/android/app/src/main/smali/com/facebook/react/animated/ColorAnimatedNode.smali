.class public final Lcom/facebook/react/animated/ColorAnimatedNode;
.super Lcom/facebook/react/animated/AnimatedNode;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"

# interfaces
.implements Lcom/facebook/react/animated/AnimatedNodeWithUpdateableConfig;


# annotations
.annotation system Ldalvik/annotation/MemberClasses;
    value = {
        Lcom/facebook/react/animated/ColorAnimatedNode$Companion;
    }
.end annotation


# static fields
.field public static final Companion:Lcom/facebook/react/animated/ColorAnimatedNode$Companion;


# instance fields
.field private aNodeId:I

.field private bNodeId:I

.field private gNodeId:I

.field private final nativeAnimatedNodesManager:Lcom/facebook/react/animated/NativeAnimatedNodesManager;

.field private nativeColor:Lcom/facebook/react/bridge/ReadableMap;

.field private nativeColorApplied:Z

.field private rNodeId:I

.field private final reactApplicationContext:Lcom/facebook/react/bridge/ReactApplicationContext;


# direct methods
.method static constructor <clinit>()V
    .locals 2

    .line 1
    new-instance v0, Lcom/facebook/react/animated/ColorAnimatedNode$Companion;

    .line 2
    .line 3
    const/4 v1, 0x0

    .line 4
    invoke-direct {v0, v1}, Lcom/facebook/react/animated/ColorAnimatedNode$Companion;-><init>(Lkotlin/jvm/internal/DefaultConstructorMarker;)V

    .line 5
    .line 6
    .line 7
    sput-object v0, Lcom/facebook/react/animated/ColorAnimatedNode;->Companion:Lcom/facebook/react/animated/ColorAnimatedNode$Companion;

    .line 8
    .line 9
    return-void
.end method

.method public constructor <init>(Lcom/facebook/react/bridge/ReadableMap;Lcom/facebook/react/animated/NativeAnimatedNodesManager;Lcom/facebook/react/bridge/ReactApplicationContext;)V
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
    invoke-virtual {p3}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 8
    .line 9
    .line 10
    invoke-direct {p0}, Lcom/facebook/react/animated/AnimatedNode;-><init>()V

    .line 11
    .line 12
    .line 13
    iput-object p2, p0, Lcom/facebook/react/animated/ColorAnimatedNode;->nativeAnimatedNodesManager:Lcom/facebook/react/animated/NativeAnimatedNodesManager;

    .line 14
    .line 15
    iput-object p3, p0, Lcom/facebook/react/animated/ColorAnimatedNode;->reactApplicationContext:Lcom/facebook/react/bridge/ReactApplicationContext;

    .line 16
    .line 17
    invoke-virtual {p0, p1}, Lcom/facebook/react/animated/ColorAnimatedNode;->onUpdateConfig(Lcom/facebook/react/bridge/ReadableMap;)V

    .line 18
    .line 19
    .line 20
    return-void
.end method

.method private final getContext()Landroid/content/Context;
    .locals 1

    .line 1
    iget-object v0, p0, Lcom/facebook/react/animated/ColorAnimatedNode;->reactApplicationContext:Lcom/facebook/react/bridge/ReactApplicationContext;

    .line 2
    .line 3
    invoke-virtual {v0}, Lcom/facebook/react/bridge/ReactContext;->getCurrentActivity()Landroid/app/Activity;

    .line 4
    .line 5
    .line 6
    move-result-object v0

    .line 7
    if-eqz v0, :cond_0

    .line 8
    .line 9
    return-object v0

    .line 10
    :cond_0
    sget-object v0, Lcom/facebook/react/animated/ColorAnimatedNode;->Companion:Lcom/facebook/react/animated/ColorAnimatedNode$Companion;

    .line 11
    .line 12
    invoke-static {v0, p0}, Lcom/facebook/react/animated/ColorAnimatedNode$Companion;->access$getContextHelper(Lcom/facebook/react/animated/ColorAnimatedNode$Companion;Lcom/facebook/react/animated/AnimatedNode;)Landroid/content/Context;

    .line 13
    .line 14
    .line 15
    move-result-object p0

    .line 16
    return-object p0
.end method

.method private final tryApplyNativeColor()V
    .locals 7

    .line 1
    iget-object v0, p0, Lcom/facebook/react/animated/ColorAnimatedNode;->nativeColor:Lcom/facebook/react/bridge/ReadableMap;

    .line 2
    .line 3
    if-eqz v0, :cond_4

    .line 4
    .line 5
    iget-boolean v0, p0, Lcom/facebook/react/animated/ColorAnimatedNode;->nativeColorApplied:Z

    .line 6
    .line 7
    if-nez v0, :cond_4

    .line 8
    .line 9
    invoke-direct {p0}, Lcom/facebook/react/animated/ColorAnimatedNode;->getContext()Landroid/content/Context;

    .line 10
    .line 11
    .line 12
    move-result-object v0

    .line 13
    if-eqz v0, :cond_4

    .line 14
    .line 15
    iget-object v1, p0, Lcom/facebook/react/animated/ColorAnimatedNode;->nativeColor:Lcom/facebook/react/bridge/ReadableMap;

    .line 16
    .line 17
    invoke-static {v1, v0}, Lcom/facebook/react/bridge/ColorPropConverter;->getColor(Ljava/lang/Object;Landroid/content/Context;)Ljava/lang/Integer;

    .line 18
    .line 19
    .line 20
    move-result-object v0

    .line 21
    if-eqz v0, :cond_4

    .line 22
    .line 23
    invoke-virtual {v0}, Ljava/lang/Integer;->intValue()I

    .line 24
    .line 25
    .line 26
    move-result v0

    .line 27
    iget-object v1, p0, Lcom/facebook/react/animated/ColorAnimatedNode;->nativeAnimatedNodesManager:Lcom/facebook/react/animated/NativeAnimatedNodesManager;

    .line 28
    .line 29
    iget v2, p0, Lcom/facebook/react/animated/ColorAnimatedNode;->rNodeId:I

    .line 30
    .line 31
    invoke-virtual {v1, v2}, Lcom/facebook/react/animated/NativeAnimatedNodesManager;->getNodeById(I)Lcom/facebook/react/animated/AnimatedNode;

    .line 32
    .line 33
    .line 34
    move-result-object v1

    .line 35
    check-cast v1, Lcom/facebook/react/animated/ValueAnimatedNode;

    .line 36
    .line 37
    iget-object v2, p0, Lcom/facebook/react/animated/ColorAnimatedNode;->nativeAnimatedNodesManager:Lcom/facebook/react/animated/NativeAnimatedNodesManager;

    .line 38
    .line 39
    iget v3, p0, Lcom/facebook/react/animated/ColorAnimatedNode;->gNodeId:I

    .line 40
    .line 41
    invoke-virtual {v2, v3}, Lcom/facebook/react/animated/NativeAnimatedNodesManager;->getNodeById(I)Lcom/facebook/react/animated/AnimatedNode;

    .line 42
    .line 43
    .line 44
    move-result-object v2

    .line 45
    check-cast v2, Lcom/facebook/react/animated/ValueAnimatedNode;

    .line 46
    .line 47
    iget-object v3, p0, Lcom/facebook/react/animated/ColorAnimatedNode;->nativeAnimatedNodesManager:Lcom/facebook/react/animated/NativeAnimatedNodesManager;

    .line 48
    .line 49
    iget v4, p0, Lcom/facebook/react/animated/ColorAnimatedNode;->bNodeId:I

    .line 50
    .line 51
    invoke-virtual {v3, v4}, Lcom/facebook/react/animated/NativeAnimatedNodesManager;->getNodeById(I)Lcom/facebook/react/animated/AnimatedNode;

    .line 52
    .line 53
    .line 54
    move-result-object v3

    .line 55
    check-cast v3, Lcom/facebook/react/animated/ValueAnimatedNode;

    .line 56
    .line 57
    iget-object v4, p0, Lcom/facebook/react/animated/ColorAnimatedNode;->nativeAnimatedNodesManager:Lcom/facebook/react/animated/NativeAnimatedNodesManager;

    .line 58
    .line 59
    iget v5, p0, Lcom/facebook/react/animated/ColorAnimatedNode;->aNodeId:I

    .line 60
    .line 61
    invoke-virtual {v4, v5}, Lcom/facebook/react/animated/NativeAnimatedNodesManager;->getNodeById(I)Lcom/facebook/react/animated/AnimatedNode;

    .line 62
    .line 63
    .line 64
    move-result-object v4

    .line 65
    check-cast v4, Lcom/facebook/react/animated/ValueAnimatedNode;

    .line 66
    .line 67
    if-eqz v1, :cond_0

    .line 68
    .line 69
    invoke-static {v0}, Landroid/graphics/Color;->red(I)I

    .line 70
    .line 71
    .line 72
    move-result v5

    .line 73
    int-to-double v5, v5

    .line 74
    iput-wide v5, v1, Lcom/facebook/react/animated/ValueAnimatedNode;->nodeValue:D

    .line 75
    .line 76
    :cond_0
    if-eqz v2, :cond_1

    .line 77
    .line 78
    invoke-static {v0}, Landroid/graphics/Color;->green(I)I

    .line 79
    .line 80
    .line 81
    move-result v1

    .line 82
    int-to-double v5, v1

    .line 83
    iput-wide v5, v2, Lcom/facebook/react/animated/ValueAnimatedNode;->nodeValue:D

    .line 84
    .line 85
    :cond_1
    if-eqz v3, :cond_2

    .line 86
    .line 87
    invoke-static {v0}, Landroid/graphics/Color;->blue(I)I

    .line 88
    .line 89
    .line 90
    move-result v1

    .line 91
    int-to-double v1, v1

    .line 92
    iput-wide v1, v3, Lcom/facebook/react/animated/ValueAnimatedNode;->nodeValue:D

    .line 93
    .line 94
    :cond_2
    if-eqz v4, :cond_3

    .line 95
    .line 96
    invoke-static {v0}, Landroid/graphics/Color;->alpha(I)I

    .line 97
    .line 98
    .line 99
    move-result v0

    .line 100
    int-to-double v0, v0

    .line 101
    const-wide v2, 0x406fe00000000000L    # 255.0

    .line 102
    .line 103
    .line 104
    .line 105
    .line 106
    div-double/2addr v0, v2

    .line 107
    iput-wide v0, v4, Lcom/facebook/react/animated/ValueAnimatedNode;->nodeValue:D

    .line 108
    .line 109
    :cond_3
    const/4 v0, 0x1

    .line 110
    iput-boolean v0, p0, Lcom/facebook/react/animated/ColorAnimatedNode;->nativeColorApplied:Z

    .line 111
    .line 112
    :cond_4
    return-void
.end method


# virtual methods
.method public final getColor()I
    .locals 15

    .line 1
    invoke-direct {p0}, Lcom/facebook/react/animated/ColorAnimatedNode;->tryApplyNativeColor()V

    .line 2
    .line 3
    .line 4
    iget-object v0, p0, Lcom/facebook/react/animated/ColorAnimatedNode;->nativeAnimatedNodesManager:Lcom/facebook/react/animated/NativeAnimatedNodesManager;

    .line 5
    .line 6
    iget v1, p0, Lcom/facebook/react/animated/ColorAnimatedNode;->rNodeId:I

    .line 7
    .line 8
    invoke-virtual {v0, v1}, Lcom/facebook/react/animated/NativeAnimatedNodesManager;->getNodeById(I)Lcom/facebook/react/animated/AnimatedNode;

    .line 9
    .line 10
    .line 11
    move-result-object v0

    .line 12
    check-cast v0, Lcom/facebook/react/animated/ValueAnimatedNode;

    .line 13
    .line 14
    iget-object v1, p0, Lcom/facebook/react/animated/ColorAnimatedNode;->nativeAnimatedNodesManager:Lcom/facebook/react/animated/NativeAnimatedNodesManager;

    .line 15
    .line 16
    iget v2, p0, Lcom/facebook/react/animated/ColorAnimatedNode;->gNodeId:I

    .line 17
    .line 18
    invoke-virtual {v1, v2}, Lcom/facebook/react/animated/NativeAnimatedNodesManager;->getNodeById(I)Lcom/facebook/react/animated/AnimatedNode;

    .line 19
    .line 20
    .line 21
    move-result-object v1

    .line 22
    check-cast v1, Lcom/facebook/react/animated/ValueAnimatedNode;

    .line 23
    .line 24
    iget-object v2, p0, Lcom/facebook/react/animated/ColorAnimatedNode;->nativeAnimatedNodesManager:Lcom/facebook/react/animated/NativeAnimatedNodesManager;

    .line 25
    .line 26
    iget v3, p0, Lcom/facebook/react/animated/ColorAnimatedNode;->bNodeId:I

    .line 27
    .line 28
    invoke-virtual {v2, v3}, Lcom/facebook/react/animated/NativeAnimatedNodesManager;->getNodeById(I)Lcom/facebook/react/animated/AnimatedNode;

    .line 29
    .line 30
    .line 31
    move-result-object v2

    .line 32
    check-cast v2, Lcom/facebook/react/animated/ValueAnimatedNode;

    .line 33
    .line 34
    iget-object v3, p0, Lcom/facebook/react/animated/ColorAnimatedNode;->nativeAnimatedNodesManager:Lcom/facebook/react/animated/NativeAnimatedNodesManager;

    .line 35
    .line 36
    iget p0, p0, Lcom/facebook/react/animated/ColorAnimatedNode;->aNodeId:I

    .line 37
    .line 38
    invoke-virtual {v3, p0}, Lcom/facebook/react/animated/NativeAnimatedNodesManager;->getNodeById(I)Lcom/facebook/react/animated/AnimatedNode;

    .line 39
    .line 40
    .line 41
    move-result-object p0

    .line 42
    check-cast p0, Lcom/facebook/react/animated/ValueAnimatedNode;

    .line 43
    .line 44
    const-wide/16 v3, 0x0

    .line 45
    .line 46
    if-eqz v0, :cond_0

    .line 47
    .line 48
    iget-wide v5, v0, Lcom/facebook/react/animated/ValueAnimatedNode;->nodeValue:D

    .line 49
    .line 50
    move-wide v7, v5

    .line 51
    goto :goto_0

    .line 52
    :cond_0
    move-wide v7, v3

    .line 53
    :goto_0
    if-eqz v1, :cond_1

    .line 54
    .line 55
    iget-wide v0, v1, Lcom/facebook/react/animated/ValueAnimatedNode;->nodeValue:D

    .line 56
    .line 57
    move-wide v9, v0

    .line 58
    goto :goto_1

    .line 59
    :cond_1
    move-wide v9, v3

    .line 60
    :goto_1
    if-eqz v2, :cond_2

    .line 61
    .line 62
    iget-wide v0, v2, Lcom/facebook/react/animated/ValueAnimatedNode;->nodeValue:D

    .line 63
    .line 64
    move-wide v11, v0

    .line 65
    goto :goto_2

    .line 66
    :cond_2
    move-wide v11, v3

    .line 67
    :goto_2
    if-eqz p0, :cond_3

    .line 68
    .line 69
    iget-wide v3, p0, Lcom/facebook/react/animated/ValueAnimatedNode;->nodeValue:D

    .line 70
    .line 71
    :cond_3
    move-wide v13, v3

    .line 72
    invoke-static/range {v7 .. v14}, Lcom/facebook/react/views/view/ColorUtil;->normalize(DDDD)I

    .line 73
    .line 74
    .line 75
    move-result p0

    .line 76
    return p0
.end method

.method public onUpdateConfig(Lcom/facebook/react/bridge/ReadableMap;)V
    .locals 2

    .line 1
    const/4 v0, 0x0

    .line 2
    if-eqz p1, :cond_0

    .line 3
    .line 4
    const-string v1, "r"

    .line 5
    .line 6
    invoke-interface {p1, v1}, Lcom/facebook/react/bridge/ReadableMap;->getInt(Ljava/lang/String;)I

    .line 7
    .line 8
    .line 9
    move-result v1

    .line 10
    iput v1, p0, Lcom/facebook/react/animated/ColorAnimatedNode;->rNodeId:I

    .line 11
    .line 12
    const-string v1, "g"

    .line 13
    .line 14
    invoke-interface {p1, v1}, Lcom/facebook/react/bridge/ReadableMap;->getInt(Ljava/lang/String;)I

    .line 15
    .line 16
    .line 17
    move-result v1

    .line 18
    iput v1, p0, Lcom/facebook/react/animated/ColorAnimatedNode;->gNodeId:I

    .line 19
    .line 20
    const-string v1, "b"

    .line 21
    .line 22
    invoke-interface {p1, v1}, Lcom/facebook/react/bridge/ReadableMap;->getInt(Ljava/lang/String;)I

    .line 23
    .line 24
    .line 25
    move-result v1

    .line 26
    iput v1, p0, Lcom/facebook/react/animated/ColorAnimatedNode;->bNodeId:I

    .line 27
    .line 28
    const-string v1, "a"

    .line 29
    .line 30
    invoke-interface {p1, v1}, Lcom/facebook/react/bridge/ReadableMap;->getInt(Ljava/lang/String;)I

    .line 31
    .line 32
    .line 33
    move-result v1

    .line 34
    iput v1, p0, Lcom/facebook/react/animated/ColorAnimatedNode;->aNodeId:I

    .line 35
    .line 36
    const-string v1, "nativeColor"

    .line 37
    .line 38
    invoke-interface {p1, v1}, Lcom/facebook/react/bridge/ReadableMap;->getMap(Ljava/lang/String;)Lcom/facebook/react/bridge/ReadableMap;

    .line 39
    .line 40
    .line 41
    move-result-object p1

    .line 42
    iput-object p1, p0, Lcom/facebook/react/animated/ColorAnimatedNode;->nativeColor:Lcom/facebook/react/bridge/ReadableMap;

    .line 43
    .line 44
    iput-boolean v0, p0, Lcom/facebook/react/animated/ColorAnimatedNode;->nativeColorApplied:Z

    .line 45
    .line 46
    invoke-direct {p0}, Lcom/facebook/react/animated/ColorAnimatedNode;->tryApplyNativeColor()V

    .line 47
    .line 48
    .line 49
    return-void

    .line 50
    :cond_0
    iput v0, p0, Lcom/facebook/react/animated/ColorAnimatedNode;->rNodeId:I

    .line 51
    .line 52
    iput v0, p0, Lcom/facebook/react/animated/ColorAnimatedNode;->gNodeId:I

    .line 53
    .line 54
    iput v0, p0, Lcom/facebook/react/animated/ColorAnimatedNode;->bNodeId:I

    .line 55
    .line 56
    iput v0, p0, Lcom/facebook/react/animated/ColorAnimatedNode;->aNodeId:I

    .line 57
    .line 58
    const/4 p1, 0x0

    .line 59
    iput-object p1, p0, Lcom/facebook/react/animated/ColorAnimatedNode;->nativeColor:Lcom/facebook/react/bridge/ReadableMap;

    .line 60
    .line 61
    iput-boolean v0, p0, Lcom/facebook/react/animated/ColorAnimatedNode;->nativeColorApplied:Z

    .line 62
    .line 63
    return-void
.end method

.method public prettyPrint$ReactAndroid()Ljava/lang/String;
    .locals 7

    .line 1
    iget v0, p0, Lcom/facebook/react/animated/AnimatedNode;->tag:I

    .line 2
    .line 3
    iget v1, p0, Lcom/facebook/react/animated/ColorAnimatedNode;->rNodeId:I

    .line 4
    .line 5
    iget v2, p0, Lcom/facebook/react/animated/ColorAnimatedNode;->gNodeId:I

    .line 6
    .line 7
    iget v3, p0, Lcom/facebook/react/animated/ColorAnimatedNode;->bNodeId:I

    .line 8
    .line 9
    iget p0, p0, Lcom/facebook/react/animated/ColorAnimatedNode;->aNodeId:I

    .line 10
    .line 11
    const-string v4, "]: r: "

    .line 12
    .line 13
    const-string v5, "  g: "

    .line 14
    .line 15
    const-string v6, "ColorAnimatedNode["

    .line 16
    .line 17
    invoke-static {v6, v4, v0, v1, v5}, Les2;->m(Ljava/lang/String;Ljava/lang/String;IILjava/lang/String;)Ljava/lang/StringBuilder;

    .line 18
    .line 19
    .line 20
    move-result-object v0

    .line 21
    const-string v1, " b: "

    .line 22
    .line 23
    const-string v4, " a: "

    .line 24
    .line 25
    invoke-static {v0, v2, v1, v3, v4}, Les2;->u(Ljava/lang/StringBuilder;ILjava/lang/String;ILjava/lang/String;)V

    .line 26
    .line 27
    .line 28
    invoke-virtual {v0, p0}, Ljava/lang/StringBuilder;->append(I)Ljava/lang/StringBuilder;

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
