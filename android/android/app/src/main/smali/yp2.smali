.class public final Lyp2;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"


# instance fields
.field public final a:I

.field public final b:Landroid/util/Size;

.field public final c:I

.field public final d:Ljava/lang/String;

.field public final e:Ljava/lang/Integer;

.field public final f:Lhw1;

.field public final g:Ly02;

.field public final h:Lc12;

.field public final i:Lx02;

.field public final j:La12;

.field public final k:Lb12;

.field public final l:Ljava/util/List;

.field public final m:Ljava/util/ArrayList;


# direct methods
.method public constructor <init>(ILandroid/util/Size;ILjava/lang/String;Ljava/lang/Integer;Lhw1;Ly02;Lc12;Lx02;La12;Lb12;Ljava/util/List;)V
    .locals 0

    .line 1
    invoke-virtual {p2}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    invoke-virtual {p4}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 5
    .line 6
    .line 7
    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    .line 8
    .line 9
    .line 10
    iput p1, p0, Lyp2;->a:I

    .line 11
    .line 12
    iput-object p2, p0, Lyp2;->b:Landroid/util/Size;

    .line 13
    .line 14
    iput p3, p0, Lyp2;->c:I

    .line 15
    .line 16
    iput-object p4, p0, Lyp2;->d:Ljava/lang/String;

    .line 17
    .line 18
    iput-object p5, p0, Lyp2;->e:Ljava/lang/Integer;

    .line 19
    .line 20
    iput-object p6, p0, Lyp2;->f:Lhw1;

    .line 21
    .line 22
    iput-object p7, p0, Lyp2;->g:Ly02;

    .line 23
    .line 24
    iput-object p8, p0, Lyp2;->h:Lc12;

    .line 25
    .line 26
    iput-object p9, p0, Lyp2;->i:Lx02;

    .line 27
    .line 28
    iput-object p10, p0, Lyp2;->j:La12;

    .line 29
    .line 30
    iput-object p11, p0, Lyp2;->k:Lb12;

    .line 31
    .line 32
    iput-object p12, p0, Lyp2;->l:Ljava/util/List;

    .line 33
    .line 34
    new-instance p1, Ljava/util/ArrayList;

    .line 35
    .line 36
    invoke-direct {p1}, Ljava/util/ArrayList;-><init>()V

    .line 37
    .line 38
    .line 39
    iput-object p1, p0, Lyp2;->m:Ljava/util/ArrayList;

    .line 40
    .line 41
    return-void
.end method


# virtual methods
.method public final toString()Ljava/lang/String;
    .locals 1

    .line 1
    iget p0, p0, Lyp2;->a:I

    .line 2
    .line 3
    const-string v0, "OutputConfig-"

    .line 4
    .line 5
    invoke-static {p0, v0}, Lo50;->l(ILjava/lang/String;)Ljava/lang/String;

    .line 6
    .line 7
    .line 8
    move-result-object p0

    .line 9
    return-object p0
.end method
