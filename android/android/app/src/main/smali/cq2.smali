.class public final synthetic Lcq2;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"

# interfaces
.implements Ljava/lang/Runnable;


# instance fields
.field public final synthetic W:B

.field public final synthetic X:Lcom/dsh/mobile/StreamModule;

.field public final synthetic Y:Ljava/lang/String;

.field public final synthetic Z:Ljava/lang/String;

.field public final synthetic a0:Ljava/util/Map;


# direct methods
.method public synthetic constructor <init>(Lcom/dsh/mobile/StreamModule;Ljava/lang/String;Ljava/lang/String;Ljava/util/Map;B)V
    .locals 0

    .line 1
    iput-byte p5, p0, Lcq2;->W:B

    .line 2
    .line 3
    iput-object p1, p0, Lcq2;->X:Lcom/dsh/mobile/StreamModule;

    .line 4
    .line 5
    iput-object p2, p0, Lcq2;->Y:Ljava/lang/String;

    .line 6
    .line 7
    iput-object p3, p0, Lcq2;->Z:Ljava/lang/String;

    .line 8
    .line 9
    iput-object p4, p0, Lcq2;->a0:Ljava/util/Map;

    .line 10
    .line 11
    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    .line 12
    .line 13
    .line 14
    return-void
.end method


# virtual methods
.method public final run()V
    .locals 4

    .line 1
    iget-byte v0, p0, Lcq2;->W:B

    .line 2
    .line 3
    iget-object v1, p0, Lcq2;->a0:Ljava/util/Map;

    .line 4
    .line 5
    iget-object v2, p0, Lcq2;->Z:Ljava/lang/String;

    .line 6
    .line 7
    iget-object v3, p0, Lcq2;->Y:Ljava/lang/String;

    .line 8
    .line 9
    iget-object p0, p0, Lcq2;->X:Lcom/dsh/mobile/StreamModule;

    .line 10
    .line 11
    packed-switch v0, :pswitch_data_0

    .line 12
    .line 13
    .line 14
    invoke-static {p0, v3, v2, v1}, Lcom/dsh/mobile/StreamModule;->g(Lcom/dsh/mobile/StreamModule;Ljava/lang/String;Ljava/lang/String;Ljava/util/Map;)V

    .line 15
    .line 16
    .line 17
    return-void

    .line 18
    :pswitch_0
    invoke-static {p0, v3, v2, v1}, Lcom/dsh/mobile/StreamModule;->f(Lcom/dsh/mobile/StreamModule;Ljava/lang/String;Ljava/lang/String;Ljava/util/Map;)V

    .line 19
    .line 20
    .line 21
    return-void

    .line 22
    nop

    .line 23
    :pswitch_data_0
    .packed-switch 0x0
        :pswitch_0
    .end packed-switch
.end method
