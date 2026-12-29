.class public final Lcom/dsh/mobile/MediaPlayerActivity$ensureMediaSession$1;
.super Landroid/media/session/MediaSession$Callback;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"


# annotations
.annotation system Ldalvik/annotation/EnclosingMethod;
    value = Lcom/dsh/mobile/MediaPlayerActivity;->ensureMediaSession()V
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
    iput-object p1, p0, Lcom/dsh/mobile/MediaPlayerActivity$ensureMediaSession$1;->this$0:Lcom/dsh/mobile/MediaPlayerActivity;

    .line 2
    .line 3
    invoke-direct {p0}, Landroid/media/session/MediaSession$Callback;-><init>()V

    .line 4
    .line 5
    .line 6
    return-void
.end method

.method public static synthetic a(Lcom/dsh/mobile/MediaPlayerActivity;)V
    .locals 0

    .line 1
    invoke-static {p0}, Lcom/dsh/mobile/MediaPlayerActivity$ensureMediaSession$1;->onPause$lambda$1(Lcom/dsh/mobile/MediaPlayerActivity;)V

    .line 2
    .line 3
    .line 4
    return-void
.end method

.method public static synthetic b(Lcom/dsh/mobile/MediaPlayerActivity;)V
    .locals 0

    .line 1
    invoke-static {p0}, Lcom/dsh/mobile/MediaPlayerActivity$ensureMediaSession$1;->onPlay$lambda$0(Lcom/dsh/mobile/MediaPlayerActivity;)V

    .line 2
    .line 3
    .line 4
    return-void
.end method

.method public static synthetic c(Lcom/dsh/mobile/MediaPlayerActivity;)V
    .locals 0

    .line 1
    invoke-static {p0}, Lcom/dsh/mobile/MediaPlayerActivity$ensureMediaSession$1;->onStop$lambda$3(Lcom/dsh/mobile/MediaPlayerActivity;)V

    .line 2
    .line 3
    .line 4
    return-void
.end method

.method public static synthetic d(Lcom/dsh/mobile/MediaPlayerActivity;J)V
    .locals 0

    .line 1
    invoke-static {p0, p1, p2}, Lcom/dsh/mobile/MediaPlayerActivity$ensureMediaSession$1;->onSeekTo$lambda$2(Lcom/dsh/mobile/MediaPlayerActivity;J)V

    .line 2
    .line 3
    .line 4
    return-void
.end method

.method private static final onPause$lambda$1(Lcom/dsh/mobile/MediaPlayerActivity;)V
    .locals 0

    .line 1
    invoke-static {p0}, Lcom/dsh/mobile/MediaPlayerActivity;->access$pausePlayback(Lcom/dsh/mobile/MediaPlayerActivity;)V

    .line 2
    .line 3
    .line 4
    return-void
.end method

.method private static final onPlay$lambda$0(Lcom/dsh/mobile/MediaPlayerActivity;)V
    .locals 0

    .line 1
    invoke-static {p0}, Lcom/dsh/mobile/MediaPlayerActivity;->access$startPlayback(Lcom/dsh/mobile/MediaPlayerActivity;)V

    .line 2
    .line 3
    .line 4
    return-void
.end method

.method private static final onSeekTo$lambda$2(Lcom/dsh/mobile/MediaPlayerActivity;J)V
    .locals 0

    .line 1
    long-to-int p1, p1

    .line 2
    invoke-static {p0, p1}, Lcom/dsh/mobile/MediaPlayerActivity;->access$seekToMs(Lcom/dsh/mobile/MediaPlayerActivity;I)V

    .line 3
    .line 4
    .line 5
    return-void
.end method

.method private static final onStop$lambda$3(Lcom/dsh/mobile/MediaPlayerActivity;)V
    .locals 0

    .line 1
    invoke-static {p0}, Lcom/dsh/mobile/MediaPlayerActivity;->access$pausePlayback(Lcom/dsh/mobile/MediaPlayerActivity;)V

    .line 2
    .line 3
    .line 4
    invoke-virtual {p0}, Landroid/app/Activity;->finish()V

    .line 5
    .line 6
    .line 7
    return-void
.end method


# virtual methods
.method public onPause()V
    .locals 2

    .line 1
    iget-object p0, p0, Lcom/dsh/mobile/MediaPlayerActivity$ensureMediaSession$1;->this$0:Lcom/dsh/mobile/MediaPlayerActivity;

    .line 2
    .line 3
    new-instance v0, Lxp1;

    .line 4
    .line 5
    const/4 v1, 0x3

    .line 6
    invoke-direct {v0, p0, v1}, Lxp1;-><init>(Lcom/dsh/mobile/MediaPlayerActivity;B)V

    .line 7
    .line 8
    .line 9
    invoke-virtual {p0, v0}, Landroid/app/Activity;->runOnUiThread(Ljava/lang/Runnable;)V

    .line 10
    .line 11
    .line 12
    return-void
.end method

.method public onPlay()V
    .locals 2

    .line 1
    iget-object p0, p0, Lcom/dsh/mobile/MediaPlayerActivity$ensureMediaSession$1;->this$0:Lcom/dsh/mobile/MediaPlayerActivity;

    .line 2
    .line 3
    new-instance v0, Lxp1;

    .line 4
    .line 5
    const/4 v1, 0x5

    .line 6
    invoke-direct {v0, p0, v1}, Lxp1;-><init>(Lcom/dsh/mobile/MediaPlayerActivity;B)V

    .line 7
    .line 8
    .line 9
    invoke-virtual {p0, v0}, Landroid/app/Activity;->runOnUiThread(Ljava/lang/Runnable;)V

    .line 10
    .line 11
    .line 12
    return-void
.end method

.method public onSeekTo(J)V
    .locals 2

    .line 1
    iget-object p0, p0, Lcom/dsh/mobile/MediaPlayerActivity$ensureMediaSession$1;->this$0:Lcom/dsh/mobile/MediaPlayerActivity;

    .line 2
    .line 3
    new-instance v0, Ldq1;

    .line 4
    .line 5
    const/4 v1, 0x0

    .line 6
    invoke-direct {v0, p0, p1, p2, v1}, Ldq1;-><init>(Landroid/view/KeyEvent$Callback;JB)V

    .line 7
    .line 8
    .line 9
    invoke-virtual {p0, v0}, Landroid/app/Activity;->runOnUiThread(Ljava/lang/Runnable;)V

    .line 10
    .line 11
    .line 12
    return-void
.end method

.method public onStop()V
    .locals 2

    .line 1
    iget-object p0, p0, Lcom/dsh/mobile/MediaPlayerActivity$ensureMediaSession$1;->this$0:Lcom/dsh/mobile/MediaPlayerActivity;

    .line 2
    .line 3
    new-instance v0, Lxp1;

    .line 4
    .line 5
    const/4 v1, 0x4

    .line 6
    invoke-direct {v0, p0, v1}, Lxp1;-><init>(Lcom/dsh/mobile/MediaPlayerActivity;B)V

    .line 7
    .line 8
    .line 9
    invoke-virtual {p0, v0}, Landroid/app/Activity;->runOnUiThread(Ljava/lang/Runnable;)V

    .line 10
    .line 11
    .line 12
    return-void
.end method
