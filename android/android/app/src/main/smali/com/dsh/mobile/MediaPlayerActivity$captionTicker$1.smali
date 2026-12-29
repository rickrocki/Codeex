.class public final Lcom/dsh/mobile/MediaPlayerActivity$captionTicker$1;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"

# interfaces
.implements Ljava/lang/Runnable;


# annotations
.annotation system Ldalvik/annotation/EnclosingMethod;
    value = Lcom/dsh/mobile/MediaPlayerActivity;-><init>()V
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
    iput-object p1, p0, Lcom/dsh/mobile/MediaPlayerActivity$captionTicker$1;->this$0:Lcom/dsh/mobile/MediaPlayerActivity;

    .line 2
    .line 3
    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    .line 4
    .line 5
    .line 6
    return-void
.end method


# virtual methods
.method public run()V
    .locals 5

    .line 1
    iget-object v0, p0, Lcom/dsh/mobile/MediaPlayerActivity$captionTicker$1;->this$0:Lcom/dsh/mobile/MediaPlayerActivity;

    .line 2
    .line 3
    invoke-static {v0}, Lcom/dsh/mobile/MediaPlayerActivity;->access$getPlaying$p(Lcom/dsh/mobile/MediaPlayerActivity;)Z

    .line 4
    .line 5
    .line 6
    move-result v0

    .line 7
    if-nez v0, :cond_0

    .line 8
    .line 9
    return-void

    .line 10
    :cond_0
    iget-object v0, p0, Lcom/dsh/mobile/MediaPlayerActivity$captionTicker$1;->this$0:Lcom/dsh/mobile/MediaPlayerActivity;

    .line 11
    .line 12
    const/4 v1, 0x1

    .line 13
    const/4 v2, 0x0

    .line 14
    const-wide/16 v3, 0x0

    .line 15
    .line 16
    invoke-static {v0, v3, v4, v1, v2}, Lcom/dsh/mobile/MediaPlayerActivity;->updateCaption$default(Lcom/dsh/mobile/MediaPlayerActivity;JILjava/lang/Object;)V

    .line 17
    .line 18
    .line 19
    iget-object v0, p0, Lcom/dsh/mobile/MediaPlayerActivity$captionTicker$1;->this$0:Lcom/dsh/mobile/MediaPlayerActivity;

    .line 20
    .line 21
    invoke-static {v0}, Lcom/dsh/mobile/MediaPlayerActivity;->access$getHandler$p(Lcom/dsh/mobile/MediaPlayerActivity;)Landroid/os/Handler;

    .line 22
    .line 23
    .line 24
    move-result-object v0

    .line 25
    const-wide/16 v1, 0xfa

    .line 26
    .line 27
    invoke-virtual {v0, p0, v1, v2}, Landroid/os/Handler;->postDelayed(Ljava/lang/Runnable;J)Z

    .line 28
    .line 29
    .line 30
    return-void
.end method
