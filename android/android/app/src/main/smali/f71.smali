.class public final Lf71;
.super Lcom/margelo/nitro/camera/HybridFrameRendererViewSpec;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"

# interfaces
.implements Landroid/view/SurfaceHolder$Callback;


# instance fields
.field public final W:Landroid/view/SurfaceView;

.field public X:Lcom/margelo/nitro/camera/HybridFrameRendererSpec;


# direct methods
.method public constructor <init>(Lcom/facebook/react/uimanager/ThemedReactContext;)V
    .locals 1

    .line 1
    invoke-direct {p0}, Lcom/margelo/nitro/camera/HybridFrameRendererViewSpec;-><init>()V

    .line 2
    .line 3
    .line 4
    new-instance v0, Landroid/view/SurfaceView;

    .line 5
    .line 6
    invoke-direct {v0, p1}, Landroid/view/SurfaceView;-><init>(Landroid/content/Context;)V

    .line 7
    .line 8
    .line 9
    iput-object v0, p0, Lf71;->W:Landroid/view/SurfaceView;

    .line 10
    .line 11
    invoke-virtual {v0}, Landroid/view/SurfaceView;->getHolder()Landroid/view/SurfaceHolder;

    .line 12
    .line 13
    .line 14
    move-result-object p1

    .line 15
    invoke-interface {p1, p0}, Landroid/view/SurfaceHolder;->addCallback(Landroid/view/SurfaceHolder$Callback;)V

    .line 16
    .line 17
    .line 18
    return-void
.end method


# virtual methods
.method public final getRenderer()Lcom/margelo/nitro/camera/HybridFrameRendererSpec;
    .locals 0

    .line 1
    iget-object p0, p0, Lf71;->X:Lcom/margelo/nitro/camera/HybridFrameRendererSpec;

    .line 2
    .line 3
    return-object p0
.end method

.method public final getView()Landroid/view/View;
    .locals 0

    .line 1
    iget-object p0, p0, Lf71;->W:Landroid/view/SurfaceView;

    .line 2
    .line 3
    return-object p0
.end method

.method public final setRenderer(Lcom/margelo/nitro/camera/HybridFrameRendererSpec;)V
    .locals 4

    .line 1
    iget-object v0, p0, Lf71;->X:Lcom/margelo/nitro/camera/HybridFrameRendererSpec;

    .line 2
    .line 3
    instance-of v1, v0, Ld71;

    .line 4
    .line 5
    const/4 v2, 0x0

    .line 6
    if-eqz v1, :cond_0

    .line 7
    .line 8
    check-cast v0, Ld71;

    .line 9
    .line 10
    goto :goto_0

    .line 11
    :cond_0
    move-object v0, v2

    .line 12
    :goto_0
    if-eqz v0, :cond_2

    .line 13
    .line 14
    iget-object v1, v0, Ld71;->W:Landroid/media/ImageWriter;

    .line 15
    .line 16
    if-eqz v1, :cond_1

    .line 17
    .line 18
    invoke-virtual {v1}, Landroid/media/ImageWriter;->close()V

    .line 19
    .line 20
    .line 21
    :cond_1
    iput-object v2, v0, Ld71;->W:Landroid/media/ImageWriter;

    .line 22
    .line 23
    :cond_2
    iget-object v0, p0, Lf71;->W:Landroid/view/SurfaceView;

    .line 24
    .line 25
    invoke-virtual {v0}, Landroid/view/SurfaceView;->getHolder()Landroid/view/SurfaceHolder;

    .line 26
    .line 27
    .line 28
    move-result-object v1

    .line 29
    invoke-interface {v1}, Landroid/view/SurfaceHolder;->getSurface()Landroid/view/Surface;

    .line 30
    .line 31
    .line 32
    move-result-object v1

    .line 33
    if-eqz v1, :cond_5

    .line 34
    .line 35
    instance-of v1, p1, Ld71;

    .line 36
    .line 37
    if-eqz v1, :cond_3

    .line 38
    .line 39
    move-object v1, p1

    .line 40
    check-cast v1, Ld71;

    .line 41
    .line 42
    goto :goto_1

    .line 43
    :cond_3
    move-object v1, v2

    .line 44
    :goto_1
    if-eqz v1, :cond_5

    .line 45
    .line 46
    invoke-virtual {v0}, Landroid/view/SurfaceView;->getHolder()Landroid/view/SurfaceHolder;

    .line 47
    .line 48
    .line 49
    move-result-object v0

    .line 50
    invoke-interface {v0}, Landroid/view/SurfaceHolder;->getSurface()Landroid/view/Surface;

    .line 51
    .line 52
    .line 53
    move-result-object v0

    .line 54
    invoke-virtual {v0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 55
    .line 56
    .line 57
    iget-object v3, v1, Ld71;->W:Landroid/media/ImageWriter;

    .line 58
    .line 59
    if-eqz v3, :cond_4

    .line 60
    .line 61
    invoke-virtual {v3}, Landroid/media/ImageWriter;->close()V

    .line 62
    .line 63
    .line 64
    :cond_4
    iput-object v2, v1, Ld71;->W:Landroid/media/ImageWriter;

    .line 65
    .line 66
    const/4 v2, 0x3

    .line 67
    invoke-static {v0, v2}, Landroid/media/ImageWriter;->newInstance(Landroid/view/Surface;I)Landroid/media/ImageWriter;

    .line 68
    .line 69
    .line 70
    move-result-object v0

    .line 71
    iput-object v0, v1, Ld71;->W:Landroid/media/ImageWriter;

    .line 72
    .line 73
    :cond_5
    iput-object p1, p0, Lf71;->X:Lcom/margelo/nitro/camera/HybridFrameRendererSpec;

    .line 74
    .line 75
    return-void
.end method

.method public final surfaceChanged(Landroid/view/SurfaceHolder;III)V
    .locals 0

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    iget-object p0, p0, Lf71;->X:Lcom/margelo/nitro/camera/HybridFrameRendererSpec;

    .line 5
    .line 6
    instance-of p2, p0, Ld71;

    .line 7
    .line 8
    const/4 p3, 0x0

    .line 9
    if-eqz p2, :cond_0

    .line 10
    .line 11
    check-cast p0, Ld71;

    .line 12
    .line 13
    goto :goto_0

    .line 14
    :cond_0
    move-object p0, p3

    .line 15
    :goto_0
    if-nez p0, :cond_1

    .line 16
    .line 17
    return-void

    .line 18
    :cond_1
    invoke-interface {p1}, Landroid/view/SurfaceHolder;->getSurface()Landroid/view/Surface;

    .line 19
    .line 20
    .line 21
    move-result-object p1

    .line 22
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 23
    .line 24
    .line 25
    iget-object p2, p0, Ld71;->W:Landroid/media/ImageWriter;

    .line 26
    .line 27
    if-eqz p2, :cond_2

    .line 28
    .line 29
    invoke-virtual {p2}, Landroid/media/ImageWriter;->close()V

    .line 30
    .line 31
    .line 32
    :cond_2
    iput-object p3, p0, Ld71;->W:Landroid/media/ImageWriter;

    .line 33
    .line 34
    const/4 p2, 0x3

    .line 35
    invoke-static {p1, p2}, Landroid/media/ImageWriter;->newInstance(Landroid/view/Surface;I)Landroid/media/ImageWriter;

    .line 36
    .line 37
    .line 38
    move-result-object p1

    .line 39
    iput-object p1, p0, Ld71;->W:Landroid/media/ImageWriter;

    .line 40
    .line 41
    return-void
.end method

.method public final surfaceCreated(Landroid/view/SurfaceHolder;)V
    .locals 2

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    iget-object p0, p0, Lf71;->X:Lcom/margelo/nitro/camera/HybridFrameRendererSpec;

    .line 5
    .line 6
    instance-of v0, p0, Ld71;

    .line 7
    .line 8
    const/4 v1, 0x0

    .line 9
    if-eqz v0, :cond_0

    .line 10
    .line 11
    check-cast p0, Ld71;

    .line 12
    .line 13
    goto :goto_0

    .line 14
    :cond_0
    move-object p0, v1

    .line 15
    :goto_0
    if-nez p0, :cond_1

    .line 16
    .line 17
    return-void

    .line 18
    :cond_1
    invoke-interface {p1}, Landroid/view/SurfaceHolder;->getSurface()Landroid/view/Surface;

    .line 19
    .line 20
    .line 21
    move-result-object p1

    .line 22
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 23
    .line 24
    .line 25
    iget-object v0, p0, Ld71;->W:Landroid/media/ImageWriter;

    .line 26
    .line 27
    if-eqz v0, :cond_2

    .line 28
    .line 29
    invoke-virtual {v0}, Landroid/media/ImageWriter;->close()V

    .line 30
    .line 31
    .line 32
    :cond_2
    iput-object v1, p0, Ld71;->W:Landroid/media/ImageWriter;

    .line 33
    .line 34
    const/4 v0, 0x3

    .line 35
    invoke-static {p1, v0}, Landroid/media/ImageWriter;->newInstance(Landroid/view/Surface;I)Landroid/media/ImageWriter;

    .line 36
    .line 37
    .line 38
    move-result-object p1

    .line 39
    iput-object p1, p0, Ld71;->W:Landroid/media/ImageWriter;

    .line 40
    .line 41
    return-void
.end method

.method public final surfaceDestroyed(Landroid/view/SurfaceHolder;)V
    .locals 1

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    iget-object p0, p0, Lf71;->X:Lcom/margelo/nitro/camera/HybridFrameRendererSpec;

    .line 5
    .line 6
    instance-of p1, p0, Ld71;

    .line 7
    .line 8
    const/4 v0, 0x0

    .line 9
    if-eqz p1, :cond_0

    .line 10
    .line 11
    check-cast p0, Ld71;

    .line 12
    .line 13
    goto :goto_0

    .line 14
    :cond_0
    move-object p0, v0

    .line 15
    :goto_0
    if-nez p0, :cond_1

    .line 16
    .line 17
    return-void

    .line 18
    :cond_1
    iget-object p1, p0, Ld71;->W:Landroid/media/ImageWriter;

    .line 19
    .line 20
    if-eqz p1, :cond_2

    .line 21
    .line 22
    invoke-virtual {p1}, Landroid/media/ImageWriter;->close()V

    .line 23
    .line 24
    .line 25
    :cond_2
    iput-object v0, p0, Ld71;->W:Landroid/media/ImageWriter;

    .line 26
    .line 27
    return-void
.end method
