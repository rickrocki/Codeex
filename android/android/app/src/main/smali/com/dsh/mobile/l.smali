.class public final synthetic Lcom/dsh/mobile/l;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"

# interfaces
.implements Ljava/lang/Runnable;


# instance fields
.field public final synthetic W:B

.field public final synthetic X:Lcom/dsh/mobile/StreamModule;

.field public final synthetic Y:Ljava/lang/String;

.field public final synthetic Z:Ljava/lang/Object;


# direct methods
.method public synthetic constructor <init>(Ljava/lang/Object;Lcom/dsh/mobile/StreamModule;Ljava/lang/String;B)V
    .locals 0

    .line 1
    iput-byte p4, p0, Lcom/dsh/mobile/l;->W:B

    .line 2
    .line 3
    iput-object p1, p0, Lcom/dsh/mobile/l;->Z:Ljava/lang/Object;

    .line 4
    .line 5
    iput-object p2, p0, Lcom/dsh/mobile/l;->X:Lcom/dsh/mobile/StreamModule;

    .line 6
    .line 7
    iput-object p3, p0, Lcom/dsh/mobile/l;->Y:Ljava/lang/String;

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
    iget-byte v0, p0, Lcom/dsh/mobile/l;->W:B

    .line 2
    .line 3
    iget-object v1, p0, Lcom/dsh/mobile/l;->Y:Ljava/lang/String;

    .line 4
    .line 5
    iget-object v2, p0, Lcom/dsh/mobile/l;->X:Lcom/dsh/mobile/StreamModule;

    .line 6
    .line 7
    iget-object p0, p0, Lcom/dsh/mobile/l;->Z:Ljava/lang/Object;

    .line 8
    .line 9
    packed-switch v0, :pswitch_data_0

    .line 10
    .line 11
    .line 12
    check-cast p0, Lcom/dsh/mobile/StreamModule$StreamBuffer;

    .line 13
    .line 14
    invoke-static {p0, v2, v1}, Lcom/dsh/mobile/StreamModule;->d(Lcom/dsh/mobile/StreamModule$StreamBuffer;Lcom/dsh/mobile/StreamModule;Ljava/lang/String;)V

    .line 15
    .line 16
    .line 17
    return-void

    .line 18
    :pswitch_0
    check-cast p0, Lcom/dsh/mobile/StreamModule$Decoder;

    .line 19
    .line 20
    invoke-static {p0, v2, v1}, Lcom/dsh/mobile/StreamModule;->a(Lcom/dsh/mobile/StreamModule$Decoder;Lcom/dsh/mobile/StreamModule;Ljava/lang/String;)V

    .line 21
    .line 22
    .line 23
    return-void

    .line 24
    nop

    .line 25
    :pswitch_data_0
    .packed-switch 0x0
        :pswitch_0
    .end packed-switch
.end method
