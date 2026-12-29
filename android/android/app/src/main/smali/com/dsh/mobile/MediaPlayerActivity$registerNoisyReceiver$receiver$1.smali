.class public final Lcom/dsh/mobile/MediaPlayerActivity$registerNoisyReceiver$receiver$1;
.super Landroid/content/BroadcastReceiver;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"


# annotations
.annotation system Ldalvik/annotation/EnclosingMethod;
    value = Lcom/dsh/mobile/MediaPlayerActivity;->registerNoisyReceiver()V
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
    iput-object p1, p0, Lcom/dsh/mobile/MediaPlayerActivity$registerNoisyReceiver$receiver$1;->this$0:Lcom/dsh/mobile/MediaPlayerActivity;

    .line 2
    .line 3
    invoke-direct {p0}, Landroid/content/BroadcastReceiver;-><init>()V

    .line 4
    .line 5
    .line 6
    return-void
.end method


# virtual methods
.method public onReceive(Landroid/content/Context;Landroid/content/Intent;)V
    .locals 0

    .line 1
    if-eqz p2, :cond_0

    .line 2
    .line 3
    invoke-virtual {p2}, Landroid/content/Intent;->getAction()Ljava/lang/String;

    .line 4
    .line 5
    .line 6
    move-result-object p1

    .line 7
    goto :goto_0

    .line 8
    :cond_0
    const/4 p1, 0x0

    .line 9
    :goto_0
    const-string p2, "android.media.AUDIO_BECOMING_NOISY"

    .line 10
    .line 11
    invoke-static {p1, p2}, Lag1;->b(Ljava/lang/Object;Ljava/lang/Object;)Z

    .line 12
    .line 13
    .line 14
    move-result p1

    .line 15
    if-eqz p1, :cond_1

    .line 16
    .line 17
    iget-object p0, p0, Lcom/dsh/mobile/MediaPlayerActivity$registerNoisyReceiver$receiver$1;->this$0:Lcom/dsh/mobile/MediaPlayerActivity;

    .line 18
    .line 19
    invoke-static {p0}, Lcom/dsh/mobile/MediaPlayerActivity;->access$pausePlayback(Lcom/dsh/mobile/MediaPlayerActivity;)V

    .line 20
    .line 21
    .line 22
    :cond_1
    return-void
.end method
