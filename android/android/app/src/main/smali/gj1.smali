.class public final Lgj1;
.super Ls60;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"


# instance fields
.field public W:Lgb0;

.field public X:Lk4;

.field public Y:Ljava/util/LinkedHashMap;

.field public Z:Ljava/lang/String;

.field public synthetic a0:Ljava/lang/Object;

.field public final synthetic b0:Lk4;

.field public c0:I


# direct methods
.method public constructor <init>(Lk4;Leh;)V
    .locals 0

    .line 1
    iput-object p1, p0, Lgj1;->b0:Lk4;

    .line 2
    .line 3
    invoke-direct {p0, p2}, Ls60;-><init>(Lq60;)V

    .line 4
    .line 5
    .line 6
    return-void
.end method


# virtual methods
.method public final invokeSuspend(Ljava/lang/Object;)Ljava/lang/Object;
    .locals 1

    .line 1
    iput-object p1, p0, Lgj1;->a0:Ljava/lang/Object;

    .line 2
    .line 3
    iget p1, p0, Lgj1;->c0:I

    .line 4
    .line 5
    const/high16 v0, -0x80000000

    .line 6
    .line 7
    or-int/2addr p1, v0

    .line 8
    iput p1, p0, Lgj1;->c0:I

    .line 9
    .line 10
    iget-object p1, p0, Lgj1;->b0:Lk4;

    .line 11
    .line 12
    const/4 v0, 0x0

    .line 13
    invoke-virtual {p1, v0, p0}, Lk4;->h(Lgb0;Leh;)Ljava/lang/Object;

    .line 14
    .line 15
    .line 16
    move-result-object p0

    .line 17
    return-object p0
.end method
