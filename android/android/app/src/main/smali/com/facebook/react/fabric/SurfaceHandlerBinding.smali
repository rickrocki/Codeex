.class public Lcom/facebook/react/fabric/SurfaceHandlerBinding;
.super Lcom/facebook/jni/HybridClassBase;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"


# annotations
.annotation system Ldalvik/annotation/MemberClasses;
    value = {
        Lcom/facebook/react/fabric/SurfaceHandlerBinding$Companion;
    }
.end annotation


# static fields
.field private static final Companion:Lcom/facebook/react/fabric/SurfaceHandlerBinding$Companion;

.field public static final DISPLAY_MODE_HIDDEN:I = 0x2
    .annotation runtime Ljava/lang/Deprecated;
    .end annotation
.end field

.field public static final DISPLAY_MODE_SUSPENDED:I = 0x1
    .annotation runtime Ljava/lang/Deprecated;
    .end annotation
.end field

.field public static final DISPLAY_MODE_VISIBLE:I
    .annotation runtime Ljava/lang/Deprecated;
    .end annotation
.end field

.field private static final NO_SURFACE_ID:I


# direct methods
.method static constructor <clinit>()V
    .locals 2

    .line 1
    new-instance v0, Lcom/facebook/react/fabric/SurfaceHandlerBinding$Companion;

    .line 2
    .line 3
    const/4 v1, 0x0

    .line 4
    invoke-direct {v0, v1}, Lcom/facebook/react/fabric/SurfaceHandlerBinding$Companion;-><init>(Lkotlin/jvm/internal/DefaultConstructorMarker;)V

    .line 5
    .line 6
    .line 7
    sput-object v0, Lcom/facebook/react/fabric/SurfaceHandlerBinding;->Companion:Lcom/facebook/react/fabric/SurfaceHandlerBinding$Companion;

    .line 8
    .line 9
    invoke-static {}, Lcom/facebook/react/fabric/FabricSoLoader;->staticInit()V

    .line 10
    .line 11
    .line 12
    return-void
.end method

.method public constructor <init>(Ljava/lang/String;)V
    .locals 1

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    invoke-direct {p0}, Lcom/facebook/jni/HybridClassBase;-><init>()V

    .line 5
    .line 6
    .line 7
    const/4 v0, 0x0

    .line 8
    invoke-direct {p0, v0, p1}, Lcom/facebook/react/fabric/SurfaceHandlerBinding;->initHybrid(ILjava/lang/String;)V

    .line 9
    .line 10
    .line 11
    return-void
.end method

.method private final native _getModuleName()Ljava/lang/String;
.end method

.method private final native _getSurfaceId()I
.end method

.method private final native _isRunning()Z
.end method

.method private final native initHybrid(ILjava/lang/String;)V
.end method

.method private final native setDisplayMode(I)V
.end method

.method private final native setLayoutConstraintsNative(FFFFFFZZFF)V
.end method


# virtual methods
.method public final getModuleName()Ljava/lang/String;
    .locals 0

    .line 1
    invoke-direct {p0}, Lcom/facebook/react/fabric/SurfaceHandlerBinding;->_getModuleName()Ljava/lang/String;

    .line 2
    .line 3
    .line 4
    move-result-object p0

    .line 5
    return-object p0
.end method

.method public final getSurfaceId()I
    .locals 0

    .line 1
    invoke-direct {p0}, Lcom/facebook/react/fabric/SurfaceHandlerBinding;->_getSurfaceId()I

    .line 2
    .line 3
    .line 4
    move-result p0

    .line 5
    return p0
.end method

.method public final isRunning()Z
    .locals 0

    .line 1
    invoke-direct {p0}, Lcom/facebook/react/fabric/SurfaceHandlerBinding;->_isRunning()Z

    .line 2
    .line 3
    .line 4
    move-result p0

    .line 5
    return p0
.end method

.method public final setLayoutConstraints(IIIIZZFF)V
    .locals 15

    .line 1
    move/from16 v0, p1

    .line 2
    .line 3
    move/from16 v1, p2

    .line 4
    .line 5
    sget-object v2, Lcom/facebook/react/fabric/mounting/LayoutMetricsConversions;->Companion:Lcom/facebook/react/fabric/mounting/LayoutMetricsConversions$Companion;

    .line 6
    .line 7
    invoke-virtual {v2, v0}, Lcom/facebook/react/fabric/mounting/LayoutMetricsConversions$Companion;->getMinSize(I)F

    .line 8
    .line 9
    .line 10
    move-result v3

    .line 11
    div-float v5, v3, p7

    .line 12
    .line 13
    invoke-virtual {v2, v0}, Lcom/facebook/react/fabric/mounting/LayoutMetricsConversions$Companion;->getMaxSize(I)F

    .line 14
    .line 15
    .line 16
    move-result v0

    .line 17
    div-float v6, v0, p7

    .line 18
    .line 19
    invoke-virtual {v2, v1}, Lcom/facebook/react/fabric/mounting/LayoutMetricsConversions$Companion;->getMinSize(I)F

    .line 20
    .line 21
    .line 22
    move-result v0

    .line 23
    div-float v7, v0, p7

    .line 24
    .line 25
    invoke-virtual {v2, v1}, Lcom/facebook/react/fabric/mounting/LayoutMetricsConversions$Companion;->getMaxSize(I)F

    .line 26
    .line 27
    .line 28
    move-result v0

    .line 29
    div-float v8, v0, p7

    .line 30
    .line 31
    move/from16 v0, p3

    .line 32
    .line 33
    int-to-float v0, v0

    .line 34
    div-float v9, v0, p7

    .line 35
    .line 36
    move/from16 v0, p4

    .line 37
    .line 38
    int-to-float v0, v0

    .line 39
    div-float v10, v0, p7

    .line 40
    .line 41
    move-object v4, p0

    .line 42
    move/from16 v11, p5

    .line 43
    .line 44
    move/from16 v12, p6

    .line 45
    .line 46
    move/from16 v13, p7

    .line 47
    .line 48
    move/from16 v14, p8

    .line 49
    .line 50
    invoke-direct/range {v4 .. v14}, Lcom/facebook/react/fabric/SurfaceHandlerBinding;->setLayoutConstraintsNative(FFFFFFZZFF)V

    .line 51
    .line 52
    .line 53
    return-void
.end method

.method public final setMountable(Z)V
    .locals 0

    .line 1
    xor-int/lit8 p1, p1, 0x1

    .line 2
    .line 3
    invoke-direct {p0, p1}, Lcom/facebook/react/fabric/SurfaceHandlerBinding;->setDisplayMode(I)V

    .line 4
    .line 5
    .line 6
    return-void
.end method

.method public final native setProps(Lcom/facebook/react/bridge/NativeMap;)V
.end method
