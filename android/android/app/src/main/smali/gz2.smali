.class public final Lgz2;
.super Lfz2;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"


# instance fields
.field public final synthetic a:Lya;

.field public final synthetic b:Lhz2;


# direct methods
.method public constructor <init>(Lhz2;Lya;)V
    .locals 0

    .line 1
    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    .line 2
    .line 3
    .line 4
    iput-object p1, p0, Lgz2;->b:Lhz2;

    .line 5
    .line 6
    iput-object p2, p0, Lgz2;->a:Lya;

    .line 7
    .line 8
    return-void
.end method


# virtual methods
.method public final c(Lez2;)V
    .locals 2

    .line 1
    iget-object v0, p0, Lgz2;->b:Lhz2;

    .line 2
    .line 3
    iget-object v0, v0, Lhz2;->X:Landroid/view/ViewGroup;

    .line 4
    .line 5
    iget-object v1, p0, Lgz2;->a:Lya;

    .line 6
    .line 7
    invoke-virtual {v1, v0}, Lsm2;->get(Ljava/lang/Object;)Ljava/lang/Object;

    .line 8
    .line 9
    .line 10
    move-result-object v0

    .line 11
    check-cast v0, Ljava/util/ArrayList;

    .line 12
    .line 13
    invoke-virtual {v0, p1}, Ljava/util/ArrayList;->remove(Ljava/lang/Object;)Z

    .line 14
    .line 15
    .line 16
    invoke-virtual {p1, p0}, Lez2;->A(Ldz2;)Lez2;

    .line 17
    .line 18
    .line 19
    return-void
.end method
