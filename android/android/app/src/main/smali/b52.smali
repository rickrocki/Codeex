.class public final Lb52;
.super Lqq;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"


# instance fields
.field public final synthetic a:Lcn;

.field public final synthetic b:Lzs;


# direct methods
.method public constructor <init>(Lcn;Lzs;)V
    .locals 0

    .line 1
    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    .line 2
    .line 3
    .line 4
    iput-object p1, p0, Lb52;->a:Lcn;

    .line 5
    .line 6
    iput-object p2, p0, Lb52;->b:Lzs;

    .line 7
    .line 8
    return-void
.end method


# virtual methods
.method public final b(ILyq;)V
    .locals 0

    .line 1
    iget-object p1, p0, Lb52;->a:Lcn;

    .line 2
    .line 3
    const/4 p2, 0x0

    .line 4
    invoke-virtual {p1, p2}, Lcn;->b(Ljava/lang/Object;)Z

    .line 5
    .line 6
    .line 7
    iget-object p1, p0, Lb52;->b:Lzs;

    .line 8
    .line 9
    check-cast p1, Ldt;

    .line 10
    .line 11
    invoke-interface {p1, p0}, Ldt;->G0(Lqq;)V

    .line 12
    .line 13
    .line 14
    return-void
.end method
