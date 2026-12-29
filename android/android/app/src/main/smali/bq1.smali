.class public final synthetic Lbq1;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"

# interfaces
.implements Lkotlin/jvm/functions/Function1;


# instance fields
.field public final synthetic W:B

.field public final synthetic X:Lcom/dsh/mobile/MediaPlayerActivity;


# direct methods
.method public synthetic constructor <init>(Lcom/dsh/mobile/MediaPlayerActivity;B)V
    .locals 0

    .line 1
    iput-byte p2, p0, Lbq1;->W:B

    .line 2
    .line 3
    iput-object p1, p0, Lbq1;->X:Lcom/dsh/mobile/MediaPlayerActivity;

    .line 4
    .line 5
    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    .line 6
    .line 7
    .line 8
    return-void
.end method


# virtual methods
.method public final invoke(Ljava/lang/Object;)Ljava/lang/Object;
    .locals 1

    .line 1
    iget-byte v0, p0, Lbq1;->W:B

    .line 2
    .line 3
    iget-object p0, p0, Lbq1;->X:Lcom/dsh/mobile/MediaPlayerActivity;

    .line 4
    .line 5
    check-cast p1, Ljava/lang/Float;

    .line 6
    .line 7
    invoke-virtual {p1}, Ljava/lang/Float;->floatValue()F

    .line 8
    .line 9
    .line 10
    move-result p1

    .line 11
    packed-switch v0, :pswitch_data_0

    .line 12
    .line 13
    .line 14
    invoke-static {p0, p1}, Lcom/dsh/mobile/MediaPlayerActivity;->u(Lcom/dsh/mobile/MediaPlayerActivity;F)Ln13;

    .line 15
    .line 16
    .line 17
    move-result-object p0

    .line 18
    return-object p0

    .line 19
    :pswitch_0
    invoke-static {p0, p1}, Lcom/dsh/mobile/MediaPlayerActivity;->j(Lcom/dsh/mobile/MediaPlayerActivity;F)Ln13;

    .line 20
    .line 21
    .line 22
    move-result-object p0

    .line 23
    return-object p0

    .line 24
    nop

    .line 25
    :pswitch_data_0
    .packed-switch 0x0
        :pswitch_0
    .end packed-switch
.end method
