.class public final La90;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"


# instance fields
.field public final a:Ll8;

.field public final b:La90;

.field public final c:Ld72;


# direct methods
.method public constructor <init>(Ll8;)V
    .locals 1

    .line 1
    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    .line 2
    .line 3
    .line 4
    iput-object p0, p0, La90;->b:La90;

    .line 5
    .line 6
    iput-object p1, p0, La90;->a:Ll8;

    .line 7
    .line 8
    new-instance p1, Lcg2;

    .line 9
    .line 10
    const/16 v0, 0xc

    .line 11
    .line 12
    invoke-direct {p1, p0, v0}, Lcg2;-><init>(Ljava/lang/Object;B)V

    .line 13
    .line 14
    .line 15
    invoke-static {p1}, Lbh0;->a(Ld72;)Ld72;

    .line 16
    .line 17
    .line 18
    move-result-object p1

    .line 19
    iput-object p1, p0, La90;->c:Ld72;

    .line 20
    .line 21
    return-void
.end method


# virtual methods
.method public final a()Las;
    .locals 0

    .line 1
    iget-object p0, p0, La90;->a:Ll8;

    .line 2
    .line 3
    iget-object p0, p0, Ll8;->Y:Ljava/lang/Object;

    .line 4
    .line 5
    check-cast p0, Lyt;

    .line 6
    .line 7
    invoke-static {p0}, Lrv3;->a(Ljava/lang/Object;)V

    .line 8
    .line 9
    .line 10
    invoke-virtual {p0}, Lyt;->b()Las;

    .line 11
    .line 12
    .line 13
    move-result-object p0

    .line 14
    invoke-static {p0}, Lrv3;->a(Ljava/lang/Object;)V

    .line 15
    .line 16
    .line 17
    return-object p0
.end method
