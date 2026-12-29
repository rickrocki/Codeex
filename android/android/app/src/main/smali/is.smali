.class public interface abstract Lis;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"


# static fields
.field public static final a:Lre;


# direct methods
.method static constructor <clinit>()V
    .locals 2

    .line 1
    new-instance v0, Ljava/lang/Object;

    .line 2
    .line 3
    invoke-direct {v0}, Ljava/lang/Object;-><init>()V

    .line 4
    .line 5
    .line 6
    new-instance v1, Lre;

    .line 7
    .line 8
    invoke-direct {v1, v0}, Lre;-><init>(Ljava/lang/Object;)V

    .line 9
    .line 10
    .line 11
    sput-object v1, Lis;->a:Lre;

    .line 12
    .line 13
    return-void
.end method


# virtual methods
.method public a()Lre;
    .locals 0

    .line 1
    sget-object p0, Lis;->a:Lre;

    .line 2
    .line 3
    return-object p0
.end method

.method public abstract b(Ljava/util/List;)Ljava/util/List;
.end method
