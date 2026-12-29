.class public final Lcom/facebook/react/fabric/ViewTransitionSnapshotManager;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"

# interfaces
.implements Lcom/facebook/react/bridge/UIManagerListener;


# annotations
.annotation system Ldalvik/annotation/MemberClasses;
    value = {
        Lcom/facebook/react/fabric/ViewTransitionSnapshotManager$Companion;
    }
.end annotation


# static fields
.field public static final Companion:Lcom/facebook/react/fabric/ViewTransitionSnapshotManager$Companion;


# instance fields
.field private listenerRegistered:Z

.field private final mainHandler:Landroid/os/Handler;

.field private final mountingManager:Lcom/facebook/react/fabric/mounting/MountingManager;

.field private final pendingTargets:Ljava/util/LinkedHashMap;
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "Ljava/util/LinkedHashMap<",
            "Ljava/lang/Integer;",
            "Ljava/lang/Integer;",
            ">;"
        }
    .end annotation
.end field

.field private final uiManager:Lcom/facebook/react/fabric/FabricUIManager;

.field private final viewSnapshots:Ljava/util/LinkedHashMap;
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "Ljava/util/LinkedHashMap<",
            "Ljava/lang/Integer;",
            "Landroid/graphics/Bitmap;",
            ">;"
        }
    .end annotation
.end field


# direct methods
.method static constructor <clinit>()V
    .locals 2

    .line 1
    new-instance v0, Lcom/facebook/react/fabric/ViewTransitionSnapshotManager$Companion;

    .line 2
    .line 3
    const/4 v1, 0x0

    .line 4
    invoke-direct {v0, v1}, Lcom/facebook/react/fabric/ViewTransitionSnapshotManager$Companion;-><init>(Lkotlin/jvm/internal/DefaultConstructorMarker;)V

    .line 5
    .line 6
    .line 7
    sput-object v0, Lcom/facebook/react/fabric/ViewTransitionSnapshotManager;->Companion:Lcom/facebook/react/fabric/ViewTransitionSnapshotManager$Companion;

    .line 8
    .line 9
    return-void
.end method

.method public constructor <init>(Lcom/facebook/react/fabric/FabricUIManager;Lcom/facebook/react/fabric/mounting/MountingManager;)V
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
    iput-object p1, p0, Lcom/facebook/react/fabric/ViewTransitionSnapshotManager;->uiManager:Lcom/facebook/react/fabric/FabricUIManager;

    .line 11
    .line 12
    iput-object p2, p0, Lcom/facebook/react/fabric/ViewTransitionSnapshotManager;->mountingManager:Lcom/facebook/react/fabric/mounting/MountingManager;

    .line 13
    .line 14
    new-instance p1, Ljava/util/LinkedHashMap;

    .line 15
    .line 16
    invoke-direct {p1}, Ljava/util/LinkedHashMap;-><init>()V

    .line 17
    .line 18
    .line 19
    iput-object p1, p0, Lcom/facebook/react/fabric/ViewTransitionSnapshotManager;->viewSnapshots:Ljava/util/LinkedHashMap;

    .line 20
    .line 21
    new-instance p1, Ljava/util/LinkedHashMap;

    .line 22
    .line 23
    invoke-direct {p1}, Ljava/util/LinkedHashMap;-><init>()V

    .line 24
    .line 25
    .line 26
    iput-object p1, p0, Lcom/facebook/react/fabric/ViewTransitionSnapshotManager;->pendingTargets:Ljava/util/LinkedHashMap;

    .line 27
    .line 28
    new-instance p1, Landroid/os/Handler;

    .line 29
    .line 30
    invoke-static {}, Landroid/os/Looper;->getMainLooper()Landroid/os/Looper;

    .line 31
    .line 32
    .line 33
    move-result-object p2

    .line 34
    invoke-direct {p1, p2}, Landroid/os/Handler;-><init>(Landroid/os/Looper;)V

    .line 35
    .line 36
    .line 37
    iput-object p1, p0, Lcom/facebook/react/fabric/ViewTransitionSnapshotManager;->mainHandler:Landroid/os/Handler;

    .line 38
    .line 39
    return-void
.end method

.method public static synthetic a(Lcom/facebook/react/fabric/ViewTransitionSnapshotManager;II)V
    .locals 0

    .line 1
    invoke-static {p0, p1, p2}, Lcom/facebook/react/fabric/ViewTransitionSnapshotManager;->captureViewSnapshot$lambda$0(Lcom/facebook/react/fabric/ViewTransitionSnapshotManager;II)V

    .line 2
    .line 3
    .line 4
    return-void
.end method

.method public static synthetic b(Lcom/facebook/react/fabric/ViewTransitionSnapshotManager;II)V
    .locals 0

    .line 1
    invoke-static {p0, p1, p2}, Lcom/facebook/react/fabric/ViewTransitionSnapshotManager;->setViewSnapshot$lambda$0(Lcom/facebook/react/fabric/ViewTransitionSnapshotManager;II)V

    .line 2
    .line 3
    .line 4
    return-void
.end method

.method public static synthetic c(IILandroid/graphics/Bitmap;IILcom/facebook/react/fabric/ViewTransitionSnapshotManager;ILandroid/view/View;I)V
    .locals 0

    .line 1
    invoke-static/range {p0 .. p8}, Lcom/facebook/react/fabric/ViewTransitionSnapshotManager;->captureHardwareBitmap$lambda$0(IILandroid/graphics/Bitmap;IILcom/facebook/react/fabric/ViewTransitionSnapshotManager;ILandroid/view/View;I)V

    .line 2
    .line 3
    .line 4
    return-void
.end method

.method private final captureHardwareBitmap(Landroid/view/View;ILandroid/view/Window;)V
    .locals 11

    .line 1
    const/4 v0, 0x2

    .line 2
    new-array v0, v0, [I

    .line 3
    .line 4
    invoke-virtual {p1, v0}, Landroid/view/View;->getLocationInWindow([I)V

    .line 5
    .line 6
    .line 7
    invoke-virtual {p1}, Landroid/view/View;->getWidth()I

    .line 8
    .line 9
    .line 10
    move-result v2

    .line 11
    invoke-virtual {p1}, Landroid/view/View;->getHeight()I

    .line 12
    .line 13
    .line 14
    move-result v3

    .line 15
    if-lez v2, :cond_4

    .line 16
    .line 17
    if-lez v3, :cond_4

    .line 18
    .line 19
    new-instance v1, Landroid/graphics/Rect;

    .line 20
    .line 21
    const/4 v4, 0x0

    .line 22
    aget v5, v0, v4

    .line 23
    .line 24
    const/4 v6, 0x1

    .line 25
    aget v0, v0, v6

    .line 26
    .line 27
    add-int v6, v5, v2

    .line 28
    .line 29
    add-int v7, v0, v3

    .line 30
    .line 31
    invoke-direct {v1, v5, v0, v6, v7}, Landroid/graphics/Rect;-><init>(IIII)V

    .line 32
    .line 33
    .line 34
    invoke-virtual {p3}, Landroid/view/Window;->getDecorView()Landroid/view/View;

    .line 35
    .line 36
    .line 37
    move-result-object v0

    .line 38
    invoke-virtual {v0}, Landroid/view/View;->getWidth()I

    .line 39
    .line 40
    .line 41
    move-result v0

    .line 42
    invoke-virtual {p3}, Landroid/view/Window;->getDecorView()Landroid/view/View;

    .line 43
    .line 44
    .line 45
    move-result-object v5

    .line 46
    invoke-virtual {v5}, Landroid/view/View;->getHeight()I

    .line 47
    .line 48
    .line 49
    move-result v5

    .line 50
    new-instance v10, Landroid/graphics/Rect;

    .line 51
    .line 52
    iget v6, v1, Landroid/graphics/Rect;->left:I

    .line 53
    .line 54
    if-gez v6, :cond_0

    .line 55
    .line 56
    move v6, v4

    .line 57
    :cond_0
    iget v7, v1, Landroid/graphics/Rect;->top:I

    .line 58
    .line 59
    if-ltz v7, :cond_1

    .line 60
    .line 61
    move v4, v7

    .line 62
    :cond_1
    iget v7, v1, Landroid/graphics/Rect;->right:I

    .line 63
    .line 64
    if-gt v7, v0, :cond_2

    .line 65
    .line 66
    move v0, v7

    .line 67
    :cond_2
    iget v7, v1, Landroid/graphics/Rect;->bottom:I

    .line 68
    .line 69
    if-gt v7, v5, :cond_3

    .line 70
    .line 71
    move v5, v7

    .line 72
    :cond_3
    invoke-direct {v10, v6, v4, v0, v5}, Landroid/graphics/Rect;-><init>(IIII)V

    .line 73
    .line 74
    .line 75
    invoke-virtual {v10}, Landroid/graphics/Rect;->isEmpty()Z

    .line 76
    .line 77
    .line 78
    move-result v0

    .line 79
    if-nez v0, :cond_4

    .line 80
    .line 81
    invoke-virtual {v10}, Landroid/graphics/Rect;->width()I

    .line 82
    .line 83
    .line 84
    move-result v0

    .line 85
    invoke-virtual {v10}, Landroid/graphics/Rect;->height()I

    .line 86
    .line 87
    .line 88
    move-result v4

    .line 89
    sget-object v5, Landroid/graphics/Bitmap$Config;->ARGB_8888:Landroid/graphics/Bitmap$Config;

    .line 90
    .line 91
    invoke-static {v0, v4, v5}, Landroid/graphics/Bitmap;->createBitmap(IILandroid/graphics/Bitmap$Config;)Landroid/graphics/Bitmap;

    .line 92
    .line 93
    .line 94
    move-result-object v4

    .line 95
    iget v0, v10, Landroid/graphics/Rect;->left:I

    .line 96
    .line 97
    iget v5, v1, Landroid/graphics/Rect;->left:I

    .line 98
    .line 99
    sub-int v5, v0, v5

    .line 100
    .line 101
    iget v0, v10, Landroid/graphics/Rect;->top:I

    .line 102
    .line 103
    iget v1, v1, Landroid/graphics/Rect;->top:I

    .line 104
    .line 105
    sub-int v6, v0, v1

    .line 106
    .line 107
    :try_start_0
    new-instance v1, Lv73;
    :try_end_0
    .catch Ljava/lang/IllegalArgumentException; {:try_start_0 .. :try_end_0} :catch_0

    .line 108
    .line 109
    move-object v7, p0

    .line 110
    move-object v9, p1

    .line 111
    move v8, p2

    .line 112
    :try_start_1
    invoke-direct/range {v1 .. v9}, Lv73;-><init>(IILandroid/graphics/Bitmap;IILcom/facebook/react/fabric/ViewTransitionSnapshotManager;ILandroid/view/View;)V

    .line 113
    .line 114
    .line 115
    iget-object p0, v7, Lcom/facebook/react/fabric/ViewTransitionSnapshotManager;->mainHandler:Landroid/os/Handler;

    .line 116
    .line 117
    invoke-static {p3, v10, v4, v1, p0}, Lzv2;->l(Landroid/view/Window;Landroid/graphics/Rect;Landroid/graphics/Bitmap;Lv73;Landroid/os/Handler;)V
    :try_end_1
    .catch Ljava/lang/IllegalArgumentException; {:try_start_1 .. :try_end_1} :catch_1

    .line 118
    .line 119
    .line 120
    return-void

    .line 121
    :catch_0
    move-object v7, p0

    .line 122
    move-object v9, p1

    .line 123
    move v8, p2

    .line 124
    :catch_1
    invoke-virtual {v4}, Landroid/graphics/Bitmap;->recycle()V

    .line 125
    .line 126
    .line 127
    sget-object p0, Lcom/facebook/react/fabric/ViewTransitionSnapshotManager;->Companion:Lcom/facebook/react/fabric/ViewTransitionSnapshotManager$Companion;

    .line 128
    .line 129
    invoke-static {p0, v9}, Lcom/facebook/react/fabric/ViewTransitionSnapshotManager$Companion;->access$captureSoftwareBitmap(Lcom/facebook/react/fabric/ViewTransitionSnapshotManager$Companion;Landroid/view/View;)Landroid/graphics/Bitmap;

    .line 130
    .line 131
    .line 132
    move-result-object p0

    .line 133
    if-eqz p0, :cond_4

    .line 134
    .line 135
    invoke-direct {v7, v8, p0}, Lcom/facebook/react/fabric/ViewTransitionSnapshotManager;->onBitmapCaptured(ILandroid/graphics/Bitmap;)V

    .line 136
    .line 137
    .line 138
    :cond_4
    return-void
.end method

.method private static final captureHardwareBitmap$lambda$0(IILandroid/graphics/Bitmap;IILcom/facebook/react/fabric/ViewTransitionSnapshotManager;ILandroid/view/View;I)V
    .locals 0

    .line 1
    if-nez p8, :cond_0

    .line 2
    .line 3
    sget-object p7, Landroid/graphics/Bitmap$Config;->ARGB_8888:Landroid/graphics/Bitmap$Config;

    .line 4
    .line 5
    invoke-static {p0, p1, p7}, Landroid/graphics/Bitmap;->createBitmap(IILandroid/graphics/Bitmap$Config;)Landroid/graphics/Bitmap;

    .line 6
    .line 7
    .line 8
    move-result-object p0

    .line 9
    new-instance p1, Landroid/graphics/Canvas;

    .line 10
    .line 11
    invoke-direct {p1, p0}, Landroid/graphics/Canvas;-><init>(Landroid/graphics/Bitmap;)V

    .line 12
    .line 13
    .line 14
    int-to-float p3, p3

    .line 15
    int-to-float p4, p4

    .line 16
    const/4 p7, 0x0

    .line 17
    invoke-virtual {p1, p2, p3, p4, p7}, Landroid/graphics/Canvas;->drawBitmap(Landroid/graphics/Bitmap;FFLandroid/graphics/Paint;)V

    .line 18
    .line 19
    .line 20
    invoke-virtual {p2}, Landroid/graphics/Bitmap;->recycle()V

    .line 21
    .line 22
    .line 23
    invoke-direct {p5, p6, p0}, Lcom/facebook/react/fabric/ViewTransitionSnapshotManager;->onBitmapCaptured(ILandroid/graphics/Bitmap;)V

    .line 24
    .line 25
    .line 26
    return-void

    .line 27
    :cond_0
    invoke-virtual {p2}, Landroid/graphics/Bitmap;->recycle()V

    .line 28
    .line 29
    .line 30
    sget-object p0, Lcom/facebook/react/fabric/ViewTransitionSnapshotManager;->Companion:Lcom/facebook/react/fabric/ViewTransitionSnapshotManager$Companion;

    .line 31
    .line 32
    invoke-static {p0, p7}, Lcom/facebook/react/fabric/ViewTransitionSnapshotManager$Companion;->access$captureSoftwareBitmap(Lcom/facebook/react/fabric/ViewTransitionSnapshotManager$Companion;Landroid/view/View;)Landroid/graphics/Bitmap;

    .line 33
    .line 34
    .line 35
    move-result-object p0

    .line 36
    if-eqz p0, :cond_1

    .line 37
    .line 38
    invoke-direct {p5, p6, p0}, Lcom/facebook/react/fabric/ViewTransitionSnapshotManager;->onBitmapCaptured(ILandroid/graphics/Bitmap;)V

    .line 39
    .line 40
    .line 41
    :cond_1
    return-void
.end method

.method private static final captureViewSnapshot$lambda$0(Lcom/facebook/react/fabric/ViewTransitionSnapshotManager;II)V
    .locals 3

    .line 1
    iget-object v0, p0, Lcom/facebook/react/fabric/ViewTransitionSnapshotManager;->mountingManager:Lcom/facebook/react/fabric/mounting/MountingManager;

    .line 2
    .line 3
    invoke-virtual {v0, p1}, Lcom/facebook/react/fabric/mounting/MountingManager;->getSurfaceManager(I)Lcom/facebook/react/fabric/mounting/SurfaceMountingManager;

    .line 4
    .line 5
    .line 6
    move-result-object p1

    .line 7
    if-eqz p1, :cond_4

    .line 8
    .line 9
    invoke-virtual {p1, p2}, Lcom/facebook/react/fabric/mounting/SurfaceMountingManager;->getViewExists(I)Z

    .line 10
    .line 11
    .line 12
    move-result v0

    .line 13
    if-eqz v0, :cond_4

    .line 14
    .line 15
    invoke-virtual {p1, p2}, Lcom/facebook/react/fabric/mounting/SurfaceMountingManager;->getView(I)Landroid/view/View;

    .line 16
    .line 17
    .line 18
    move-result-object p1

    .line 19
    invoke-virtual {p1}, Landroid/view/View;->getWidth()I

    .line 20
    .line 21
    .line 22
    move-result v0

    .line 23
    if-lez v0, :cond_4

    .line 24
    .line 25
    invoke-virtual {p1}, Landroid/view/View;->getHeight()I

    .line 26
    .line 27
    .line 28
    move-result v0

    .line 29
    if-lez v0, :cond_4

    .line 30
    .line 31
    invoke-static {}, Lcom/facebook/react/internal/featureflags/ReactNativeFeatureFlags;->viewTransitionUseHardwareBitmapAndroid()Z

    .line 32
    .line 33
    .line 34
    move-result v0

    .line 35
    if-eqz v0, :cond_3

    .line 36
    .line 37
    sget v0, Landroid/os/Build$VERSION;->SDK_INT:I

    .line 38
    .line 39
    const/16 v1, 0x1a

    .line 40
    .line 41
    if-lt v0, v1, :cond_3

    .line 42
    .line 43
    invoke-virtual {p1}, Landroid/view/View;->getContext()Landroid/content/Context;

    .line 44
    .line 45
    .line 46
    move-result-object v0

    .line 47
    instance-of v1, v0, Lcom/facebook/react/bridge/ReactContext;

    .line 48
    .line 49
    const/4 v2, 0x0

    .line 50
    if-eqz v1, :cond_0

    .line 51
    .line 52
    check-cast v0, Lcom/facebook/react/bridge/ReactContext;

    .line 53
    .line 54
    goto :goto_0

    .line 55
    :cond_0
    move-object v0, v2

    .line 56
    :goto_0
    if-eqz v0, :cond_1

    .line 57
    .line 58
    invoke-virtual {v0}, Lcom/facebook/react/bridge/ReactContext;->getCurrentActivity()Landroid/app/Activity;

    .line 59
    .line 60
    .line 61
    move-result-object v0

    .line 62
    if-eqz v0, :cond_1

    .line 63
    .line 64
    invoke-virtual {v0}, Landroid/app/Activity;->getWindow()Landroid/view/Window;

    .line 65
    .line 66
    .line 67
    move-result-object v2

    .line 68
    :cond_1
    if-eqz v2, :cond_2

    .line 69
    .line 70
    invoke-direct {p0, p1, p2, v2}, Lcom/facebook/react/fabric/ViewTransitionSnapshotManager;->captureHardwareBitmap(Landroid/view/View;ILandroid/view/Window;)V

    .line 71
    .line 72
    .line 73
    return-void

    .line 74
    :cond_2
    sget-object v0, Lcom/facebook/react/fabric/ViewTransitionSnapshotManager;->Companion:Lcom/facebook/react/fabric/ViewTransitionSnapshotManager$Companion;

    .line 75
    .line 76
    invoke-static {v0, p1}, Lcom/facebook/react/fabric/ViewTransitionSnapshotManager$Companion;->access$captureSoftwareBitmap(Lcom/facebook/react/fabric/ViewTransitionSnapshotManager$Companion;Landroid/view/View;)Landroid/graphics/Bitmap;

    .line 77
    .line 78
    .line 79
    move-result-object p1

    .line 80
    if-eqz p1, :cond_4

    .line 81
    .line 82
    invoke-direct {p0, p2, p1}, Lcom/facebook/react/fabric/ViewTransitionSnapshotManager;->onBitmapCaptured(ILandroid/graphics/Bitmap;)V

    .line 83
    .line 84
    .line 85
    return-void

    .line 86
    :cond_3
    sget-object v0, Lcom/facebook/react/fabric/ViewTransitionSnapshotManager;->Companion:Lcom/facebook/react/fabric/ViewTransitionSnapshotManager$Companion;

    .line 87
    .line 88
    invoke-static {v0, p1}, Lcom/facebook/react/fabric/ViewTransitionSnapshotManager$Companion;->access$captureSoftwareBitmap(Lcom/facebook/react/fabric/ViewTransitionSnapshotManager$Companion;Landroid/view/View;)Landroid/graphics/Bitmap;

    .line 89
    .line 90
    .line 91
    move-result-object p1

    .line 92
    if-eqz p1, :cond_4

    .line 93
    .line 94
    invoke-direct {p0, p2, p1}, Lcom/facebook/react/fabric/ViewTransitionSnapshotManager;->onBitmapCaptured(ILandroid/graphics/Bitmap;)V

    .line 95
    .line 96
    .line 97
    :cond_4
    return-void
.end method

.method private static final clearPendingSnapshots$lambda$0(Lcom/facebook/react/fabric/ViewTransitionSnapshotManager;)V
    .locals 1

    .line 1
    iget-object v0, p0, Lcom/facebook/react/fabric/ViewTransitionSnapshotManager;->viewSnapshots:Ljava/util/LinkedHashMap;

    .line 2
    .line 3
    invoke-virtual {v0}, Ljava/util/LinkedHashMap;->clear()V

    .line 4
    .line 5
    .line 6
    iget-object v0, p0, Lcom/facebook/react/fabric/ViewTransitionSnapshotManager;->pendingTargets:Ljava/util/LinkedHashMap;

    .line 7
    .line 8
    invoke-virtual {v0}, Ljava/util/LinkedHashMap;->clear()V

    .line 9
    .line 10
    .line 11
    iget-boolean v0, p0, Lcom/facebook/react/fabric/ViewTransitionSnapshotManager;->listenerRegistered:Z

    .line 12
    .line 13
    if-eqz v0, :cond_0

    .line 14
    .line 15
    const/4 v0, 0x0

    .line 16
    iput-boolean v0, p0, Lcom/facebook/react/fabric/ViewTransitionSnapshotManager;->listenerRegistered:Z

    .line 17
    .line 18
    iget-object v0, p0, Lcom/facebook/react/fabric/ViewTransitionSnapshotManager;->uiManager:Lcom/facebook/react/fabric/FabricUIManager;

    .line 19
    .line 20
    invoke-virtual {v0, p0}, Lcom/facebook/react/fabric/FabricUIManager;->removeUIManagerEventListener(Lcom/facebook/react/bridge/UIManagerListener;)V

    .line 21
    .line 22
    .line 23
    :cond_0
    return-void
.end method

.method public static synthetic d(Lcom/facebook/react/fabric/ViewTransitionSnapshotManager;)V
    .locals 0

    .line 1
    invoke-static {p0}, Lcom/facebook/react/fabric/ViewTransitionSnapshotManager;->clearPendingSnapshots$lambda$0(Lcom/facebook/react/fabric/ViewTransitionSnapshotManager;)V

    .line 2
    .line 3
    .line 4
    return-void
.end method

.method private final ensureListenerRegistered()V
    .locals 1

    .line 1
    iget-boolean v0, p0, Lcom/facebook/react/fabric/ViewTransitionSnapshotManager;->listenerRegistered:Z

    .line 2
    .line 3
    if-nez v0, :cond_0

    .line 4
    .line 5
    const/4 v0, 0x1

    .line 6
    iput-boolean v0, p0, Lcom/facebook/react/fabric/ViewTransitionSnapshotManager;->listenerRegistered:Z

    .line 7
    .line 8
    iget-object v0, p0, Lcom/facebook/react/fabric/ViewTransitionSnapshotManager;->uiManager:Lcom/facebook/react/fabric/FabricUIManager;

    .line 9
    .line 10
    invoke-virtual {v0, p0}, Lcom/facebook/react/fabric/FabricUIManager;->addUIManagerEventListener(Lcom/facebook/react/bridge/UIManagerListener;)V

    .line 11
    .line 12
    .line 13
    :cond_0
    return-void
.end method

.method private final onBitmapCaptured(ILandroid/graphics/Bitmap;)V
    .locals 2

    .line 1
    iget-object v0, p0, Lcom/facebook/react/fabric/ViewTransitionSnapshotManager;->viewSnapshots:Ljava/util/LinkedHashMap;

    .line 2
    .line 3
    invoke-static {p1}, Ljava/lang/Integer;->valueOf(I)Ljava/lang/Integer;

    .line 4
    .line 5
    .line 6
    move-result-object v1

    .line 7
    invoke-interface {v0, v1, p2}, Ljava/util/Map;->put(Ljava/lang/Object;Ljava/lang/Object;)Ljava/lang/Object;

    .line 8
    .line 9
    .line 10
    iget-object p2, p0, Lcom/facebook/react/fabric/ViewTransitionSnapshotManager;->pendingTargets:Ljava/util/LinkedHashMap;

    .line 11
    .line 12
    invoke-static {p1}, Ljava/lang/Integer;->valueOf(I)Ljava/lang/Integer;

    .line 13
    .line 14
    .line 15
    move-result-object p1

    .line 16
    invoke-interface {p2, p1}, Ljava/util/Map;->containsKey(Ljava/lang/Object;)Z

    .line 17
    .line 18
    .line 19
    move-result p1

    .line 20
    if-eqz p1, :cond_0

    .line 21
    .line 22
    invoke-direct {p0}, Lcom/facebook/react/fabric/ViewTransitionSnapshotManager;->ensureListenerRegistered()V

    .line 23
    .line 24
    .line 25
    :cond_0
    return-void
.end method

.method private static final setViewSnapshot$lambda$0(Lcom/facebook/react/fabric/ViewTransitionSnapshotManager;II)V
    .locals 2

    .line 1
    iget-object v0, p0, Lcom/facebook/react/fabric/ViewTransitionSnapshotManager;->pendingTargets:Ljava/util/LinkedHashMap;

    .line 2
    .line 3
    invoke-static {p1}, Ljava/lang/Integer;->valueOf(I)Ljava/lang/Integer;

    .line 4
    .line 5
    .line 6
    move-result-object v1

    .line 7
    invoke-static {p2}, Ljava/lang/Integer;->valueOf(I)Ljava/lang/Integer;

    .line 8
    .line 9
    .line 10
    move-result-object p2

    .line 11
    invoke-interface {v0, v1, p2}, Ljava/util/Map;->put(Ljava/lang/Object;Ljava/lang/Object;)Ljava/lang/Object;

    .line 12
    .line 13
    .line 14
    iget-object p2, p0, Lcom/facebook/react/fabric/ViewTransitionSnapshotManager;->viewSnapshots:Ljava/util/LinkedHashMap;

    .line 15
    .line 16
    invoke-static {p1}, Ljava/lang/Integer;->valueOf(I)Ljava/lang/Integer;

    .line 17
    .line 18
    .line 19
    move-result-object p1

    .line 20
    invoke-interface {p2, p1}, Ljava/util/Map;->containsKey(Ljava/lang/Object;)Z

    .line 21
    .line 22
    .line 23
    move-result p1

    .line 24
    if-eqz p1, :cond_0

    .line 25
    .line 26
    invoke-direct {p0}, Lcom/facebook/react/fabric/ViewTransitionSnapshotManager;->ensureListenerRegistered()V

    .line 27
    .line 28
    .line 29
    :cond_0
    return-void
.end method


# virtual methods
.method public final captureViewSnapshot(II)V
    .locals 2

    .line 1
    new-instance v0, Lu73;

    .line 2
    .line 3
    const/4 v1, 0x1

    .line 4
    invoke-direct {v0, p0, p2, p1, v1}, Lu73;-><init>(Lcom/facebook/react/fabric/ViewTransitionSnapshotManager;IIB)V

    .line 5
    .line 6
    .line 7
    invoke-static {v0}, Lcom/facebook/react/bridge/UiThreadUtil;->runOnUiThread(Ljava/lang/Runnable;)Z

    .line 8
    .line 9
    .line 10
    return-void
.end method

.method public final clearPendingSnapshots()V
    .locals 2

    .line 1
    new-instance v0, Lpm2;

    .line 2
    .line 3
    const/16 v1, 0x16

    .line 4
    .line 5
    invoke-direct {v0, p0, v1}, Lpm2;-><init>(Ljava/lang/Object;B)V

    .line 6
    .line 7
    .line 8
    invoke-static {v0}, Lcom/facebook/react/bridge/UiThreadUtil;->runOnUiThread(Ljava/lang/Runnable;)Z

    .line 9
    .line 10
    .line 11
    return-void
.end method

.method public didDispatchMountItems(Lcom/facebook/react/bridge/UIManager;)V
    .locals 0

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    return-void
.end method

.method public didMountItems(Lcom/facebook/react/bridge/UIManager;)V
    .locals 4

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    iget-object p1, p0, Lcom/facebook/react/fabric/ViewTransitionSnapshotManager;->pendingTargets:Ljava/util/LinkedHashMap;

    .line 5
    .line 6
    invoke-interface {p1}, Ljava/util/Map;->entrySet()Ljava/util/Set;

    .line 7
    .line 8
    .line 9
    move-result-object p1

    .line 10
    invoke-interface {p1}, Ljava/util/Set;->iterator()Ljava/util/Iterator;

    .line 11
    .line 12
    .line 13
    move-result-object p1

    .line 14
    :cond_0
    :goto_0
    invoke-interface {p1}, Ljava/util/Iterator;->hasNext()Z

    .line 15
    .line 16
    .line 17
    move-result v0

    .line 18
    if-eqz v0, :cond_1

    .line 19
    .line 20
    invoke-interface {p1}, Ljava/util/Iterator;->next()Ljava/lang/Object;

    .line 21
    .line 22
    .line 23
    move-result-object v0

    .line 24
    check-cast v0, Ljava/util/Map$Entry;

    .line 25
    .line 26
    invoke-interface {v0}, Ljava/util/Map$Entry;->getKey()Ljava/lang/Object;

    .line 27
    .line 28
    .line 29
    move-result-object v1

    .line 30
    check-cast v1, Ljava/lang/Number;

    .line 31
    .line 32
    invoke-virtual {v1}, Ljava/lang/Number;->intValue()I

    .line 33
    .line 34
    .line 35
    move-result v1

    .line 36
    invoke-interface {v0}, Ljava/util/Map$Entry;->getValue()Ljava/lang/Object;

    .line 37
    .line 38
    .line 39
    move-result-object v0

    .line 40
    check-cast v0, Ljava/lang/Number;

    .line 41
    .line 42
    invoke-virtual {v0}, Ljava/lang/Number;->intValue()I

    .line 43
    .line 44
    .line 45
    move-result v0

    .line 46
    iget-object v2, p0, Lcom/facebook/react/fabric/ViewTransitionSnapshotManager;->mountingManager:Lcom/facebook/react/fabric/mounting/MountingManager;

    .line 47
    .line 48
    invoke-virtual {v2, v0}, Lcom/facebook/react/fabric/mounting/MountingManager;->getSurfaceManagerForView(I)Lcom/facebook/react/fabric/mounting/SurfaceMountingManager;

    .line 49
    .line 50
    .line 51
    move-result-object v2

    .line 52
    if-eqz v2, :cond_0

    .line 53
    .line 54
    iget-object v3, p0, Lcom/facebook/react/fabric/ViewTransitionSnapshotManager;->viewSnapshots:Ljava/util/LinkedHashMap;

    .line 55
    .line 56
    invoke-static {v1}, Ljava/lang/Integer;->valueOf(I)Ljava/lang/Integer;

    .line 57
    .line 58
    .line 59
    move-result-object v1

    .line 60
    invoke-virtual {v3, v1}, Ljava/util/LinkedHashMap;->get(Ljava/lang/Object;)Ljava/lang/Object;

    .line 61
    .line 62
    .line 63
    move-result-object v1

    .line 64
    check-cast v1, Landroid/graphics/Bitmap;

    .line 65
    .line 66
    if-eqz v1, :cond_0

    .line 67
    .line 68
    invoke-virtual {v2, v0, v1}, Lcom/facebook/react/fabric/mounting/SurfaceMountingManager;->applyViewSnapshot(ILandroid/graphics/Bitmap;)V

    .line 69
    .line 70
    .line 71
    goto :goto_0

    .line 72
    :cond_1
    return-void
.end method

.method public didScheduleMountItems(Lcom/facebook/react/bridge/UIManager;)V
    .locals 0

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    return-void
.end method

.method public final setViewSnapshot(II)V
    .locals 2

    .line 1
    new-instance v0, Lu73;

    .line 2
    .line 3
    const/4 v1, 0x0

    .line 4
    invoke-direct {v0, p0, p1, p2, v1}, Lu73;-><init>(Lcom/facebook/react/fabric/ViewTransitionSnapshotManager;IIB)V

    .line 5
    .line 6
    .line 7
    invoke-static {v0}, Lcom/facebook/react/bridge/UiThreadUtil;->runOnUiThread(Ljava/lang/Runnable;)Z

    .line 8
    .line 9
    .line 10
    return-void
.end method

.method public willDispatchViewUpdates(Lcom/facebook/react/bridge/UIManager;)V
    .locals 0

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    return-void
.end method

.method public willMountItems(Lcom/facebook/react/bridge/UIManager;)V
    .locals 0

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    return-void
.end method
