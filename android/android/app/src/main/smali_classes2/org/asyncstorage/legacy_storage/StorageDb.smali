.class public abstract Lorg/asyncstorage/legacy_storage/StorageDb;
.super Lwf2;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"


# static fields
.field public static final k:Liw1;

.field public static volatile l:Lorg/asyncstorage/legacy_storage/StorageDb;


# direct methods
.method static constructor <clinit>()V
    .locals 2

    .line 1
    new-instance v0, Liw1;

    .line 2
    .line 3
    const/16 v1, 0x15

    .line 4
    .line 5
    invoke-direct {v0, v1}, Liw1;-><init>(B)V

    .line 6
    .line 7
    .line 8
    sput-object v0, Lorg/asyncstorage/legacy_storage/StorageDb;->k:Liw1;

    .line 9
    .line 10
    return-void
.end method

.method public constructor <init>()V
    .locals 0

    .line 1
    invoke-direct {p0}, Lwf2;-><init>()V

    .line 2
    .line 3
    .line 4
    return-void
.end method


# virtual methods
.method public abstract l()Lkp2;
.end method
