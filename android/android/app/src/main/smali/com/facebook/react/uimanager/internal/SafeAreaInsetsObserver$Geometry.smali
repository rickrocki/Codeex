.class final Lcom/facebook/react/uimanager/internal/SafeAreaInsetsObserver$Geometry;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"


# annotations
.annotation system Ldalvik/annotation/EnclosingClass;
    value = Lcom/facebook/react/uimanager/internal/SafeAreaInsetsObserver;
.end annotation

.annotation system Ldalvik/annotation/InnerClass;
    accessFlags = 0x1a
    name = "Geometry"
.end annotation


# instance fields
.field private final boundsRect:Landroid/graphics/RectF;

.field private final matrixValues:[F

.field private final toRoot:Landroid/graphics/Matrix;

.field private final visibleRect:Landroid/graphics/Rect;


# direct methods
.method public constructor <init>()V
    .locals 1

    .line 1
    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    .line 2
    .line 3
    .line 4
    new-instance v0, Landroid/graphics/Rect;

    .line 5
    .line 6
    invoke-direct {v0}, Landroid/graphics/Rect;-><init>()V

    .line 7
    .line 8
    .line 9
    iput-object v0, p0, Lcom/facebook/react/uimanager/internal/SafeAreaInsetsObserver$Geometry;->visibleRect:Landroid/graphics/Rect;

    .line 10
    .line 11
    new-instance v0, Landroid/graphics/Matrix;

    .line 12
    .line 13
    invoke-direct {v0}, Landroid/graphics/Matrix;-><init>()V

    .line 14
    .line 15
    .line 16
    iput-object v0, p0, Lcom/facebook/react/uimanager/internal/SafeAreaInsetsObserver$Geometry;->toRoot:Landroid/graphics/Matrix;

    .line 17
    .line 18
    new-instance v0, Landroid/graphics/RectF;

    .line 19
    .line 20
    invoke-direct {v0}, Landroid/graphics/RectF;-><init>()V

    .line 21
    .line 22
    .line 23
    iput-object v0, p0, Lcom/facebook/react/uimanager/internal/SafeAreaInsetsObserver$Geometry;->boundsRect:Landroid/graphics/RectF;

    .line 24
    .line 25
    const/16 v0, 0x9

    .line 26
    .line 27
    new-array v0, v0, [F

    .line 28
    .line 29
    iput-object v0, p0, Lcom/facebook/react/uimanager/internal/SafeAreaInsetsObserver$Geometry;->matrixValues:[F

    .line 30
    .line 31
    return-void
.end method


# virtual methods
.method public final getBoundsRect()Landroid/graphics/RectF;
    .locals 0

    .line 1
    iget-object p0, p0, Lcom/facebook/react/uimanager/internal/SafeAreaInsetsObserver$Geometry;->boundsRect:Landroid/graphics/RectF;

    .line 2
    .line 3
    return-object p0
.end method

.method public final getMatrixValues()[F
    .locals 0

    .line 1
    iget-object p0, p0, Lcom/facebook/react/uimanager/internal/SafeAreaInsetsObserver$Geometry;->matrixValues:[F

    .line 2
    .line 3
    return-object p0
.end method

.method public final getToRoot()Landroid/graphics/Matrix;
    .locals 0

    .line 1
    iget-object p0, p0, Lcom/facebook/react/uimanager/internal/SafeAreaInsetsObserver$Geometry;->toRoot:Landroid/graphics/Matrix;

    .line 2
    .line 3
    return-object p0
.end method

.method public final getVisibleRect()Landroid/graphics/Rect;
    .locals 0

    .line 1
    iget-object p0, p0, Lcom/facebook/react/uimanager/internal/SafeAreaInsetsObserver$Geometry;->visibleRect:Landroid/graphics/Rect;

    .line 2
    .line 3
    return-object p0
.end method
