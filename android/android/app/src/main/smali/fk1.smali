.class public final synthetic Lfk1;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"

# interfaces
.implements Ljava/lang/Runnable;


# instance fields
.field public final synthetic W:B

.field public final synthetic X:I

.field public final synthetic Y:Lcom/dsh/mobile/LanDiscoveryModule;

.field public final synthetic Z:Landroid/net/nsd/NsdServiceInfo;


# direct methods
.method public synthetic constructor <init>(ILcom/dsh/mobile/LanDiscoveryModule;Landroid/net/nsd/NsdServiceInfo;B)V
    .locals 0

    .line 1
    iput-byte p4, p0, Lfk1;->W:B

    .line 2
    .line 3
    iput p1, p0, Lfk1;->X:I

    .line 4
    .line 5
    iput-object p2, p0, Lfk1;->Y:Lcom/dsh/mobile/LanDiscoveryModule;

    .line 6
    .line 7
    iput-object p3, p0, Lfk1;->Z:Landroid/net/nsd/NsdServiceInfo;

    .line 8
    .line 9
    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    .line 10
    .line 11
    .line 12
    return-void
.end method


# virtual methods
.method public final run()V
    .locals 3

    .line 1
    iget-byte v0, p0, Lfk1;->W:B

    .line 2
    .line 3
    iget-object v1, p0, Lfk1;->Z:Landroid/net/nsd/NsdServiceInfo;

    .line 4
    .line 5
    iget-object v2, p0, Lfk1;->Y:Lcom/dsh/mobile/LanDiscoveryModule;

    .line 6
    .line 7
    iget p0, p0, Lfk1;->X:I

    .line 8
    .line 9
    packed-switch v0, :pswitch_data_0

    .line 10
    .line 11
    .line 12
    invoke-static {p0, v2, v1}, Lcom/dsh/mobile/LanDiscoveryModule$resolveNext$resolver$1;->b(ILcom/dsh/mobile/LanDiscoveryModule;Landroid/net/nsd/NsdServiceInfo;)V

    .line 13
    .line 14
    .line 15
    return-void

    .line 16
    :pswitch_0
    invoke-static {p0, v2, v1}, Lcom/dsh/mobile/LanDiscoveryModule$discover$1$browser$1;->b(ILcom/dsh/mobile/LanDiscoveryModule;Landroid/net/nsd/NsdServiceInfo;)V

    .line 17
    .line 18
    .line 19
    return-void

    .line 20
    nop

    .line 21
    :pswitch_data_0
    .packed-switch 0x0
        :pswitch_0
    .end packed-switch
.end method
