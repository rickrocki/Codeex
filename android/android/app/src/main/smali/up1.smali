.class public final synthetic Lup1;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"

# interfaces
.implements Landroid/media/MediaPlayer$OnVideoSizeChangedListener;


# instance fields
.field public final synthetic a:Lcom/dsh/mobile/MediaPlayerActivity;


# direct methods
.method public synthetic constructor <init>(Lcom/dsh/mobile/MediaPlayerActivity;)V
    .locals 0

    .line 1
    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    .line 2
    .line 3
    .line 4
    iput-object p1, p0, Lup1;->a:Lcom/dsh/mobile/MediaPlayerActivity;

    .line 5
    .line 6
    return-void
.end method


# virtual methods
.method public final onVideoSizeChanged(Landroid/media/MediaPlayer;II)V
    .locals 0

    .line 1
    iget-object p0, p0, Lup1;->a:Lcom/dsh/mobile/MediaPlayerActivity;

    .line 2
    .line 3
    invoke-static {p0, p1, p2, p3}, Lcom/dsh/mobile/MediaPlayerActivity;->h(Lcom/dsh/mobile/MediaPlayerActivity;Landroid/media/MediaPlayer;II)V

    .line 4
    .line 5
    .line 6
    return-void
.end method
