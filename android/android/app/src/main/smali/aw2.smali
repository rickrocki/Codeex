.class public final synthetic Law2;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"

# interfaces
.implements Lkotlin/jvm/functions/Function1;


# instance fields
.field public final synthetic W:B

.field public final synthetic X:Ljava/lang/String;

.field public final synthetic Y:Ljava/lang/String;


# direct methods
.method public synthetic constructor <init>(Ljava/lang/String;Ljava/lang/String;B)V
    .locals 0

    .line 1
    iput-byte p3, p0, Law2;->W:B

    .line 2
    .line 3
    iput-object p1, p0, Law2;->X:Ljava/lang/String;

    .line 4
    .line 5
    iput-object p2, p0, Law2;->Y:Ljava/lang/String;

    .line 6
    .line 7
    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    .line 8
    .line 9
    .line 10
    return-void
.end method


# virtual methods
.method public final invoke(Ljava/lang/Object;)Ljava/lang/Object;
    .locals 2

    .line 1
    iget-byte v0, p0, Law2;->W:B

    .line 2
    .line 3
    iget-object v1, p0, Law2;->Y:Ljava/lang/String;

    .line 4
    .line 5
    iget-object p0, p0, Law2;->X:Ljava/lang/String;

    .line 6
    .line 7
    check-cast p1, Landroid/content/Intent;

    .line 8
    .line 9
    packed-switch v0, :pswitch_data_0

    .line 10
    .line 11
    .line 12
    invoke-static {p0, v1, p1}, Lcom/dsh/mobile/TaskKeepAliveService$Companion;->c(Ljava/lang/String;Ljava/lang/String;Landroid/content/Intent;)Ln13;

    .line 13
    .line 14
    .line 15
    move-result-object p0

    .line 16
    return-object p0

    .line 17
    :pswitch_0
    invoke-static {p0, v1, p1}, Lcom/dsh/mobile/TaskKeepAliveService$Companion;->j(Ljava/lang/String;Ljava/lang/String;Landroid/content/Intent;)Ln13;

    .line 18
    .line 19
    .line 20
    move-result-object p0

    .line 21
    return-object p0

    .line 22
    :pswitch_1
    invoke-static {p0, v1, p1}, Lcom/dsh/mobile/TaskKeepAliveService$Companion;->a(Ljava/lang/String;Ljava/lang/String;Landroid/content/Intent;)Ln13;

    .line 23
    .line 24
    .line 25
    move-result-object p0

    .line 26
    return-object p0

    .line 27
    :pswitch_data_0
    .packed-switch 0x0
        :pswitch_1
        :pswitch_0
    .end packed-switch
.end method
