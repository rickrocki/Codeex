.class public final Lcom/dsh/mobile/MediaPlayerActivity$ticker$1;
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
    iput-object p1, p0, Lcom/dsh/mobile/MediaPlayerActivity$ticker$1;->this$0:Lcom/dsh/mobile/MediaPlayerActivity;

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
    .locals 3

    .line 1
    iget-object v0, p0, Lcom/dsh/mobile/MediaPlayerActivity$ticker$1;->this$0:Lcom/dsh/mobile/MediaPlayerActivity;

    .line 2
    .line 3
    invoke-static {v0}, Lcom/dsh/mobile/MediaPlayerActivity;->access$getPlaying$p(Lcom/dsh/mobile/MediaPlayerActivity;)Z

    .line 4
    .line 5
    .line 6
    move-result v0

    .line 7
    if-eqz v0, :cond_0

    .line 8
    .line 9
    iget-object v0, p0, Lcom/dsh/mobile/MediaPlayerActivity$ticker$1;->this$0:Lcom/dsh/mobile/MediaPlayerActivity;

    .line 10
    .line 11
    invoke-static {v0}, Lcom/dsh/mobile/MediaPlayerActivity;->access$getControlsVisible$p(Lcom/dsh/mobile/MediaPlayerActivity;)Z

    .line 12
    .line 13
    .line 14
    move-result v0

    .line 15
    if-eqz v0, :cond_0

    .line 16
    .line 17
    iget-object v0, p0, Lcom/dsh/mobile/MediaPlayerActivity$ticker$1;->this$0:Lcom/dsh/mobile/MediaPlayerActivity;

    .line 18
    .line 19
    invoke-static {v0}, Lcom/dsh/mobile/MediaPlayerActivity;->access$getScrubbing$p(Lcom/dsh/mobile/MediaPlayerActivity;)Z

    .line 20
    .line 21
    .line 22
    move-result v0

    .line 23
    if-nez v0, :cond_0

    .line 24
    .line 25
    iget-object v0, p0, Lcom/dsh/mobile/MediaPlayerActivity$ticker$1;->this$0:Lcom/dsh/mobile/MediaPlayerActivity;

    .line 26
    .line 27
    invoke-static {v0}, Lcom/dsh/mobile/MediaPlayerActivity;->access$updateProgress(Lcom/dsh/mobile/MediaPlayerActivity;)V

    .line 28
    .line 29
    .line 30
    iget-object v0, p0, Lcom/dsh/mobile/MediaPlayerActivity$ticker$1;->this$0:Lcom/dsh/mobile/MediaPlayerActivity;

    .line 31
    .line 32
    invoke-static {v0}, Lcom/dsh/mobile/MediaPlayerActivity;->access$getHandler$p(Lcom/dsh/mobile/MediaPlayerActivity;)Landroid/os/Handler;

    .line 33
    .line 34
    .line 35
    move-result-object v0

    .line 36
    const-wide/16 v1, 0xfa

    .line 37
    .line 38
    invoke-virtual {v0, p0, v1, v2}, Landroid/os/Handler;->postDelayed(Ljava/lang/Runnable;J)Z

    .line 39
    .line 40
    .line 41
    :cond_0
    return-void
.end method
