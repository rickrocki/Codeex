.class public final Lcom/dsh/mobile/MediaPlayerActivity$buildViews$2$1;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"

# interfaces
.implements Landroid/view/SurfaceHolder$Callback;


# annotations
.annotation system Ldalvik/annotation/EnclosingMethod;
    value = Lcom/dsh/mobile/MediaPlayerActivity;->buildViews()V
.end annotation

.annotation system Ldalvik/annotation/InnerClass;
    accessFlags = 0x19
    name = null
.end annotation


# instance fields
.field final synthetic this$0:Lcom/dsh/mobile/MediaPlayerActivity;


# direct methods
.method public constructor <init>(Lcom/dsh/mobile/MediaPlayerActivity;)V
    .locals 0

    .line 1
    iput-object p1, p0, Lcom/dsh/mobile/MediaPlayerActivity$buildViews$2$1;->this$0:Lcom/dsh/mobile/MediaPlayerActivity;

    .line 2
    .line 3
    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    .line 4
    .line 5
    .line 6
    return-void
.end method


# virtual methods
.method public surfaceChanged(Landroid/view/SurfaceHolder;III)V
    .locals 0

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    iget-object p0, p0, Lcom/dsh/mobile/MediaPlayerActivity$buildViews$2$1;->this$0:Lcom/dsh/mobile/MediaPlayerActivity;

    .line 5
    .line 6
    invoke-static {p0}, Lcom/dsh/mobile/MediaPlayerActivity;->access$layoutVideo(Lcom/dsh/mobile/MediaPlayerActivity;)V

    .line 7
    .line 8
    .line 9
    return-void
.end method

.method public surfaceCreated(Landroid/view/SurfaceHolder;)V
    .locals 1

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    iget-object p1, p0, Lcom/dsh/mobile/MediaPlayerActivity$buildViews$2$1;->this$0:Lcom/dsh/mobile/MediaPlayerActivity;

    .line 5
    .line 6
    const/4 v0, 0x1

    .line 7
    invoke-static {p1, v0}, Lcom/dsh/mobile/MediaPlayerActivity;->access$setSurfaceReady$p(Lcom/dsh/mobile/MediaPlayerActivity;Z)V

    .line 8
    .line 9
    .line 10
    iget-object p1, p0, Lcom/dsh/mobile/MediaPlayerActivity$buildViews$2$1;->this$0:Lcom/dsh/mobile/MediaPlayerActivity;

    .line 11
    .line 12
    invoke-static {p1}, Lcom/dsh/mobile/MediaPlayerActivity;->access$attachDisplayIfReady(Lcom/dsh/mobile/MediaPlayerActivity;)V

    .line 13
    .line 14
    .line 15
    iget-object p0, p0, Lcom/dsh/mobile/MediaPlayerActivity$buildViews$2$1;->this$0:Lcom/dsh/mobile/MediaPlayerActivity;

    .line 16
    .line 17
    invoke-static {p0}, Lcom/dsh/mobile/MediaPlayerActivity;->access$maybeOpen(Lcom/dsh/mobile/MediaPlayerActivity;)V

    .line 18
    .line 19
    .line 20
    return-void
.end method

.method public surfaceDestroyed(Landroid/view/SurfaceHolder;)V
    .locals 1

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    iget-object p1, p0, Lcom/dsh/mobile/MediaPlayerActivity$buildViews$2$1;->this$0:Lcom/dsh/mobile/MediaPlayerActivity;

    .line 5
    .line 6
    const/4 v0, 0x0

    .line 7
    invoke-static {p1, v0}, Lcom/dsh/mobile/MediaPlayerActivity;->access$setSurfaceReady$p(Lcom/dsh/mobile/MediaPlayerActivity;Z)V

    .line 8
    .line 9
    .line 10
    :try_start_0
    iget-object p0, p0, Lcom/dsh/mobile/MediaPlayerActivity$buildViews$2$1;->this$0:Lcom/dsh/mobile/MediaPlayerActivity;

    .line 11
    .line 12
    invoke-static {p0}, Lcom/dsh/mobile/MediaPlayerActivity;->access$getPlayer$p(Lcom/dsh/mobile/MediaPlayerActivity;)Landroid/media/MediaPlayer;

    .line 13
    .line 14
    .line 15
    move-result-object p0

    .line 16
    if-eqz p0, :cond_0

    .line 17
    .line 18
    const/4 p1, 0x0

    .line 19
    invoke-virtual {p0, p1}, Landroid/media/MediaPlayer;->setDisplay(Landroid/view/SurfaceHolder;)V
    :try_end_0
    .catch Ljava/lang/Exception; {:try_start_0 .. :try_end_0} :catch_0

    .line 20
    .line 21
    .line 22
    :cond_0
    return-void

    .line 23
    :catch_0
    move-exception p0

    .line 24
    const-string p1, "MediaPlayerActivity"

    .line 25
    .line 26
    const-string v0, "surface detach failed"

    .line 27
    .line 28
    invoke-static {p1, v0, p0}, Landroid/util/Log;->w(Ljava/lang/String;Ljava/lang/String;Ljava/lang/Throwable;)I

    .line 29
    .line 30
    .line 31
    return-void
.end method
