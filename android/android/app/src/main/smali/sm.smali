.class public final synthetic Lsm;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"

# interfaces
.implements Ljava/lang/Runnable;


# instance fields
.field public final synthetic W:B

.field public final synthetic X:Lcom/dsh/mobile/CadenceModule;

.field public final synthetic Y:I

.field public final synthetic Z:Ljava/lang/String;


# direct methods
.method public synthetic constructor <init>(Lcom/dsh/mobile/CadenceModule;ILjava/lang/String;)V
    .locals 1

    .line 1
    const/4 v0, 0x1

    .line 2
    iput-byte v0, p0, Lsm;->W:B

    .line 3
    .line 4
    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    .line 5
    .line 6
    .line 7
    iput-object p1, p0, Lsm;->X:Lcom/dsh/mobile/CadenceModule;

    .line 8
    .line 9
    iput p2, p0, Lsm;->Y:I

    .line 10
    .line 11
    iput-object p3, p0, Lsm;->Z:Ljava/lang/String;

    .line 12
    .line 13
    return-void
.end method

.method public synthetic constructor <init>(Lcom/dsh/mobile/CadenceModule;Ljava/lang/String;I)V
    .locals 1

    .line 14
    const/4 v0, 0x0

    iput-byte v0, p0, Lsm;->W:B

    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    iput-object p1, p0, Lsm;->X:Lcom/dsh/mobile/CadenceModule;

    iput-object p2, p0, Lsm;->Z:Ljava/lang/String;

    iput p3, p0, Lsm;->Y:I

    return-void
.end method


# virtual methods
.method public final run()V
    .locals 3

    .line 1
    iget-byte v0, p0, Lsm;->W:B

    .line 2
    .line 3
    iget-object v1, p0, Lsm;->Z:Ljava/lang/String;

    .line 4
    .line 5
    iget v2, p0, Lsm;->Y:I

    .line 6
    .line 7
    iget-object p0, p0, Lsm;->X:Lcom/dsh/mobile/CadenceModule;

    .line 8
    .line 9
    packed-switch v0, :pswitch_data_0

    .line 10
    .line 11
    .line 12
    invoke-static {p0, v2, v1}, Lcom/dsh/mobile/CadenceModule;->a(Lcom/dsh/mobile/CadenceModule;ILjava/lang/String;)V

    .line 13
    .line 14
    .line 15
    return-void

    .line 16
    :pswitch_0
    invoke-static {p0, v2, v1}, Lcom/dsh/mobile/CadenceModule;->c(Lcom/dsh/mobile/CadenceModule;ILjava/lang/String;)V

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
