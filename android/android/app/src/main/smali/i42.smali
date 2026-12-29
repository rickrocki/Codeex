.class public abstract Li42;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"


# static fields
.field public static final a:Lap1;


# direct methods
.method static constructor <clinit>()V
    .locals 4

    .line 1
    sget-object v0, Lyb3;->Y:Lub3;

    .line 2
    .line 3
    sget-object v1, Lyb3;->a0:Lwb3;

    .line 4
    .line 5
    invoke-static {}, Ln42;->n()Ln42;

    .line 6
    .line 7
    .line 8
    move-result-object v2

    .line 9
    new-instance v3, Lap1;

    .line 10
    .line 11
    invoke-direct {v3, v0, v1, v2}, Lap1;-><init>(Lub3;Lwb3;Ln42;)V

    .line 12
    .line 13
    .line 14
    sput-object v3, Li42;->a:Lap1;

    .line 15
    .line 16
    return-void
.end method
