.class public final Lzr0;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"

# interfaces
.implements Luj2;


# instance fields
.field public final synthetic a:B

.field public final b:Ljava/lang/Object;

.field public final c:Ljava/lang/Object;


# direct methods
.method public constructor <init>(Ljava/io/File;)V
    .locals 1

    .line 1
    const/4 v0, 0x0

    .line 2
    iput-byte v0, p0, Lzr0;->a:B

    .line 3
    .line 4
    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    .line 5
    .line 6
    .line 7
    iput-object p1, p0, Lzr0;->b:Ljava/lang/Object;

    .line 8
    .line 9
    sget-object p1, Lds0;->W:Lds0;

    .line 10
    .line 11
    iput-object p1, p0, Lzr0;->c:Ljava/lang/Object;

    .line 12
    .line 13
    return-void
.end method

.method public synthetic constructor <init>(Ljava/lang/Object;Lkotlin/jvm/functions/Function1;B)V
    .locals 0

    .line 14
    iput-byte p3, p0, Lzr0;->a:B

    iput-object p1, p0, Lzr0;->b:Ljava/lang/Object;

    iput-object p2, p0, Lzr0;->c:Ljava/lang/Object;

    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    return-void
.end method


# virtual methods
.method public final iterator()Ljava/util/Iterator;
    .locals 1

    .line 1
    iget-byte v0, p0, Lzr0;->a:B

    .line 2
    .line 3
    packed-switch v0, :pswitch_data_0

    .line 4
    .line 5
    .line 6
    new-instance v0, Lyy2;

    .line 7
    .line 8
    invoke-direct {v0, p0}, Lyy2;-><init>(Lzr0;)V

    .line 9
    .line 10
    .line 11
    return-object v0

    .line 12
    :pswitch_0
    new-instance v0, Lhs0;

    .line 13
    .line 14
    invoke-direct {v0, p0}, Lhs0;-><init>(Lzr0;)V

    .line 15
    .line 16
    .line 17
    return-object v0

    .line 18
    :pswitch_1
    new-instance v0, Lk01;

    .line 19
    .line 20
    invoke-direct {v0, p0}, Lk01;-><init>(Lzr0;)V

    .line 21
    .line 22
    .line 23
    return-object v0

    .line 24
    :pswitch_2
    new-instance v0, Lxr0;

    .line 25
    .line 26
    invoke-direct {v0, p0}, Lxr0;-><init>(Lzr0;)V

    .line 27
    .line 28
    .line 29
    return-object v0

    .line 30
    nop

    .line 31
    :pswitch_data_0
    .packed-switch 0x0
        :pswitch_2
        :pswitch_1
        :pswitch_0
    .end packed-switch
.end method
