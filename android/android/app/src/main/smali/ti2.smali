.class public final synthetic Lti2;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"

# interfaces
.implements Ljava/lang/Runnable;


# instance fields
.field public final synthetic W:B

.field public final synthetic X:Lcom/dsh/mobile/ScrollAnchorModule;

.field public final synthetic Y:D


# direct methods
.method public synthetic constructor <init>(Lcom/dsh/mobile/ScrollAnchorModule;DB)V
    .locals 0

    .line 1
    iput-byte p4, p0, Lti2;->W:B

    .line 2
    .line 3
    iput-object p1, p0, Lti2;->X:Lcom/dsh/mobile/ScrollAnchorModule;

    .line 4
    .line 5
    iput-wide p2, p0, Lti2;->Y:D

    .line 6
    .line 7
    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    .line 8
    .line 9
    .line 10
    return-void
.end method


# virtual methods
.method public final run()V
    .locals 3

    .line 1
    iget-byte v0, p0, Lti2;->W:B

    .line 2
    .line 3
    iget-wide v1, p0, Lti2;->Y:D

    .line 4
    .line 5
    iget-object p0, p0, Lti2;->X:Lcom/dsh/mobile/ScrollAnchorModule;

    .line 6
    .line 7
    packed-switch v0, :pswitch_data_0

    .line 8
    .line 9
    .line 10
    invoke-static {p0, v1, v2}, Lcom/dsh/mobile/ScrollAnchorModule;->i(Lcom/dsh/mobile/ScrollAnchorModule;D)V

    .line 11
    .line 12
    .line 13
    return-void

    .line 14
    :pswitch_0
    invoke-static {p0, v1, v2}, Lcom/dsh/mobile/ScrollAnchorModule;->b(Lcom/dsh/mobile/ScrollAnchorModule;D)V

    .line 15
    .line 16
    .line 17
    return-void

    .line 18
    :pswitch_1
    invoke-static {p0, v1, v2}, Lcom/dsh/mobile/ScrollAnchorModule;->d(Lcom/dsh/mobile/ScrollAnchorModule;D)V

    .line 19
    .line 20
    .line 21
    return-void

    .line 22
    nop

    .line 23
    :pswitch_data_0
    .packed-switch 0x0
        :pswitch_1
        :pswitch_0
    .end packed-switch
.end method
